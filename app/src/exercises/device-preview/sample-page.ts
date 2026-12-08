/**
 * A small sample website for the device preview: one RTL page with its own
 * responsive layout (stacked under 768 px, two columns above), so the same page
 * visibly changes between 390 and 1280 px.
 *
 * Brand-neutral on purpose: CSS system colours (Canvas, CanvasText, GrayText)
 * and the system font. It is the learner's kind of page, not the school.
 * Facts are the training data of «معرض الأفكار» (learning/lessons/templates/context/PROJECT_BRIEF.md).
 */
export const ideasExhibitionPage = `<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>معرض الأفكار</title>
<style>
  :root { color-scheme: light; }
  * { box-sizing: border-box; }
  body { margin: 0; font-family: system-ui, sans-serif; font-size: 18px; line-height: 1.7; background: Canvas; color: CanvasText; }
  header { display: flex; justify-content: space-between; align-items: center; gap: 12px; padding: 14px 20px; border-bottom: 1px solid GrayText; }
  .tag { font-size: 14px; border: 1px solid GrayText; border-radius: 6px; padding: 0 8px; }
  .hero { display: grid; gap: 20px; padding: 28px 20px; }
  h1 { margin: 0 0 12px; font-size: 30px; line-height: 1.35; }
  p { margin: 0 0 20px; }
  .art { display: grid; place-items: center; min-height: 180px; border: 2px dashed GrayText; border-radius: 12px; }
  .button { display: inline-block; padding: 12px 22px; border-radius: 10px; background: CanvasText; color: Canvas; font-weight: 700; text-decoration: none; }
  .details { padding: 8px 20px 32px; }
  h2 { margin: 0 0 12px; font-size: 24px; }
  dl { display: grid; grid-template-columns: max-content 1fr; gap: 6px 16px; margin: 0; }
  dt { font-weight: 700; }
  dd { margin: 0; }
  @media (min-width: 768px) {
    header { padding: 18px 48px; }
    .hero { grid-template-columns: 1.2fr 1fr; align-items: center; gap: 40px; padding: 64px 48px; }
    h1 { font-size: 46px; }
    .art { min-height: 300px; }
    .details { padding: 16px 48px 48px; }
    dl { grid-template-columns: repeat(4, max-content 1fr); }
  }
</style>
</head>
<body>
<header><strong>معرض الأفكار</strong><span class="tag">بيانات تدريبية</span></header>
<main>
  <section class="hero">
    <div>
      <h1>معرض الأفكار: 30 مشروعًا صغيرًا ليوم واحد</h1>
      <p>مشاريع صنعها مبتدئون، تعال وجرّبها بنفسك.</p>
      <a class="button" href="#details">اعرف تفاصيل الزيارة</a>
    </div>
    <div class="art" role="img" aria-label="مكان صورة المعرض">مكان الصورة</div>
  </section>
  <section class="details" id="details">
    <h2>تفاصيل الزيارة</h2>
    <dl>
      <dt>اليوم</dt><dd>الخميس 21 أكتوبر 2027</dd>
      <dt>الوقت</dt><dd>من 4:00 م إلى 9:00 م</dd>
      <dt>المكان</dt><dd>مساحة الورشة، الرياض</dd>
      <dt>الدخول</dt><dd>مجاني</dd>
    </dl>
  </section>
</main>
</body>
</html>`;
