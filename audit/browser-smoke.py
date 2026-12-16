from playwright.sync_api import sync_playwright, expect
ROOT='http://127.0.0.1:3000/garuda-preview/'
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 for w in (1440,390):
  t=b.new_page(viewport={'width':w,'height':900})
  t.set_default_timeout(9000)
  errors=[]
  t.on('pageerror', lambda err: errors.append(str(err)))
  t.goto(ROOT,wait_until='domcontentloaded')
  expect(t).to_have_url(ROOT+'#/english')
  expect(t.get_by_role('heading', name='Ruang belajar bahasa Inggris.')).to_be_visible()
  if w>760:
   t.get_by_role('button',name='Tutup panel').click()
   expect(t.locator('.garuda-sidebar')).to_be_hidden()
   assert t.locator('main').bounding_box()['x'] == 0
   t.get_by_role('button',name='Buka panel').click()
   expect(t.locator('.garuda-sidebar')).to_be_visible()
  else:
   t.get_by_role('button',name='Buka menu').click()
   expect(t.get_by_role('dialog',name='Menu GrammarQuest')).to_be_visible()
   t.get_by_role('button',name='Tutup menu').click()
   expect(t.get_by_role('dialog',name='Menu GrammarQuest')).to_be_hidden()
  t.get_by_role('link',name='Lanjut belajar').click()
  expect(t).to_have_url(ROOT+'#/lesson/1')
  ph=t.get_by_role('navigation',name='Bagian unit')
  ph.get_by_role('button',name='Review').click()
  expect(t.get_by_text('Key Rules')).to_be_visible()
  ph.get_by_role('button',name='Listen').click()
  expect(t.get_by_role('button',name='Listen',exact=False)).to_have_count(2)
  ph.get_by_role('button',name='Practice').click()
  t.get_by_role('button',name='Start Practice!').click()
  expect(t).to_have_url(ROOT+'#/exercise/1/practice')
  expect(t.get_by_text('1/10',exact=True)).to_be_visible()
  t.goto(ROOT+'#/osn', wait_until='domcontentloaded')
  expect(t.locator('.osn-path-node')).to_have_count(20)
  t.get_by_role('button',name='MAT 1: Paritas dan pola').click()
  d=t.get_by_role('dialog')
  d.get_by_role('button',name='Susun alasan').click()
  for label in ['Tulis bilangan','Jumlahkan','Faktorkan','Karena habis']:
   d.get_by_role('button',name=label,exact=False).click()
  d.get_by_role('button',name='Periksa urutan').click()
  expect(d.get_by_role('status')).to_have_text('Urutan alasan tepat.')
  d.get_by_role('button',name='Tutup materi').click()
  t.get_by_role('button',name='Latihan',exact=True).click()
  t.get_by_role('searchbox',name='Cari soal').fill('Rantai rasio')
  expect(t.get_by_role('heading',name='Rantai rasio')).to_be_visible()
  t.get_by_role('button',name='Buka petunjuk (0/2)').click()
  t.get_by_role('textbox',name='Jawaban angka').fill('46/27')
  t.get_by_role('button',name='Periksa').click()
  expect(t.get_by_role('status')).to_have_text('Jawaban benar.')
  t.get_by_role('button',name='Jurnal',exact=True).click()
  expect(t.locator('.osn-journal')).to_contain_text('Rantai rasio')
  t.get_by_role('button',name='Simulasi',exact=True).click()
  t.get_by_role('button',name='Mulai simulasi').click()
  for box, value in zip(t.locator('.osn-sim-list input').all(), ['8','110','60','35']):
   box.fill(value)
  t.get_by_role('button',name='Selesaikan simulasi').click()
  expect(t.locator('.osn-result')).to_have_text('4 dari 4 benar')
  t.get_by_role('button',name='Sumber',exact=True).click()
  expect(t.get_by_role('heading',name='Video per submateri')).to_be_visible()
  assert t.evaluate('document.documentElement.scrollWidth') == w
  assert not errors, errors
  print(w,'px: sidebar, English phases & exercise, 20 OSN units, proof, fraction, hints, journal, simulator, and resources passed')
