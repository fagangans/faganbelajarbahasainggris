"""Demo-only regression. OSN_DEMO_URL must use the compiled demo."""
from pathlib import Path
from playwright.sync_api import sync_playwright,expect
exec(Path('audit/osn-workbench.py').read_text().split('with sync_playwright()')[0])
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 for width,height in [(1440,900),(390,844)]:
  page=b.new_page(viewport={'width':width,'height':height})
  page.route('https://**/*',lambda r:r.abort())
  page.set_default_timeout(5500)
  errors=[]
  page.on('pageerror',lambda e:errors.append(str(e)))
  start(page)
  s=open_scratch(page)
  a=s.bounding_box()
  for pts in [[(20,30),(27,23),(27,60)],[(45,42),(65,42)],[(55,32),(55,52)],[(80,30),(86,24),(99,25),(103,31),(101,38),(80,59),(104,59)],[(120,37),(140,37)],[(120,47),(140,47)]]:
   page.mouse.move(a['x']+pts[0][0],a['y']+pts[0][1])
   page.mouse.down()
   for x,y in pts[1:]: page.mouse.move(a['x']+x,a['y']+y,steps=3)
   page.mouse.up()
  formula=s.locator('.ink-expression annotation')
  expect(formula).to_have_text('1+2=')
  s.focus()
  page.keyboard.press('Control+z')
  expect(formula).to_have_count(0)
  page.keyboard.press('Control+y')
  expect(formula).to_have_text('1+2=')
  page.reload()
  open_scratch(page)
  expect(formula).to_have_text('1+2=')
  page.get_by_role('button',name='Pulihkan goresan asli').click()
  expect(s.locator(':scope > path')).to_have_count(6)
  page.get_by_role('button',name='Perluas',exact=True).click()
  page.get_by_role('button',name='Perbesar tampilan').click()
  s.scroll_into_view_if_needed()
  draw(page,s)
  expect(s.locator(':scope > path')).to_have_count(7)
  page.get_by_role('button',name='Kembali ke soal',exact=True).click()
  assert not errors,errors
  print(width,'automatic typesetting, undo, redo, reload, restore, zoom, expand OK',flush=True)
  page.close()
 b.close()
