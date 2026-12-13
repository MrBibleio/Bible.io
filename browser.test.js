/* this helps with simulating safari which is powered with the Webkit Engine, it is very important to
ensure that your website not only works on chrome but all other popular modern browsers such as safari so I'm
testing and simulating that here */
import { test } from '@playwright/test'

test('test browser', async ({ page }) => {
  // point this to wherever you want, in my case, this is the url for my live server
  await page.goto('http://127.0.0.1:5500/');

  // keep browser open
  await page.pause();
});

/*  

I will usually never have to run the ones for chrome or firefox because I have a windows computer and 
I can easily just download firefox, and chrome is my default browser, however, I will need to sometimes
run safari because I have a windows computer which means that I can NOT actually download safari, that
would be a serious security risk, so the best I can do is simulate safari on my computer using 
playwright, which I have already downloaded with npm install

npm run test:chrome
npm run test:firefox
npm run test:safari

IMPORTANT NOTE:
always remember to run your LIVE SERVER before running the test:safari, or else it won't work

*/