const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({headless:true,executablePath:process.env.CHROME_PATH});
 const page=await browser.newPage({viewport:{width:1440,height:1000}});
 await page.route(/mc\.yandex\.|yandex\.net|va\.vercel-scripts\.com/,r=>r.abort());
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.addInitScript(()=>localStorage.setItem('cookie-accepted','true'));
 await page.goto('http://127.0.0.1:3000/',{waitUntil:'networkidle'});
 await page.locator('.direction-switch').getByRole('link',{name:/Школа и экзамены/}).click();await page.waitForURL('**/school');
 await page.locator('.direction-switch').getByRole('link',{name:/Программирование/}).click();await page.waitForURL('http://127.0.0.1:3000/');
 for(const [name,accusative,total,minutes,individual] of [['Логика','Логику',4900,60,[6400,11900]],['Кодинг','Кодинг',5500,90,[8400,14900]],['Фриланс','Фриланс',5500,90,[8400,14900]]]){
  await page.locator('.it-price-options').getByRole('button',{name:new RegExp(name)}).click();
  assert.equal((await page.locator('.it-price-total').innerText()).replace(/\D/g,''),String(total));
  assert.match(await page.locator('.it-price-equation').innerText(),new RegExp('^Мини-группа.*'+minutes+' минут'));
  assert.match((await page.locator('.it-price-timing').innerText()).replace(/\s/g,''),new RegExp(individual.join('₽.*')+'₽'));
  await page.getByRole('link',{name:'Выбрать «'+accusative+'»',exact:true}).click();
  assert.equal(await page.locator('#selected-program').inputValue(),name);
  assert.match((await page.locator('.it-enroll-price').innerText()).replace(/\s/g,''),new RegExp(String(total)));
 }
 await page.getByLabel('Ваше имя',{exact:true}).fill('Проверка IT');
 await page.getByLabel('Телефон',{exact:true}).fill('9991234567');
 await page.getByText('Добавить email — необязательно',{exact:true}).click();await page.getByLabel('Электронная почта',{exact:true}).fill('qa@example.com');
 await page.locator('#lead-form-consent').check();
 let payload;await page.route('**/api/leads',async route=>{payload=route.request().postDataJSON();await route.fulfill({status:201,contentType:'application/json',body:'{"success":true}'});});
 await page.getByRole('button',{name:'Записаться на пробное занятие ↗',exact:true}).click();
 await page.getByRole('heading',{name:'Начало положено!',exact:true}).waitFor();
 assert.match(payload.program,/Фриланс.*8–11 класс.*90 минут.*5500/);assert.equal(payload.tariff,'Подписка');
 for(const width of [1920,1600,1440,1254,1024,768,650,390,320]){
  await page.setViewportSize({width,height:1000});await page.locator('#it-pricing').scrollIntoViewIfNeeded();await page.waitForTimeout(500);
  const overflow=await page.locator('.it-pricing-grid,.it-price-options button,.it-price-detail,.header-inner,.direction-switch').evaluateAll(nodes=>nodes.filter(el=>{const r=el.getBoundingClientRect();return r.left< -1||r.right>innerWidth+1||el.scrollWidth>el.clientWidth+2}).map(el=>el.className));assert.deepEqual(overflow,[],String(width));
  if([1440,390].includes(width)){await page.locator('#it-pricing').screenshot({path:'qa/it-pricing-'+width+'.png'});await page.evaluate(()=>scrollTo(0,0));await page.waitForTimeout(500);await page.screenshot({path:'qa/it-top-'+width+'.png'});}
 }
 assert.deepEqual(errors,[]);console.log('PASS: direction switch, three directions with monthly prices, direction selection, lead price payload (mock), widths 320–1920, no JS errors');await browser.close();
})().catch(e=>{console.error(e);process.exit(1)});

