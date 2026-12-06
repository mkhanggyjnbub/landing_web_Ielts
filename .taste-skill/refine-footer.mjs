import { readFileSync, writeFileSync } from 'node:fs';

const footer = `<footer class="site-footer">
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
  </footer>`;

for (const path of ['Index-IELTS.html', '.taste-skill/build-redesign.mjs']) {
  const html = readFileSync(path, 'utf8');
  const next = html.replace(/<footer class="site-footer">[\s\S]*?<\/footer>/, footer);
  if (next === html) throw new Error(`Footer was not found in ${path}`);
  writeFileSync(path, next);
}
console.log('Replaced oversized footer with compact brand, navigation and contact columns.');
