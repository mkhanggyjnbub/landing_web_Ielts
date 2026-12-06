import { Browser } from 'file:///C:/Users/prokh/.codex/skills/design-taste-frontend/scripts/lib/cdp.mjs';
import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';
import { writeFileSync, mkdirSync } from 'node:fs';

const browser = await Browser.launch();
const results = [];
mkdirSync('.taste-skill/refinement', { recursive: true });
const assert = (condition, message) => {
  results.push({ check: message, passed: Boolean(condition) });
  if (!condition) throw new Error(message);
};
try {
  const page = await browser.newPage({ width: 1440, height: 900 });
  const errors = [];
  browser.on(page.sessionId, 'Runtime.exceptionThrown', error => errors.push(error.exceptionDetails?.text));
  await page.goto(pathToFileURL(resolve('Index-IELTS.html')).href, { settleMs: 1000 });
  await page.eval('document.fonts.ready');
  const base = await page.eval(() => ({
    courses: document.querySelectorAll('.course').length,
    images: [...document.images].every(image => !image.complete || image.naturalWidth > 0),
    prices: /\d{1,3}(?:[.,]\d{3})+\s*(?:đ|₫|VND)|\d+\s*(?:₫|VND)/i.test(document.body.innerText),
    contactLinks: [...document.querySelectorAll('a')].filter(link => /Liên hệ|Facebook/.test(link.textContent) || link.classList.contains('format-contact')).every(link => link.href === 'https://www.facebook.com/share/1Kj6k45eNC/?mibextid=wwXIfr' && link.rel.includes('noopener')),
    font: document.fonts.check('16px Montserrat'),
    navLinks: [...document.querySelectorAll('.main-nav a')].every(link => link.textContent.trim())
  }));
  assert(base.courses === 3, 'Three IELTS pathways render');
  assert(base.images, 'Local images render without broken sources');
  assert(!base.prices, 'No prices are shown on the page');
  assert(base.contactLinks, 'All contact links use the supplied Facebook URL');
  assert(base.font, 'Local Montserrat font loads');
  assert(base.navLinks, 'All navigation links have labels');
  const alignment = await page.eval(() => {
    const courses = [...document.querySelectorAll('.course')].map(item => item.getBoundingClientRect());
    const reviews = [...document.querySelectorAll('.review')].slice(0, 3).map(item => item.getBoundingClientRect());
    return {
      courseTops: Math.max(...courses.map(item => item.top)) - Math.min(...courses.map(item => item.top)),
      courseBottoms: Math.max(...courses.map(item => item.bottom)) - Math.min(...courses.map(item => item.bottom)),
      reviewTops: Math.max(...reviews.map(item => item.top)) - Math.min(...reviews.map(item => item.top)),
      reviewBottoms: Math.max(...reviews.map(item => item.bottom)) - Math.min(...reviews.map(item => item.bottom)),
      footerHeight: document.querySelector('footer').getBoundingClientRect().height,
      giantWordmark: Boolean(document.querySelector('.footer-wordmark'))
    };
  });
  assert(alignment.courseTops < 1 && alignment.courseBottoms < 1, 'Course cards share their top and bottom edges');
  assert(alignment.reviewTops < 1 && alignment.reviewBottoms < 1, 'First three review cards form an even row');
  assert(alignment.footerHeight < 360 && !alignment.giantWordmark, 'Footer is compact and has no oversized wordmark');
  await page.eval(() => document.querySelector('[data-review-image]').click());
  assert(await page.eval(() => document.querySelector('#detail').open && document.querySelector('.result-lightbox img').naturalWidth > 0), 'Student result preview opens a readable full-image dialog');
  await page.eval(() => document.querySelector('#detail .close').click());
  for (let index = 0; index < 3; index++) {
    await page.eval(index => document.querySelector(`[data-course="${index}"]`).click(), index);
    const detail = await page.eval(() => ({ open: document.querySelector('dialog').open, modules: document.querySelectorAll('.module').length, prices: /\d{1,3}(?:[.,]\d{3})+\s*(?:đ|₫|VND)|\d+\s*(?:₫|VND)/i.test(document.querySelector('#detailBody').innerText), contact: document.querySelector('.detailPay a').href }));
    assert(detail.open && detail.modules === 4 && !detail.prices && detail.contact.includes('/share/1Kj6k45eNC/'), `Course ${index + 1} opens its curriculum with a Facebook enquiry and no price`);
    await page.eval(() => document.querySelector('.close').click());
  }
  await page.eval(() => document.querySelector('[data-level="1"]').click());
  assert(await page.eval(() => document.querySelector('.course.recommended').textContent.includes('Foundation B')), 'Band selector recommends Foundation B for band 4.0–5.0');
  await page.eval(() => document.querySelector('[data-choose="test"]').click());
  assert(await page.eval(() => document.querySelector('#interest').value === 'test' && document.activeElement.id === 'name'), 'Free test link preselects the form and focuses the name field');
  await page.eval(() => document.querySelector('#lang').click());
  assert(await page.eval(() => document.documentElement.lang === 'en' && document.querySelector('#interest').value === 'test' && document.querySelector('#heroTitle').textContent.includes('IELTS')), 'English translation preserves selected form interest');
  await page.eval(() => document.querySelector('#lang').click());
  const before = await page.eval(() => document.querySelectorAll('.review').length);
  await page.eval(() => document.querySelector('#moreReviews').click());
  assert(await page.eval(before => document.querySelectorAll('.review').length > before, before), 'More student stories expands');
  await page.eval(() => document.querySelector('#moreReviews').click());
  assert(await page.eval(() => document.querySelectorAll('.review').length === 6), 'Student stories collapse');
  const responsive = [];
  for (const width of [320, 390, 768, 1024, 1440]) {
    await page.setViewport({ width, height: 900, mobile: width < 600 });
    for (const language of ['vi', 'en']) {
      await page.eval(language => { if (document.documentElement.lang !== language) document.querySelector('#lang').click(); window.scrollTo({ top: 0, behavior: 'instant' }); }, language);
      const layout = await page.eval(() => ({
        overflow: document.documentElement.scrollWidth > innerWidth + 1,
        h1: document.querySelector('h1').getBoundingClientRect().height / parseFloat(getComputedStyle(document.querySelector('h1')).lineHeight)
      }));
      responsive.push({ width, language, ...layout });
      assert(!layout.overflow, `No horizontal overflow at ${width}px (${language})`);
      assert(layout.h1 < 2.1, `Hero title fits two lines at ${width}px (${language})`);
    }
  }
  await page.setViewport({ width: 390, height: 844, mobile: true });
  await page.eval(() => document.querySelector('#menuToggle').click());
  assert(await page.eval(() => getComputedStyle(document.querySelector('#mainNav')).display === 'grid'), 'Mobile navigation opens');
  await page.eval(() => document.querySelector('#mainNav a').click());
  assert(await page.eval(() => document.querySelector('#menuToggle').getAttribute('aria-expanded') === 'false'), 'Mobile navigation closes after choosing a section');
  await page.eval(() => {
    document.querySelector('#name').value = 'Test giao diện';
    document.querySelector('#role').value = 'student-university';
    document.querySelector('#year').value = '2005';
    document.querySelector('#phone').value = '0912345678';
    document.querySelector('#interest').value = 'test';
    document.querySelector('[name="consent"]').checked = true;
    document.querySelector('#lead').requestSubmit();
  });
  assert(await page.eval(() => document.querySelector('#status a')?.href.includes('/share/1Kj6k45eNC/')), 'Unconnected form honestly offers Facebook contact without claiming submission');
  const reduced = await browser.newPage({ width: 390, height: 844, mobile: true, reducedMotion: true });
  await reduced.goto(pathToFileURL(resolve('Index-IELTS.html')).href, { settleMs: 500 });
  assert(await reduced.eval(() => getComputedStyle(document.querySelector('.hero-copy')).animationName === 'none' && getComputedStyle(document.querySelector('.hero-copy')).opacity === '1'), 'Reduced motion leaves content visible and animations disabled');
  assert(errors.length === 0, 'No runtime JavaScript exceptions');
  for (const width of [1440, 768, 390]) {
    await page.setViewport({ width, height: 900, mobile: width < 600 });
    await page.eval(() => { if (document.documentElement.lang !== 'vi') document.querySelector('#lang').click(); });
    for (const selector of ['#courses', '#reviews', '.site-footer']) {
      await page.eval(selector => document.querySelector(selector).scrollIntoView({ behavior: 'instant', block: 'start' }), selector);
      await new Promise(resolve => setTimeout(resolve, 1100));
      const clip = await page.eval(selector => {
        const rect = document.querySelector(selector).getBoundingClientRect();
        return { x: 0, y: Math.round(rect.top + scrollY), width: innerWidth, height: Math.ceil(rect.height), scale: 1 };
      }, selector);
      const shot = await page.send('Page.captureScreenshot', { format: 'jpeg', quality: 85, captureBeyondViewport: true, clip });
      writeFileSync(`.taste-skill/refinement/${width}-${selector.replace(/[#.]/g, '')}.jpg`, Buffer.from(shot.data, 'base64'));
    }
  }
  writeFileSync('.taste-skill/refinement/ui-checks.json', JSON.stringify({ results, responsive, alignment, errors }, null, 2));
  console.log(`${results.length} UI checks passed, including file://, both languages, 5 screen widths, dialogs, menu, contact links, and reduced motion.`);
} finally { await browser.close(); }
