/* Arabic strings + language switch. English lives in the HTML. */
(function () {
  var AR = {
    /* page titles */
    'doc-title-about': 'مصطفى معوض — مطوّر تطبيقات الجوال، واجهات أمامية، تصميم تجربة المستخدم',
    'doc-desc-about': 'مصطفى معوض، مطوّر تطبيقات جوال ومصمّم واجهات وتجربة مستخدم. خريج حديث في مجال البرمجة من بني سويف، مصر.',
    'doc-title-work': 'مصطفى معوض — أعمالي',
    'doc-desc-work': 'أعمال مصطفى معوض: موقع طلبات لمطعم كشري يعمل الآن، وتطبيق مهارات للأطفال بالعربي مبني بـ Flutter، وتطبيق مهام يومي، ومشاريع تعلّم بـ Flutter.',
    'doc-title-contact': 'مصطفى معوض — التواصل',
    'doc-desc-contact': 'تواصل مع مصطفى معوض، مطوّر تطبيقات جوال ومصمّم واجهات في مصر: بريد إلكتروني، هاتف، واتساب.',

    /* nav + footer */
    'brand': 'مصطفى معوض',
    'nav-about': 'نبذة عني',
    'nav-work': 'أعمالي',
    'nav-contact': 'التواصل',
    'foot': '© 2026 مصطفى معوض',

    /* hero */
    'hero-pill': 'ملف أعمال · 2026',
    'hero-name': 'مصطفى<br><span class="b-name-accent">معوض</span>',
    'hero-role': 'مطوّر تطبيقات الجوال · واجهات أمامية · تصميم تجربة المستخدم',
    'hero-lede': 'خريج حديث من قسم البرمجة في بني سويف، تدرّب على تطوير تطبيقات الجوال وتطوير الواجهات الأمامية وتصميم تجربة المستخدم.',
    'hero-whatsapp': 'راسلني على واتساب',
    'hero-email': 'أرسل بريدًا إلكترونيًا',
    'stat-graduated': 'سنة التخرج',
    'stat-grade': 'جيد جدًا',
    'stat-grade-label': 'التقدير العام',
    'stat-city': 'بني سويف',
    'stat-city-label': 'مكان الإقامة',
    'alt-photo': 'مصطفى معوض ببدلة، ماسك كتاب مشروع التخرج.',

    /* about */
    'about-title': 'نبذة عني',
    'about-p1': 'خريج حديث من المعهد العالي للتكنولوجيا في بني سويف، قسم البرمجة، بتقدير عام جيد جدًا. مهتم بتطوير تطبيقات الجوال وتطوير الواجهات الأمامية وتصميم تجربة المستخدم، ولديه أساس قوي في مبادئ البرمجة مع تدريب عملي وشهادات.',
    'about-p2': 'يبني تطبيقات الجوال والواجهات الأمامية، ويصمم تجربة المستخدم والواجهة خلفها. وأحدث أعماله موقع طلبات أونلاين لمطعم كشري في فيصل بالجيزة، يعمل الآن ومصمم للموبايل، وله باك إند بـ Google Apps Script يسجّل كل طلب في Google Sheet.',

    /* skills */
    'skills-title': 'المهارات التقنية',
    'skills-lead': 'اللغات والأدوات التي أبني بها فعليًا.',
    'sk-mobile': 'تطبيقات الجوال',
    'sk-mobile-3': 'تخزين محلي (SharedPreferences)',
    'sk-web': 'واجهات الويب',
    'sk-backend': 'الخلفية والبيانات',
    'sk-design': 'التصميم',
    'sk-design-1': 'تصميم تجربة المستخدم والواجهة',
    'sk-office': 'تطبيقات المكتب',
    'sk-office-1': 'تطبيقات الحاسوب والمكتب (ICDL)',

    /* education */
    'edu-title': 'التعليم والشهادات',
    'edu-school': 'المعهد العالي للتكنولوجيا، بني سويف',
    'edu-detail': 'قسم البرمجة · تخرّج 2026 · تقدير جيد جدًا',
    'edu-certs': 'الشهادات: تطوير تطبيقات الجوال، تطوير الواجهات الأمامية، تصميم تجربة المستخدم، ICDL.',

    /* work */
    'work-title': 'أعمال مختارة',
    'work-lead': 'موقع طلبات يعمل الآن، وتطبيق أطفال بالعربي مبني بـ Flutter، وتطبيق مهام من صنعي، وتطبيقات صغيرة بنيتها أثناء التعلّم.',
    'exam-tag': 'مشروع شغال · 2026',
    'exam-title': 'منصة سنتر التميز التعليمي <span class="b-ar-name" lang="en" dir="ltr">Al-Tamayoz Exam Platform</span>',
    'exam-p1': 'منصة امتحانات عربية ومن اليمين للشمال لمعلّم واحد. الطالب بيدخل بكود المعلم بيديهوله، وبياخد امتحان بميعاد، وبيشوف نتيجته سؤال بسؤال لما المعلم يطلقها.',
    'exam-p2': 'المعلم بيعمل الامتحانات بأسئلة اختيار من متعدد وأسئلة مقالية، وبيضيف الطلاب واحد واحد أو دفعة واحدة، وبيسمح لفصل كامل يدخل مرة واحدة، وبيصحح المقالي بإيده، وبيطلق النتائج لما تجهز، وبيصدّرها CSV، وبيغيّر كلمة السر بتاعته. الواجهة HTML و CSS و JavaScript مباشرة، والباك إند قاعدة بيانات Postgres.',
    'exam-open': 'افتح الموقع',
    'alt-exam-a': 'الصفحة الرئيسية لمنصة الامتحانات: شعار السنتر وجملة ترحيب وبابين للدخول، واحد للطالب وواحد للمعلم.',
    'alt-exam-b': 'باب الطالب: صورة فصل دراسي ورا شعار السنتر، وكارت بيطلب كود الطالب وزرار الدخول.',
    'alt-exam-c': 'لوحة المعلم: لينك الطلاب وزرار النسخ، وعدادات الفصول والطلاب والامتحانات والصفوف، وفورم إنشاء فصل جديد.',
    'shift-tag': 'مشروع شغال · 2026',
    'shift-title': 'دفتر ورديات كشري هند <span class="b-ar-name" lang="en" dir="ltr">Hind Koshary Shift Ledger</span>',
    'shift-p1': 'دفتر ورديات وكاشير لمطعم كشري هند: ورديتين في اليوم بتلات أرقام لكل وردية، وإجماليات شهرية، وسحب مصاريف من النقد، وتصفير الشهر مع بداية كل شهر، ودخول بحساب وصلاحيات لكل مستخدم.',
    'shift-open': 'افتح الموقع',
    'alt-ledger-a': 'شاشة الدخول لدفتر الورديات: اسم الدفتر بالعربي فوق اسم مطعم كشري هند، وحقل بريد وحقل باسورد وزرار دخول أخضر.',
    'alt-ledger-b': 'دفتر الورديات على الموبايل: اليوم والتاريخ والوردية في الأعلى، وجدول على شكل ورقة لمصروفات عامة ومبلغ واسم العامل والحضور والانصراف والمرتب.',
    'clinic-tag': 'مشروع شغال · 2026',
    'clinic-title': 'عيادة البسمة لتقويم وزراعة الأسنان <span class="b-ar-name" lang="en" dir="ltr">Al-Basma Dental Clinic</span>',
    'clinic-p1': 'موقع تعريفي بالعربي ومن اليمين للشمال لعيادة أسنان في الفشن ببني سويف: واجهة رئيسية، وقسم عن العيادة، و12 خدمة، وطبيبين، ومواعيد العمل، وفورم حجز موعد بمراجعة قبل التأكيد، وتقييمات المرضى، وقسم أخبار وتوعية، وأسئلة شائعة، وبيانات تواصل مع خريطة وكود QR لصفحة الفيسبوك.',
    'clinic-p2': 'العيادة بتحدّث الموقع من غير ما تلمس كود: فيه محرر ذاتي بيخلي الطبيب يغيّر الخدمات والأطباء ومواعيد العمل والصور والأخبار بنفسه. أنا عملت الواجهة الأمامية وصممت تجربة المستخدم.',
    'clinic-open': 'افتح الموقع',
    'alt-clinic': 'موقع عيادة البسمة على الهاتف: شريط علوي فيه شعار العيادة والقائمة وأزرار الأخبار واطلب موعد، وتحته اسم العيادة وعنوانها وزرين للتواصل وصورة لغرفة الكشف.',
    'project-tag': 'مشروع منشور · 2026',
    'project-title': 'كشري هند — موقع طلبات أونلاين',
    'project-p1': 'موقع طلبات من صفحة واحدة لمطعم كشري يعمل على مدار الساعة في فيصل بالجيزة. الموقع بالعربية ومن اليمين إلى اليسار بالكامل، ومصمّم لاستخدامه بيد واحدة على الهاتف: القائمة كاملة مع سعر لكل حجم، وسلة تحتفظ بالإجمالي، ومناطق توصيل تُضاف إليها رسومها، وصفحة إتمام الطلب ترسل الطلب النهائي إلى واتساب المطعم.',
    'project-p2': 'خلف الصفحة يعمل نظام خلفي بـ Google Apps Script يسجّل كل طلب في Google Sheets، وتعرض لوحة خاصة بالموظفين وصفحة تنبيه مباشرة الطلبات الجديدة لحظة وصولها.',
    'project-open': 'افتح الموقع',
    'alt-project': 'موقع كشري هند على الهاتف: الشعار واسم المطعم وشارة العمل 24 ساعة وزرّا طلب عبر واتساب وعنوان التوصيل.',
    'project2-tag': 'تطبيق شخصي · 2026',
    'project2-title': 'صديقك لتنظيم يومك',
    'project2-p1': 'تطبيق مهام عربي في صفحة واحدة يشتغل في المتصفح. ضيف مهمة، حدّد لها تاريخ وميعاد، علّم عليها لما تخلص، والعداد فوق القائمة بيوريك خلّصت كام.',
    'project2-p2': 'مبني بـ HTML و CSS و JavaScript مباشرة من غير أي framework. ولما يجي ميعاد المهمة بيوصلك تذكير كإشعار على الموبايل أو الكمبيوتر حتى لو التطبيق مقفول، لأن Cloudflare Worker بيفحص المواعيد كل دقيقة ويبعته.',
    'project2-open': 'افتح التطبيق',
    'alt-project2a': 'تطبيق المهام على الهاتف: مهمتين بالعربي، واحدة معلّمة بعلامة صح، وتحت كل مهمة ميعادها، والعداد فوق يظهر 1/2.',
    'alt-project2b': 'بطاقة إضافة مهمة: خانة فيها نص مكتوب وعداد 16/60، وسطر الميعاد مكتوب فيه بكرة 9:00 ص، وزر ADD.',
    'project3-tag': 'تطبيق Flutter · 2026',
    'project3-title': 'معاً نقدر: مهارات يومية للأطفال',
    'project3-p1': 'تطبيق بالعربي للأطفال بيبني المهارات اللي بيحتاجها كل يوم: التواصل، والتعامل مع الآخرين، والحياة اليومية، والأنشطة والألعاب. التطبيق من اليمين إلى اليسار بالكامل وبخط القاهرة، وبيمشي الطفل بخطوات واضحة: نقاط ومستويات وإنجازات ومسار مهام يومي وإشعارات وملف شخصي.',
    'project3-p2': 'التطبيق مبني بـ Flutter و Dart، وفيه نسخة ويب منشورة بتفتح من المتصفح على اللينك تحت.',
    'project3-open': 'افتح نسخة الويب',
    'alt-project3a': 'شاشة البداية في تطبيق معاً نقدر: شعار القلب المكوّن من قطع بازل، واسم التطبيق، وزر ابدأ الآن، وطفل مبتسم بسماعة على ودنه.',
    'alt-project3b': 'شاشة الأنشطة والألعاب: صورة بيت مقسّمة إلى خمسة أماكن بازل، كل مكان مرسوم بلون قطعته، وتحتها خمس قطع مطابقة.',
    'alt-project3c': 'الملف الشخصي للطفل: الصورة والاسم وشارة المستوى وشريط 250 نقطة وثلاث ميداليات إنجاز.',

    /* learning projects */
    'learn-title': 'مشاريع التعلّم',
    'learn-note': 'تطبيقات صغيرة بنيتها أثناء تعلّم Flutter. هي تدريبات ومشاريع تعليمية، وليست أعمالًا لعملاء.',
    'learn2-title': 'عرض النصوص وتحريكها <span class="b-learn-tag">قيد التطوير</span>',
    'learn2-p': 'تطبيق يعرض النصوص ويحرّكها، بسيط وخفيف، صُنع لعرض حديث للنبي محمد ﷺ كل يوم. ما زال في بدايته.',
    'learn3-title': 'مؤقت متعدد السرعات',
    'learn3-p': 'ثلاثة مؤقتات تعمل في الوقت نفسه، بالميكروثانية والمللي ثانية والثانية، ولكل منها بدء وإيقاف وإلغاء.',
    'learn4-title': 'اليوم والتاريخ والوقت',
    'learn4-p': 'يعرض اليوم والتاريخ والوقت بشكل مباشر: يتغيّر اليوم عند منتصف الليل، وتتغيّر الساعة كل ثانية.',
    'learn5-title': 'متجر إلكتروني <span class="b-learn-tag">النسخة الأولى</span>',
    'learn5-p': 'التسجيل أو تسجيل الدخول، وصفحة رئيسية، ومنتجات في قائمة جانبية بأسعارها مع إضافة إلى السلة بضغطة واحدة، ثم سلة بإجمالي متجدد وزر للحذف قبل إتمام الطلب.',

    /* contact */
    'contact-title': 'التواصل',
    'contact-lead': 'لنبنِ شيئًا معًا.',
    'contact-email-label': 'البريد الإلكتروني',
    'contact-phone-label': 'الهاتف',
    'contact-location-label': 'الموقع',
    'contact-location': 'الفشن، بني سويف، مصر',
    'contact-whatsapp': 'راسلني على واتساب',

    /* form */
    'form-title': 'أرسل رسالة',
    'form-name': 'اسمك',
    'form-name-ph': 'اسمك',
    'form-email': 'بريدك الإلكتروني',
    'form-email-ph': 'you@example.com',
    'form-message': 'رسالتك',
    'form-message-ph': 'اكتب رسالتك هنا',
    'form-send': 'إرسال الرسالة',
    'form-hint': 'تفضّل البريد؟ اكتب على <bdi>m.moawad.mostafa@gmail.com</bdi>'
  };

  var LABELS = {
    en: { toDark: 'Switch to dark theme', toLight: 'Switch to light theme', langAria: 'Switch to Arabic' },
    ar: { toDark: 'التبديل إلى الوضع الليلي', toLight: 'التبديل إلى الوضع النهاري', langAria: 'التبديل إلى الإنجليزية' }
  };

  var KEY = 'mm-lang';
  var html = document.documentElement;
  var page = html.getAttribute('data-page') || 'about';
  var en = {};
  var enAlt = {};
  var enPh = {};
  var titleEl = document.querySelector('title');
  var metaEl = document.querySelector('meta[name="description"]');
  var enTitle = titleEl ? titleEl.textContent : '';
  var enDesc = metaEl ? metaEl.getAttribute('content') : '';
  var lang = 'en';

  function collect() {
    var els = document.querySelectorAll('[data-i18n]');
    for (var i = 0; i < els.length; i++) {
      var k = els[i].getAttribute('data-i18n');
      if (!(k in en)) { en[k] = els[i].innerHTML; }
    }
    var alts = document.querySelectorAll('[data-i18n-alt]');
    for (var j = 0; j < alts.length; j++) {
      var a = alts[j].getAttribute('data-i18n-alt');
      if (!(a in enAlt)) { enAlt[a] = alts[j].getAttribute('alt') || ''; }
    }
    var phs = document.querySelectorAll('[data-i18n-ph]');
    for (var p = 0; p < phs.length; p++) {
      var q = phs[p].getAttribute('data-i18n-ph');
      if (!(q in enPh)) { enPh[q] = phs[p].getAttribute('placeholder') || ''; }
    }
  }

  function themeLabel() {
    var L = LABELS[lang] || LABELS.en;
    var btn = document.getElementById('themeToggle');
    if (!btn) { return; }
    var dark = html.getAttribute('data-theme') === 'dark';
    var label = dark ? L.toLight : L.toDark;
    btn.setAttribute('aria-label', label);
    btn.setAttribute('title', label);
  }

  function apply(next) {
    lang = next === 'ar' ? 'ar' : 'en';
    html.setAttribute('lang', lang);
    html.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');

    var els = document.querySelectorAll('[data-i18n]');
    for (var i = 0; i < els.length; i++) {
      var k = els[i].getAttribute('data-i18n');
      if (lang === 'ar' && AR[k] != null) { els[i].innerHTML = AR[k]; }
      else if (en[k] != null) { els[i].innerHTML = en[k]; }
    }
    var alts = document.querySelectorAll('[data-i18n-alt]');
    for (var j = 0; j < alts.length; j++) {
      var a = alts[j].getAttribute('data-i18n-alt');
      alts[j].setAttribute('alt', lang === 'ar' && AR[a] != null ? AR[a] : (enAlt[a] || ''));
    }
    var phs = document.querySelectorAll('[data-i18n-ph]');
    for (var p = 0; p < phs.length; p++) {
      var q = phs[p].getAttribute('data-i18n-ph');
      phs[p].setAttribute('placeholder', lang === 'ar' && AR[q] != null ? AR[q] : (enPh[q] || ''));
    }

    if (titleEl) {
      var tKey = 'doc-title-' + page;
      titleEl.textContent = lang === 'ar' && AR[tKey] ? AR[tKey] : enTitle;
    }
    if (metaEl) {
      var dKey = 'doc-desc-' + page;
      metaEl.setAttribute('content', lang === 'ar' && AR[dKey] ? AR[dKey] : enDesc);
    }

    var lb = document.getElementById('langToggle');
    if (lb) {
      lb.textContent = lang === 'ar' ? 'EN' : 'ع';
      lb.setAttribute('aria-label', LABELS[lang].langAria);
      lb.setAttribute('title', LABELS[lang].langAria);
    }
    window.MM_LABELS = LABELS[lang];
    themeLabel();

    document.dispatchEvent(new CustomEvent('mm:lang', { detail: { lang: lang } }));
  }

  try { lang = localStorage.getItem(KEY) === 'ar' ? 'ar' : 'en'; } catch (e) { lang = 'en'; }

  function boot() {
    collect();
    apply(lang);
    var lb = document.getElementById('langToggle');
    if (lb) {
      lb.addEventListener('click', function () {
        var next = lang === 'ar' ? 'en' : 'ar';
        try { localStorage.setItem(KEY, next); } catch (e) {}
        apply(next);
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
