import os, threading, http.server
from playwright.sync_api import sync_playwright,expect
server=http.server.ThreadingHTTPServer(('127.0.0.1',0),http.server.SimpleHTTPRequestHandler)
threading.Thread(target=server.serve_forever,daemon=True).start()
with sync_playwright() as pw:
 b=pw.chromium.launch(args=['--enable-unsafe-swiftshader'])
 p=b.new_page()
 errors=[]
 p.on('pageerror',lambda e:errors.append(str(e)))
 base='http://127.0.0.1:%d/'%server.server_port
 for w in [375,1366]:
  p.set_viewport_size({'width':w,'height':800})
  p.goto(base+'docs/media/')
  assert p.evaluate('document.documentElement.scrollWidth')<=w
  p.locator('#before').click()
  p.locator('[name=媒体]').select_option(label='画像')
  expect(p.locator('#advance svg')).to_be_visible()
  p.locator('#advance').click()
  expect(p.locator('#story')).to_contain_text('場面2')
  p.locator('#reset').click()
  p.locator('[name=媒体]').select_option(label='音声')
  expect(p.locator('#listen')).to_be_enabled()
  p.locator('[name=字幕]').check()
  p.locator('[name=原稿]').fill('次の場面を見る')
  expect(p.locator('#caption')).to_have_text('次の場面を見る')
  p.locator('#after').click()
  with p.expect_download() as saved:p.locator('#save').click()
  data=saved.value.path().read_text()
  assert '媒体＝文字' in data and '媒体＝音声' in data and '字幕あり' in data
  print(w,'pass',errors)
 assert not errors
 p.goto(p.locator('a.go').get_attribute('href'),wait_until='domcontentloaded',timeout=90000)
 p.wait_for_function("""() => window.vm?.runtime?.targets?.some(t=>t.getName().startsWith('講座：')) &&
     window.vm.runtime.kamishibaiChatPresentation?.getSnapshot()""",timeout=90000)
 expect(p.locator('.plus-tutorial-chat:not([hidden])').first).to_be_visible(timeout=30000)
 print('Editor',p.url)
 b.close()
