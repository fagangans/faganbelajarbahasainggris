"""Test the compiled preview with synthetic local storage only."""
from playwright.sync_api import sync_playwright,expect
import os
base=os.getenv('OSN_DEMO_URL','http://127.0.0.1:3000/garuda-preview/index.html')
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
    page=b.new_page(viewport={'width':1440,'height':900})
    page.set_default_timeout(6000)
    errors=[]
    page.on('pageerror',lambda e:errors.append(str(e)))
    page.route('https://**/*',lambda r:r.abort())
    for program,count in [('sat',24),('ielts',32)]:
        page.goto(base+'#/'+program)
        links=page.locator('.exam-week a')
        expect(links).to_have_count(count)
        hrefs=links.evaluate_all('links=>links.map(l=>l.href)')
        for link in hrefs:
            page.goto(link)
            expect(page.locator('.exam-session-nav button')).to_have_count(8)
            page.get_by_role('button',name='Contoh bertahap').click()
            expect(page.locator('.exam-example')).to_be_visible()
            page.get_by_role('button',name='Latihan terbimbing').click()
            expect(page.locator('.exam-session-panel form')).to_be_visible()
            if 'listening' in link:
                page.wait_for_function('document.querySelector("audio")?.duration>0')
                audio=page.locator('audio')
                audio.evaluate('a=>{a.muted=true;return a.play()}')
                page.wait_for_function('document.querySelector("audio").currentTime>0.1')
            assert not errors,(link,errors)
        print(program,len(hrefs),'sessions, worked examples and guided exercises loaded',flush=True)
    b.close()
