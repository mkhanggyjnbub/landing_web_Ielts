import { readFileSync, writeFileSync } from 'node:fs';

const original = readFileSync('.taste-skill/Index-IELTS.original.html', 'utf8');
const originalScript = original.match(/<script>([\s\S]*?)<\/script>/)[1];
const data = originalScript.slice(0, originalScript.indexOf('function render()'))
  .replace(/,(m|p):'[\d.]+'/g, '')
  .replaceAll('✦', '')
  .replace(/'0[1-6]'(?=,)/g, "''");
const arrow = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M5 12h14M13 5l7 7-7 7"/></svg>';
const check = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/></svg>';
const mark = '<svg class="brand-mark" viewBox="0 0 36 40" aria-hidden="true"><path d="M0 40V20h12V10h12V0h12v40z"/></svg>';
const facebook = 'https://www.facebook.com/share/1Kj6k45eNC/?mibextid=wwXIfr';
const contact = (label, cls = 'btn pink') => `<a class="${cls}" href="${facebook}" target="_blank" rel="noopener noreferrer"><span data-t="${label}"></span>${arrow}</a>`;
const brand = `<a class="brand" href="#top" aria-label="Như Nguyễn IELTS — Trang chủ">${mark}<span class="brand-name">Như Nguyễn<b>IELTS · Learn with purpose</b></span></a>`;

writeFileSync('Index-IELTS.html', `<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <meta name="description" content="Luyện thi IELTS online cùng cô Như IELTS 8.0. Lớp nhỏ, lộ trình từ Foundation đến Intermediate, luyện 4 kỹ năng và chấm chữa trực tiếp.">
  <meta name="theme-color" content="#102b50">
  <title>Như Nguyễn IELTS — Luyện thi IELTS cùng cô Như</title>
  <link rel="stylesheet" href="assets/site.css">
  <link rel="preload" as="image" href="assets/learning-desk.jpg">
</head>
<body>
  <a class="skip-link" href="#courses">Đến khóa học IELTS</a>
  <header class="site-header">
    <div class="wrap nav">
      ${brand}
      <nav class="main-nav" id="mainNav" aria-label="Điều hướng chính">
        <a href="#courses" data-t="navCourses"></a>
        <a href="#teacher" data-t="navTeacher"></a>
        <a href="#formats" data-t="navFormats"></a>
        <a href="#reviews" data-t="navReviews"></a>
      </nav>
      <div class="nav-actions">
        <button class="language" id="lang" type="button" aria-label="Switch to English">EN</button>
        <a class="btn pink" href="#register" data-t="trialShort"></a>
        <button class="menu-toggle" id="menuToggle" type="button" aria-label="Mở menu" aria-controls="mainNav" aria-expanded="false"><span></span><span></span><span></span></button>
      </div>
    </div>
  </header>
  <main id="top">
    <section class="hero" aria-labelledby="heroTitle">
      <div class="wrap hero-layout">
        <div class="hero-copy">
          <h1 id="heroTitle" data-html="hero">Vững nền tảng.<br>Chinh phục IELTS.</h1>
          <p data-t="intro"></p>
          <div class="actions">
            ${contact('contact')}
            <a class="text-link" href="#courses"><span data-t="explore"></span>${arrow}</a>
          </div>
          <p class="hero-note">${check}<span data-t="free"></span></p>
        </div>
        <figure class="hero-media">
          <div class="photo-frame"><img class="hero-photo" src="assets/learning-desk.jpg" width="1400" height="1050" alt="Sách, bút và vở ghi trong một góc học tập" fetchpriority="high"></div>
          <div class="teacher-result">
            <div class="result-value">8.0<small>IELTS Overall</small></div>
            <div><strong>Nguyễn Trang Như</strong><p data-t="heroBio"></p><a href="#teacher"><span data-t="teacherLink"></span>${arrow}</a></div>
          </div>
        </figure>
      </div>
    </section>
    <div class="stats-band"><div class="wrap stats">
      <div class="stat"><b>8–10</b><span data-t="classSize"></span></div>
      <div class="stat"><b>3.0–6.5</b><span data-t="weekly"></span></div>
      <div class="stat"><b>120′</b><span data-t="duration"></span></div>
      <div class="stat"><b>Zoom</b><span data-t="live"></span></div>
    </div></div>
    <section class="section" id="teacher" aria-labelledby="teacherTitle">
      <div class="wrap teacher-layout">
        <div class="credential" data-motion>
          <div class="overall">8.0</div><div class="credential-top"><span>Nguyễn Trang Như</span><span>IELTS Academic</span></div><p data-t="overallLabel"></p>
          <div class="skills"><div><strong>8.5</strong><small>Listening</small></div><div><strong>9.0</strong><small>Reading</small></div><div><strong>7.5</strong><small>Writing</small></div><div><strong>7.5</strong><small>Speaking</small></div></div>
        </div>
        <div class="teacher-copy"><h2 class="section-title" id="teacherTitle" data-t="teacherTitle" data-motion></h2><p data-t="teacher" data-motion></p><p class="teacher-method" data-t="method" data-motion></p>${contact('meet','text-link')}</div>
      </div>
    </section>
    <section class="section courses-section" id="courses" aria-labelledby="courseTitle">
      <div class="wrap">
        <div class="section-head"><h2 class="section-title" id="courseTitle" data-t="courseTitle" data-motion></h2><p data-t="courseIntro" data-motion></p></div>
        <div class="level-finder"><span class="level-label" data-t="levelLabel"></span><div class="level-options" role="group" aria-label="Trình độ IELTS hiện tại" id="levelOptions"></div></div>
        <p class="recommendation" id="recommendation" role="status" aria-live="polite"></p>
        <div class="course-grid" id="courseGrid"></div>
        <div class="intake" data-motion><div><h3 data-t="unsure"></h3><p data-t="combinedIntro"></p><div class="steps" id="steps"></div></div><a class="btn pink" href="#register" data-choose="test"><span data-t="test"></span>${arrow}</a></div>
      </div>
    </section>
    <section class="section" id="formats" aria-labelledby="formatTitle"><div class="wrap formats-layout">
      <div class="formats-intro"><h2 class="section-title" id="formatTitle" data-t="formats" data-motion></h2><p data-t="formatsIntro" data-motion></p>${contact('formatContact','text-link')}<img class="formats-photo" src="assets/ielts-practice.jpg" width="1000" height="667" loading="lazy" alt="Ghi chép và luyện viết bên bàn học" data-motion></div>
      <div class="format-list" id="formatGrid"></div>
    </div></section>
    <section class="section benefits-section" id="benefits" aria-labelledby="benefitsTitle"><div class="wrap benefits-layout">
      <div class="benefit-intro"><h2 class="section-title" id="benefitsTitle" data-t="benefits" data-motion></h2><p data-t="benefitsIntro" data-motion></p></div><div class="benefit-grid" id="benefitGrid"></div>
    </div></section>
    <section class="section" id="reviews" aria-labelledby="reviewTitle"><div class="wrap">
      <div class="section-head"><h2 class="section-title" id="reviewTitle" data-t="reviewTitle" data-motion></h2><p data-t="reviewIntro" data-motion></p></div>
      <div class="review-grid" id="reviewGrid"></div><div class="review-actions"><button class="text-link" id="moreReviews" type="button" aria-expanded="false" aria-controls="reviewGrid"></button></div>
    </div></section>
    <section class="section faq-section" id="faqSection" aria-labelledby="faqTitle"><div class="wrap faq-layout">
      <div class="faq-intro"><h2 class="section-title" id="faqTitle" data-t="faqTitle" data-motion></h2><p data-t="faqIntro" data-motion></p>${contact('contact','text-link')}</div><div class="faq-list" id="faq"></div>
    </div></section>
    <section class="section register-section" id="register" aria-labelledby="registerTitle"><div class="wrap register-layout">
      <div class="register-copy"><h2 class="register-title" id="registerTitle" data-t="ready" data-motion></h2><p data-t="formIntro" data-motion></p><ul class="registration-flow"><li data-motion>${check}<span data-t="flowTest"></span></li><li data-motion>${check}<span data-t="flowTrial"></span></li><li data-motion>${check}<span data-t="flowAdvice"></span></li></ul>
      ${contact('contact')}
      <div class="contact-block"><span data-t="directContact"></span><a href="tel:0842523436">0842 523 436</a></div></div>
      <form class="form" id="lead"><h3 data-t="formTitle"></h3><p data-t="formNote"></p>
        <div class="form-fields">
          <div class="field full"><label for="name" data-t="name"></label><input id="name" name="name" autocomplete="name" maxlength="100" required placeholder="Nguyễn Văn An"></div>
          <div class="field"><label for="role" data-t="role"></label><select id="role" name="role" required></select></div>
          <div class="field"><label for="year" data-t="year"></label><input id="year" name="year" type="number" min="1900" max="2026" inputmode="numeric" placeholder="2005" required></div>
          <div class="field full"><label for="phone" data-t="phone"></label><input id="phone" name="phone" type="tel" autocomplete="tel" pattern="(\\+84|0)[0-9]{9}" placeholder="09xxxxxxxx" required></div>
          <div class="field full"><label for="interest" data-t="interest"></label><select id="interest" name="interest" required></select></div>
        </div>
        <label class="check"><input name="consent" type="checkbox" required><span data-t="consent"></span></label>
        <button class="btn pink" type="submit"><span data-t="send"></span>${arrow}</button><p id="status" role="status" aria-live="polite"></p>
      </form>
    </div></section>
  </main>
  <footer class="site-footer">
    <div class="wrap">
      <div class="footer-top">
        <div class="footer-about">
          <a class="brand" href="#top" aria-label="Như Nguyễn IELTS — Trang chủ"><svg class="brand-mark" viewBox="0 0 36 40" aria-hidden="true"><path d="M0 40V20h12V10h12V0h12v40z"/></svg><span class="brand-name">Như Nguyễn<b>IELTS · Learn with purpose</b></span></a>
          <p data-t="footerLine"></p>
        </div>
        <div>
          <h3 data-t="footerExplore"></h3>
          <nav class="footer-links" aria-label="Liên kết cuối trang"><a href="#courses" data-t="navCourses"></a><a href="#teacher" data-t="navTeacher"></a><a href="#formats" data-t="navFormats"></a><a href="#reviews" data-t="navReviews"></a></nav>
        </div>
        <div>
          <h3 data-t="footerConnect"></h3>
          <div class="footer-contact"><a class="footer-phone" href="tel:0842523436">0842 523 436</a><a href="mailto:trangnhunguyen663@gmail.com">trangnhunguyen663@gmail.com</a><a class="footer-facebook" href="https://www.facebook.com/share/1Kj6k45eNC/?mibextid=wwXIfr" target="_blank" rel="noopener noreferrer">Facebook <span aria-hidden="true">↗</span></a></div>
        </div>
      </div>
      <div class="footer-bottom"><div class="footer-legal"><span>© 2026 Như Nguyễn IELTS</span><a href="#top" data-t="backToTop"></a></div><p class="credits" data-t="photoCredits"></p></div>
    </div>
  </footer>
  <div class="floating-cta is-hidden" id="floatingCta">${contact('contact')}</div>
  <dialog id="detail" aria-labelledby="detailTitle"><button class="close" type="button" aria-label="Đóng chi tiết khóa học">×</button><div id="detailBody"></div></dialog>
  <noscript><div class="noscript-note">Luyện thi IELTS với Foundation A (3.0–4.0), Foundation B (4.0–5.0), Intermediate (5.0–6.5). <a href="${facebook}" target="_blank" rel="noopener noreferrer">Liên hệ Facebook để được tư vấn khóa học và học phí.</a></div></noscript>
  <script>
${data}
  </script>
  <script src="assets/site.js"></script>
</body>
</html>
`, 'utf8');
console.log('Updated Index-IELTS.html; preserved course curricula, bilingual content and original student evidence.');
