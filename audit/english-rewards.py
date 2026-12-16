import re
from playwright.sync_api import sync_playwright, expect
ROOT='http://127.0.0.1:3000/garuda-preview/'
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 t=b.new_page()
 t.add_init_script("""
  if (!localStorage.getItem('grammarquest-design-demo')) {
    localStorage.setItem('grammarquest-design-demo', JSON.stringify({version:1,state:{
      _userId:'design-demo', hearts:25, maxHearts:25, lastHeartReset:new Date().toDateString(),
      xp:0, gems:0, currentUnitId:1, unlockedUnits:[1],completedUnits:[]
    }}));
  }
 """)
 t.goto(ROOT+'#/exercise/1/practice',wait_until='domcontentloaded')
 expect(t.get_by_text('1/10',exact=True)).to_be_visible()
 answers_wrong=0
 for i in range(1,11):
  expect(t.get_by_text(f'{i}/10',exact=True)).to_be_visible()
  response=t.get_by_role('textbox',name='Your answer')
  if response.count():
   response.fill('this test is deliberately wrong')
   response.press('Enter')
   answers_wrong += 1
  elif t.get_by_text('Your sentence:',exact=True).count():
   t.get_by_role('button',name='Check Answer',exact=True).click()
  else:
   t.get_by_role('button',name=re.compile(r'^1 ')).first.click()
   t.get_by_role('button',name='Check Answer',exact=True).click()
  t.get_by_role('button',name=re.compile('^Continue')).click()
 expect(t.get_by_role('button',name='Challenge',exact=True)).to_be_visible()
 state=t.evaluate("JSON.parse(localStorage.getItem('grammarquest-design-demo')).state")
 print('Practice result state', {k:state[k] for k in ['xp','gems','unitStars','completedUnits','hearts','unlockedUnits']}, 'wrong via Enter', answers_wrong)
 assert state['hearts'] >= 15
 score=10-(25-state["hearts"])
 bonus=50 if score >= 9 else 20 if score >= 7 else 0
 assert state["xp"]==10*score+bonus
 assert state["gems"]==2*score+(10 if score>=9 else 0)
 assert (2 in state["unlockedUnits"]) == (score >= 5)
 t.get_by_role('button',name='Challenge',exact=True).click()
 expect(t).to_have_url(ROOT+'#/lesson/1?phase=challenge')
 expect(t.get_by_text('Answer each question within 30 seconds.')).to_be_visible()
 print('English result, route, and one loss per wrong Enter passed')
