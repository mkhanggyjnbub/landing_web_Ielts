// Keep course enquiries pointed at the Facebook page supplied by the owner.
const CONTACT_URL = 'https://www.facebook.com/share/1Kj6k45eNC/?mibextid=wwXIfr';
const arrowIcon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M5 12h14M13 5l7 7-7 7"/></svg>';
let currentLevel = 'all';
let lastCourseTrigger = null;
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

Object.assign(vi, {
  hero: 'Vững nền tảng.<br>Chinh phục IELTS.',
  intro: 'Luyện thi IELTS online cùng cô Như IELTS 8.0. Lớp nhỏ, luyện đủ 4 kỹ năng, chấm chữa sát sao theo band điểm của bạn.',
  contact: 'Liên hệ tư vấn', explore: 'Xem lộ trình IELTS', trialShort: 'Học thử miễn phí', navFormats: 'Lớp học',
  free: 'Test trình độ miễn phí · Trải nghiệm 1 buổi học',
  studyCaption: 'Mỗi buổi học, một bước gần mục tiêu.',
  heroBio: 'Trực tiếp giảng dạy & chấm chữa', teacherLink: 'Tìm hiểu về cô Như',
  classSize: 'Học viên mỗi lớp', weekly: 'Lộ trình theo band', duration: 'Mỗi buổi học', live: 'Học online trực tiếp',
  overallLabel: 'IELTS Overall · 24/02/2026', teacherTitle: 'Học IELTS cùng cô Như',
  teacher: 'Mình là Nguyễn Trang Như, tốt nghiệp Giỏi ngành Ngôn ngữ Anh (2025), đang hoàn thiện chứng chỉ TESOL. Mình trực tiếp dạy, chấm chữa và theo sát quá trình luyện thi IELTS của bạn.',
  method: 'Luyện Speaking và Writing có khung triển khai ý; xây từ vựng kèm IPA, ghi nhớ bằng Active Recall và Spaced Repetition.',
  meet: 'Liên hệ với cô Như', courseTitle: 'Lộ trình luyện thi IELTS',
  courseIntro: 'Ba chặng học từ Foundation đến Intermediate. Bắt đầu đúng trình độ, luyện đúng mục tiêu.',
  levelLabel: 'Band IELTS hiện tại của bạn?', unsure: 'Chưa rõ band hiện tại?',
  combinedIntro: 'Test trình độ miễn phí, học thử một buổi rồi cùng cô Như chọn lộ trình luyện thi IELTS phù hợp.',
  test: 'Đăng ký test miễn phí', formats: 'Học theo cách của bạn',
  formatsIntro: 'Từ lớp cá nhân đến nhóm nhỏ, chọn mức độ đồng hành phù hợp với lịch học và mục tiêu IELTS.',
  formatContact: 'Liên hệ chọn lớp IELTS', benefits: 'Lớp nhỏ, sửa bài sát',
  benefitsIntro: 'Luyện cả Listening, Reading, Writing và Speaking. Mỗi chặng đều có bài tập, phản hồi và kiểm tra để bạn theo dõi tiến bộ.',
  reviewTitle: 'Học viên kể chuyện IELTS',
  reviewIntro: 'Lời nhắn và kết quả do học viên chia sẻ. Nội dung được trình bày lại, tên hiển thị đã thay đổi.',
  faqTitle: 'Trước khi bắt đầu', faqIntro: 'Một vài giải đáp để bạn chọn lớp luyện thi IELTS phù hợp. Cần trao đổi thêm? Cô Như luôn sẵn sàng.',
  ready: 'Bắt đầu hành trình IELTS', formIntro: 'Đăng ký kiểm tra trình độ và trải nghiệm buổi học. Cô Như sẽ tư vấn lộ trình, lịch học và học phí phù hợp.',
  formTitle: 'Đăng ký học thử', formNote: 'Test trình độ và một buổi học thử miễn phí.',
  flowTest: 'Kiểm tra trình độ IELTS đầu vào', flowTrial: 'Trải nghiệm cách học và chấm chữa', flowAdvice: 'Tư vấn lộ trình, lịch học và học phí',
  directContact: 'Trao đổi trực tiếp qua điện thoại', send: 'Đăng ký học thử',
  interest: 'Khóa học bạn quan tâm', footerLine: 'Luyện thi IELTS online. Học có định hướng, tiến bộ qua từng chặng.',
  footerExplore: 'Khám phá', footerConnect: 'Kết nối với cô Như', backToTop: 'Về đầu trang',
  photoCredits: 'Ảnh minh họa: Unsplash. Kết quả do học viên chia sẻ.'
});
Object.assign(en, {
  hero: 'Build your skills.<br>Reach IELTS 6.5.',
  intro: 'Prepare for IELTS online with Như, IELTS 8.0. Small classes, all four skills and personal feedback for your target band.',
  contact: 'Contact for advice', explore: 'Explore IELTS courses', trialShort: 'Free trial lesson', navFormats: 'Classes',
  free: 'Free placement test · One trial lesson', studyCaption: 'One lesson closer to your IELTS goal.',
  heroBio: 'Direct teaching & personal feedback', teacherLink: 'Get to know Như',
  classSize: 'Students per class', weekly: 'IELTS band pathway', duration: 'Per lesson', live: 'Live online classes',
  overallLabel: 'IELTS Overall · 24 Feb 2026', teacherTitle: 'Prepare for IELTS with Như',
  meet: 'Contact Như', courseTitle: 'Your IELTS pathway',
  courseIntro: 'Three stages from Foundation to Intermediate. Start at your level and work towards your target band.',
  levelLabel: 'Your current IELTS band?', unsure: 'Not sure of your band?',
  combinedIntro: 'Take a free placement test, try a lesson and choose an IELTS pathway with Như.',
  test: 'Book a free test', formats: 'Learn your way',
  formatsIntro: 'From personal coaching to small groups, choose the support that fits your schedule and IELTS goals.',
  formatContact: 'Ask about IELTS classes', benefits: 'Small classes, close support',
  benefitsIntro: 'Practise Listening, Reading, Writing and Speaking, with assignments, personal feedback and an assessment at every stage.',
  reviewTitle: 'Students share their progress',
  faqTitle: 'Before you begin', faqIntro: 'Answers to help you choose an IELTS course. Contact Như if you would like to discuss your goals.',
  ready: 'Start your IELTS journey', formIntro: 'Book a placement test and a trial lesson. Như will help with your course, schedule and tuition enquiry.',
  formTitle: 'Book your free trial', formNote: 'A free placement test and one trial lesson.',
  flowTest: 'Check your current IELTS level', flowTrial: 'Experience a lesson and personal feedback', flowAdvice: 'Discuss your pathway, schedule and tuition',
  directContact: 'Talk to us by phone', send: 'Book a free trial',
  interest: 'Course of interest', footerLine: 'Live online IELTS preparation. Learn with purpose, progress one stage at a time.',
  footerExplore: 'Explore', footerConnect: 'Connect with Như', backToTop: 'Back to top',
  photoCredits: 'Illustrations: Unsplash. Results shared by students.'
});

// No tuition amounts are displayed; the owner provides fees through Facebook.
courses.forEach(course => { delete course.m; delete course.p; });
faqs[4] = ['Học phí được tư vấn như thế nào?', 'Nhấn “Liên hệ tư vấn” để nhắn tin qua Facebook. Cô Như sẽ tư vấn học phí theo trình độ, hình thức học và lộ trình IELTS phù hợp.', 'How can I find out about tuition?', 'Use “Contact for advice” to message Như on Facebook. Tuition is discussed based on your level, class format and IELTS pathway.'];
faqs[5] = ['Có thể học IELTS kèm riêng không?', 'Có. Bạn có thể chọn lớp IELTS 1:1 hoặc 1:2. Nhắn Facebook để cô Như tư vấn lộ trình và lịch phù hợp.', 'Can I take private IELTS lessons?', 'Yes. Choose IELTS 1:1 or 1:2 coaching. Contact Như on Facebook to discuss your pathway and schedule.'];
faqs[6] = ['Học thử có cần đóng học phí không?', 'Không. Bạn được kiểm tra trình độ và trải nghiệm một buổi học miễn phí trước khi quyết định đăng ký khóa IELTS.', 'Is the trial lesson free?', 'Yes. The placement test and one trial lesson are free before you decide to enrol in an IELTS course.'];
// This message concerns a school exam rather than IELTS; keep this page focused on IELTS.
reviews.splice(5, 1);
reviewNames.splice(5, 1);
chatQuotes.splice(5, 1);

let motionObserver;
if ('IntersectionObserver' in window) {
  motionObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      // Animate only on arrival: content remains visible if JavaScript fails.
      entry.target.classList.add('motion-in');
      motionObserver.unobserve(entry.target);
    });
  }, { threshold: .08 });
}
function observeMotion(root = document) {
  root.querySelectorAll('[data-motion]:not([data-observed])').forEach((element, index) => {
    element.dataset.observed = 'true';
    element.style.setProperty('--delay', `${index % 4 * 65}ms`);
    motionObserver?.observe(element);
  });
}

function courseMarkup(course, index) {
  const recommended = currentLevel !== 'all' && Number(currentLevel) === index;
  const [entry, target] = course.band.split(' → ');
  const highlights = [
    [
      ['Phát âm IPA, từ vựng và ngữ pháp', 'Nghe, đọc cơ bản; Speaking Part\u00a01', 'Viết đoạn và kiểm tra cuối chặng'],
      ['IPA pronunciation, vocabulary and grammar', 'Basic Listening, Reading and Speaking Part\u00a01', 'Paragraph writing and a final assessment']
    ],
    [
      ['Chiến thuật Listening & Reading', 'Speaking Part\u00a01–3; Writing Task\u00a01–2', 'Mock test và đánh giá đủ 4 kỹ năng'],
      ['Listening and Reading strategies', 'Speaking Parts\u00a01–3; Writing Tasks\u00a01–2', 'Mock test and four-skill assessment']
    ],
    [
      ['Luyện các dạng bài Listening & Reading', 'Phát triển ý Speaking, hoàn thiện Writing', 'Luyện đề và kiểm tra cuối chặng'],
      ['All Listening and Reading question types', 'Speaking ideas and complete Writing tasks', 'Practice tests and a final assessment']
    ]
  ][index][lang === 'vi' ? 0 : 1];
  return `<article class="course${recommended ? ' recommended' : ''}" data-motion>
    <div class="course-heading"><h3 aria-label="${course.band}"><span>${entry}</span><span class="band-arrow" aria-hidden="true">→</span><span>${target}</span></h3><p class="course-name">${course.name}</p></div>
    <div class="course-body"><p class="course-intro">${course[lang][0]}</p>
      <div class="course-meta"><span>${course.n} ${tr('buổi học', 'lessons')}</span><span>${course.n * 2} ${tr('giờ', 'hours')}</span><span>Zoom</span></div>
      <ul>${highlights.map(item => `<li>${item}</li>`).join('')}</ul>
      <div class="course-actions"><a class="btn pink" href="${CONTACT_URL}" target="_blank" rel="noopener noreferrer">${tr('Liên hệ tư vấn', 'Contact for advice')}</a>
      <button class="detail-link" type="button" data-course="${index}" aria-haspopup="dialog">${tr('Xem nội dung khóa học', 'View course details')} <span aria-hidden="true">↗</span></button></div>
    </div>
  </article>`;
}

function renderCourses() {
  $('#courseGrid').innerHTML = courses.map(courseMarkup).join('');
  $('#levelOptions').innerHTML = [
    ['all', tr('Tất cả', 'All courses')], ['0', '3.0–4.0'], ['1', '4.0–5.0'], ['2', '5.0+']
  ].map(([value, label]) => `<button type="button" data-level="${value}" aria-pressed="${currentLevel === value}">${label}</button>`).join('');
  $('#recommendation').textContent = currentLevel === 'all' ? '' : tr(
    `Gợi ý cho bạn: ${courses[Number(currentLevel)].name}. Test đầu vào giúp xác định lớp chính xác hơn.`,
    `Suggested course: ${courses[Number(currentLevel)].name}. A placement test helps confirm the right class.`
  );
  observeMotion($('#courseGrid'));
}

function renderReviews() {
  const visible = expanded ? reviews : reviews.slice(0, 6);
  $('#reviewGrid').innerHTML = visible.map((review, index) => `<article class="review" data-motion>
    <div class="review-head"><span class="avatar" aria-hidden="true">${reviewNames[index].split(' ').map(word => word[0]).join('')}</span><div><strong>${reviewNames[index]}</strong><small>${tr('Học viên chia sẻ', 'Student message')}</small></div></div>
    <blockquote>“${tr(chatQuotes[index][0], chatQuotes[index][1])}”</blockquote>
    <span class="review-result">${review[0]}</span>
    ${review[3] ? `<button class="review-evidence" type="button" data-review-image="${index}" aria-haspopup="dialog" aria-label="${tr('Xem ảnh kết quả của', 'View result shared by')} ${reviewNames[index]}"><img src="${review[3]}" loading="lazy" alt="${tr('Ảnh kết quả do học viên chia sẻ', 'Result shared by the student')}"><span>${tr('Xem ảnh kết quả', 'View full result')} <span aria-hidden="true">↗</span></span></button>` : ''}
  </article>`).join('');
  $('#moreReviews').textContent = expanded ? tr('Thu gọn chia sẻ', 'Show fewer stories') : tr(`Xem thêm ${reviews.length - 6} chia sẻ`, `Read ${reviews.length - 6} more stories`);
  $('#moreReviews').setAttribute('aria-expanded', String(expanded));
  observeMotion($('#reviewGrid'));
}

function render() {
  const roleValue = $('#role').value;
  const interestValue = $('#interest').value;
  const words = lang === 'vi' ? vi : en;
  document.documentElement.lang = lang;
  document.title = tr('Như Nguyễn IELTS — Luyện thi IELTS cùng cô Như', 'Như Nguyễn IELTS — Live online IELTS preparation');
  $('#lang').textContent = lang === 'vi' ? 'EN' : 'VI';
  $('#lang').setAttribute('aria-label', tr('Switch to English', 'Chuyển sang tiếng Việt'));
  document.querySelectorAll('[data-t]').forEach(element => { element.textContent = words[element.dataset.t] || ''; });
  document.querySelectorAll('[data-html]').forEach(element => { element.innerHTML = words[element.dataset.html] || ''; });
  renderCourses();
  $('#benefitGrid').innerHTML = benefits.map(benefit => `<article class="benefit" data-motion><h3>${tr(benefit[1], benefit[3])}</h3><p>${tr(benefit[2], benefit[4])}</p></article>`).join('');
  const formats = [
    ['1:1', 'IELTS kèm cá nhân', 'Personal IELTS coaching', 'Lộ trình riêng, tập trung điểm cần cải thiện.', 'A personal pathway focused on your needs.'],
    ['1:2', 'IELTS cùng một bạn', 'IELTS with a partner', 'Học cùng bạn, tăng thời gian tương tác.', 'Learn together with more interaction.'],
    ['4–6', 'IELTS nhóm nhỏ', 'Small-group IELTS', 'Luyện 4 kỹ năng, trao đổi và sửa bài trực tiếp.', 'Four-skill practice and personal feedback.'],
    ['8–10', 'IELTS lớp tiêu chuẩn', 'Standard IELTS group', 'Học theo chặng với lộ trình và kiểm tra rõ ràng.', 'Structured stages and progress assessments.']
  ];
  $('#formatGrid').innerHTML = formats.map(format => `<article class="format" data-motion><span class="band">${format[0]}</span><div><h3>${tr(format[1], format[2])}</h3><p>${tr(format[3], format[4])}</p></div><a class="format-contact" href="${CONTACT_URL}" target="_blank" rel="noopener noreferrer" aria-label="${tr('Liên hệ tư vấn', 'Contact about')} ${tr(format[1], format[2])}"><span aria-hidden="true">↗</span></a></article>`).join('');
  renderReviews();
  $('#faq').innerHTML = faqs.map((faq, index) => `<details data-motion ${index === 0 ? 'open' : ''}><summary>${tr(faq[0], faq[2])}</summary><p>${tr(faq[1], faq[3])}</p></details>`).join('');
  $('#role').innerHTML = [['', 'Chọn đối tượng', 'Select role'], ['student-school', 'Học sinh', 'School student'], ['student-university', 'Sinh viên', 'University student'], ['worker', 'Người đi làm', 'Working professional']].map(option => `<option value="${option[0]}">${tr(option[1], option[2])}</option>`).join('');
  const interests = [['', 'Chọn nhu cầu học IELTS', 'Select an IELTS course'], ['test', 'Test IELTS đầu vào miễn phí', 'Free IELTS placement test'], ['trial', 'Học thử IELTS miễn phí', 'Free IELTS trial'], ...courses.map((course, index) => [String(index), `${course.name}: ${course.band}`, `${course.name}: ${course.band}`]), ['advice', 'Tư vấn lộ trình IELTS', 'IELTS course advice'], ['private1', 'IELTS kèm 1:1', 'IELTS 1:1'], ['private2', 'IELTS kèm 1:2', 'IELTS 1:2'], ['group46', 'IELTS nhóm 4–6', 'IELTS group of 4–6'], ['group810', 'IELTS nhóm 8–10', 'IELTS group of 8–10']];
  $('#interest').innerHTML = interests.map(option => `<option value="${option[0]}">${tr(option[1], option[2])}</option>`).join('');
  $('#role').value = roleValue;
  $('#interest').value = interestValue;
  $('#steps').innerHTML = [tr('Test trình độ', 'Placement test'), tr('Học thử', 'Trial lesson'), tr('Chọn lớp IELTS', 'Choose a course')].map(step => `<span>${step}</span>`).join('');
  $('#year').max = String(new Date().getFullYear());
  observeMotion();
}

function showCourse(index, trigger) {
  const course = courses[index];
  lastCourseTrigger = trigger || document.activeElement;
  $('#detailBody').innerHTML = `<div class="detailHero"><p>${course.name} · IELTS</p><h2 id="detailTitle">${course.band}</h2><div class="detailFacts"><span>${course.n} ${tr('buổi', 'lessons')}</span><span>${course.n * 2} ${tr('giờ', 'hours')}</span><span>Zoom</span><span>8–10 ${tr('học viên', 'students')}</span></div></div>
    <div class="detailContent"><h3>${tr('Khóa này dành cho ai?', 'Who is this for?')}</h3><p>${fit[index][lang === 'vi' ? 0 : 1]}</p><h3>${tr('Lộ trình luyện thi IELTS', 'Your IELTS roadmap')}</h3>
    <div class="moduleGrid">${modules[index].map(module => `<article class="module"><span>${tr('Buổi', 'Lessons')} ${module[0]}</span><h3>${tr(module[1], module[3])}</h3><p>${tr(module[2], module[4])}</p></article>`).join('')}</div>
    <h3>${tr('Bạn nhận được gì?', 'What is included?')}</h3><div class="perks">${[tr('Chấm chữa trực tiếp', 'Personal feedback'), tr('Slide, bài tập & bài mẫu', 'Slides, exercises & samples'), tr('Video ôn tập', 'Lesson recordings'), tr('Kiểm tra cuối chặng', 'Final assessment')].map(perk => `<span>${perk}</span>`).join('')}</div>
    <div class="detailPay"><div><strong>${tr('Liên hệ tư vấn học phí', 'Contact for tuition details')}</strong><br><small>${tr('Tư vấn theo trình độ và hình thức học.', 'Advice based on your level and class format.')}</small></div><a class="btn pink" href="${CONTACT_URL}" target="_blank" rel="noopener noreferrer">${tr('Liên hệ tư vấn', 'Contact for advice')}${arrowIcon}</a></div>
    <p class="muted">${tr('Test đầu vào và học thử miễn phí trước khi quyết định.', 'Free placement test and trial before you decide.')}</p></div>`;
  $('#detail').showModal();
  $('#detail').scrollTop = 0;
  document.body.classList.add('modal-open');
}

function choose(value) {
  if ($('#detail').open) $('#detail').close();
  $('#interest').value = value;
  $('#register').scrollIntoView({ behavior: reducedMotion.matches ? 'instant' : 'smooth' });
  $('#name').focus({ preventScroll: true });
}

function showReviewImage(index, trigger) {
  const review = reviews[index];
  if (!review?.[3]) return;
  lastCourseTrigger = trigger;
  $('#detailBody').innerHTML = `<div class="result-lightbox"><h2 id="detailTitle">${review[0]}</h2><p>${tr('Kết quả được học viên chia sẻ', 'Result shared by the student')}</p><img src="${review[3]}" alt="${tr('Ảnh kết quả do học viên chia sẻ', 'Result shared by the student')}"></div>`;
  $('#detail').showModal();
  $('#detail').scrollTop = 0;
  document.body.classList.add('modal-open');
}

function closeMenu() {
  $('#menuToggle').setAttribute('aria-expanded', 'false');
  $('#mainNav').classList.remove('is-open');
}
$('#menuToggle').addEventListener('click', () => {
  const open = $('#menuToggle').getAttribute('aria-expanded') !== 'true';
  $('#menuToggle').setAttribute('aria-expanded', String(open));
  $('#mainNav').classList.toggle('is-open', open);
});
document.addEventListener('keydown', event => { if (event.key === 'Escape') closeMenu(); });
document.addEventListener('click', event => {
  const courseButton = event.target.closest('[data-course]');
  if (courseButton) showCourse(Number(courseButton.dataset.course), courseButton);
  const evidenceButton = event.target.closest('[data-review-image]');
  if (evidenceButton) showReviewImage(Number(evidenceButton.dataset.reviewImage), evidenceButton);
  const levelButton = event.target.closest('[data-level]');
  if (levelButton) {
    currentLevel = levelButton.dataset.level;
    renderCourses();
    $(`[data-level="${currentLevel}"]`).focus({ preventScroll: true });
  }
  const chooseLink = event.target.closest('[data-choose]');
  if (chooseLink) { event.preventDefault(); choose(chooseLink.dataset.choose); }
  if (event.target.closest('#mainNav a')) closeMenu();
  if (!event.target.closest('.site-header')) closeMenu();
});
$('#lang').addEventListener('click', () => { lang = lang === 'vi' ? 'en' : 'vi'; render(); });
$('#moreReviews').addEventListener('click', () => {
  const wasExpanded = expanded;
  expanded = !expanded;
  renderReviews();
  if (wasExpanded) $('#moreReviews').scrollIntoView({ behavior: 'instant', block: 'center' });
});
$('#detail .close').addEventListener('click', () => $('#detail').close());
$('#detail').addEventListener('close', () => {
  document.body.classList.remove('modal-open');
  if (lastCourseTrigger?.isConnected) lastCourseTrigger.focus({ preventScroll: true });
});
$('#detail').addEventListener('click', event => {
  if (event.target !== $('#detail')) return;
  const rect = $('#detail').getBoundingClientRect();
  if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) $('#detail').close();
});
$('#faq').addEventListener('toggle', event => {
  if (!event.target.open) return;
  $('#faq').querySelectorAll('details[open]').forEach(item => { if (item !== event.target) item.open = false; });
}, true);

$('#lead').addEventListener('submit', async event => {
  event.preventDefault();
  const form = event.currentTarget;
  const status = $('#status');
  const submit = form.querySelector('button[type="submit"]');
  if (!(window.google && google.script && google.script.run) && !SHEET_ENDPOINT) {
    status.textContent = tr('Vui lòng nhắn Facebook để cô Như xác nhận lịch test và học thử.', 'Please message Như on Facebook to confirm your test and trial lesson.');
    const contactLink = document.createElement('a');
    contactLink.href = CONTACT_URL;
    contactLink.target = '_blank';
    contactLink.rel = 'noopener noreferrer';
    contactLink.className = 'status-contact';
    contactLink.textContent = tr('Liên hệ qua Facebook', 'Contact on Facebook');
    status.append(contactLink);
    return;
  }
  submit.disabled = true;
  status.textContent = tr('Đang gửi…', 'Sending…');
  try {
    const payload = Object.fromEntries(new FormData(form));
    let result;
    if (window.google && google.script && google.script.run) {
      result = await new Promise((resolve, reject) => google.script.run.withSuccessHandler(resolve).withFailureHandler(reject).saveLead(payload));
    } else {
      const response = await fetch(SHEET_ENDPOINT, { method: 'POST', body: new URLSearchParams(payload) });
      if (!response.ok) throw new Error('Submission failed');
      result = await response.json();
    }
    if (!result.ok) throw new Error('Submission not confirmed');
    status.textContent = tr('Đã gửi đăng ký thành công!', 'Registration received!');
    form.reset();
  } catch {
    status.textContent = tr('Chưa xác nhận gửi thành công. Vui lòng liên hệ Facebook để kiểm tra.', 'Your submission has not been confirmed. Please contact us on Facebook.');
  } finally { submit.disabled = false; }
});

render();
if ('IntersectionObserver' in window) {
  // Keep the floating enquiry clear of course controls, result previews and footer text.
  const visibleSections = new Set();
  const contactObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) visibleSections.add(entry.target);
      else visibleSections.delete(entry.target);
    });
    $('#floatingCta').classList.toggle('is-hidden', visibleSections.size > 0);
  }, { threshold: 0 });
  ['.hero', '#courses', '#reviews', '#register', '.site-footer'].forEach(selector => contactObserver.observe($(selector)));
  const navObserver = new IntersectionObserver(entries => entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    $('#mainNav').querySelectorAll('a').forEach(link => {
      if (link.hash === `#${entry.target.id}`) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  }), { rootMargin: '-15% 0px -55% 0px', threshold: 0 });
  ['courses', 'teacher', 'formats', 'reviews'].forEach(id => navObserver.observe(document.getElementById(id)));
}
