/*
 * Here N Home preview: a static, client-side rebuild of the guest-facing
 * screens. All data comes from data.js and is invented. There is no backend,
 * no account, no payment, no map service and no analytics.
 */
(function () {
  'use strict';

  var D = window.HNH_DATA;
  var TX = window.HNH_TEXT;
  var LANG = document.documentElement.lang === 'ar' ? 'ar' : 'en';
  var OTHER = LANG === 'ar' ? 'en' : 'ar';
  var LIVE = 'https://herenhome.com/' + LANG;
  var REPO = 'https://github.com/Ibrahimamir22/here-home-preview';
  var P = D.photos;
  var SVCS = ['clean', 'chef', 'maid', 'furnish'];

  // ---------------------------------------------------------------- text
  var X = {
    en: {
      'demo.tag': 'Preview',
      'demo.bar': 'Interactive preview with invented homes, prices and guests. Nothing here is booked, charged or sent.',
      'demo.about': 'About this preview',
      'demo.live': 'Live site',
      'nav.homes': 'Homes', 'nav.services': 'Services', 'nav.cart': 'Cart',
      'anywhere': 'Anywhere in Egypt',
      'samplePrices': 'Sample prices for this preview',
      'map.note': 'Illustrative map. No map service is loaded.',
      'map.area': 'Approximate area. The exact address is shared after booking.',
      'map.cairo': 'Greater Cairo',
      'toast.saved': 'Saved to favourites', 'toast.removed': 'Removed from favourites',
      'toast.copied': 'Link copied', 'toast.added': 'Added to your cart', 'toast.view': 'View cart',
      'toast.demo': 'Not part of this preview. The live site has it.',
      'prop.all': 'All homes',
      'prop.sqm': '{n} m²',
      'prop.times': 'Check-in from 3:00 pm · Check-out by 12:00 pm',
      'prop.rule1': 'No smoking indoors', 'prop.rule2': 'No parties or events',
      'prop.rule3': 'Quiet hours after 11:00 pm', 'prop.pets': 'Pets allowed by arrangement', 'prop.noPets': 'No pets',
      'prop.cancel1': 'Free cancellation up to 7 days before check-in',
      'prop.cancel2': '50% refund up to 48 hours before check-in',
      'prop.cancel3': 'Sample policy for this preview',
      'prop.vibes': 'The feel of the place',
      'book.sampleGuest': 'Pre-filled with a sample guest. Edit anything.',
      'book.payDemo': 'Payments are switched off in this preview. Choosing a method only shows the flow.',
      'book.demoSent': 'In this preview, no email is sent.',
      'book.pick': 'Pick check-in and check-out to continue.',
      'book.ticks': 'Tick both boxes to continue.',
      'book.addTitle': 'Make the stay effortless',
      'book.addSub': 'Add services to the same account and pay for them in one cart.',
      'book.add.clean': 'A clean before you arrive', 'book.add.cleanD': 'Here N Clean prepares the home on the morning of check-in.',
      'book.add.chef': 'Dinner on your first night', 'book.add.chefD': 'A Here N Chef cooks and serves in the home’s own kitchen.',
      'book.add.maid': 'Help during the stay', 'book.add.maidD': 'Laundry, tidying and errands, booked by the hour.',
      'book.add.cta': 'Choose', 'book.another': 'Book another stay',
      'pay.card': 'Card', 'pay.cardS': 'Visa or Mastercard',
      'cart.add': 'Add to cart', 'cart.empty.cta': 'Browse services',
      'cart.order': 'Your order', 'cart.demoDone': 'In this preview nothing is charged and no one is contacted.',
      'clean.item': 'Here N Clean', 'maid.item': 'Here N Maid', 'chef.item': 'Here N Chef',
      'clean.sizeDetail': '{size} m² · {freq}', 'maid.detail': '{h} · {freq} · {slot}', 'chef.detail': '{guests} · {date} · {dishes} dishes',
      'chef.pickDishes': 'Pick at least one main dish.',
      'chef.perGuest': 'per guest', 'chef.chefFee': 'Chef visit',
      'furnish.doneT': 'Consultation requested',
      'furnish.doneM': 'In the live product a Here N Furnish designer calls to confirm the plan and quote. In this preview nothing is sent.',
      'furnish.again': 'Start over',
      'about.title': 'About this preview',
      'about.lead': 'Here N Home is a hospitality and rentals platform in Egypt. Guests book a furnished stay, then arrange cleaning, a private chef, home help and furnishing from the same account, in Arabic or English. This is a public, interactive preview of the guest-facing side.',
      'about.realT': 'Taken from the product',
      'about.real': ['The page structure and the booking steps', 'The interface text, in English and Arabic', 'The brand colours, type and the five service identities', 'The right-to-left Arabic layout'],
      'about.fakeT': 'Invented for the preview',
      'about.fake': ['Every home, address, price, review and guest', 'Service rates, fees and the cancellation policy', 'Booking and order numbers', 'Photos: free-licence images from Unsplash'],
      'about.offT': 'Switched off here',
      'about.off': ['Accounts and sign-in', 'Payments, emails, text messages and WhatsApp', 'Live maps: the map here is a drawing', 'The owner, staff and admin dashboards', 'Analytics or tracking of any kind'],
      'about.howT': 'How it is built',
      'about.how': 'The live platform runs a Next.js front end on a Django, Django REST Framework and Wagtail back end, with PostgreSQL, Redis and Celery for background work. This preview is a separate static rebuild of the guest screens in plain HTML, CSS and JavaScript, with all sample data in one file. It never calls the live system.',
      'about.tryT': 'Things to try',
      'about.try': ['Search by area, dates and guests, then switch to the map', 'Open a home, change the dates and follow the booking to its confirmation', 'Add a clean, a chef or a helper, then check out from one cart', 'Switch language at the top: the whole layout turns right-to-left'],
      'about.liveCta': 'Visit the live site', 'about.repoCta': 'View the repository',
      'nf.title': 'Page not found', 'nf.text': 'This page is not part of the preview.',
      'footer.note': 'Interactive preview with invented data. The live platform and its code are private.',
      'footer.stay': 'Stay', 'footer.preview': 'This preview', 'footer.repo': 'GitHub repository',
      'partner.cta': 'Become a partner',
      'title.home': 'Your home away from home', 'title.homes': 'Homes across Egypt', 'title.cart': 'Your cart',
      'reviewsShort': 'reviews', 'perNightShort': 'night', 'from': 'From'
    },
    ar: {
      'demo.tag': 'معاينة',
      'demo.bar': 'معاينة تفاعلية بمنازل وأسعار وضيوف مُختلَقة. لا يُحجز هنا شيء ولا يُدفع ولا يُرسل.',
      'demo.about': 'عن هذه المعاينة',
      'demo.live': 'الموقع الفعلي',
      'nav.homes': 'المنازل', 'nav.services': 'الخدمات', 'nav.cart': 'السلة',
      'anywhere': 'أي مكان في مصر',
      'samplePrices': 'أسعار تجريبية لهذه المعاينة',
      'map.note': 'خريطة توضيحية. لا تُحمَّل أي خدمة خرائط.',
      'map.area': 'منطقة تقريبية. يُرسَل العنوان الدقيق بعد الحجز.',
      'map.cairo': 'القاهرة الكبرى',
      'toast.saved': 'أُضيف إلى المفضّلة', 'toast.removed': 'أُزيل من المفضّلة',
      'toast.copied': 'تم نسخ الرابط', 'toast.added': 'أُضيف إلى سلتك', 'toast.view': 'عرض السلة',
      'toast.demo': 'ليس ضمن هذه المعاينة. متاح في الموقع الفعلي.',
      'prop.all': 'كل المنازل',
      'prop.sqm': '{n} م²',
      'prop.times': 'الوصول من 3:00 مساءً · المغادرة حتى 12:00 ظهرًا',
      'prop.rule1': 'ممنوع التدخين في الداخل', 'prop.rule2': 'ممنوع الحفلات والمناسبات',
      'prop.rule3': 'ساعات الهدوء بعد 11:00 مساءً', 'prop.pets': 'الحيوانات الأليفة مسموحة بالتنسيق المسبق', 'prop.noPets': 'غير مسموح بالحيوانات الأليفة',
      'prop.cancel1': 'إلغاء مجاني حتى 7 أيام قبل الوصول',
      'prop.cancel2': 'استرداد 50% حتى 48 ساعة قبل الوصول',
      'prop.cancel3': 'سياسة تجريبية لهذه المعاينة',
      'prop.vibes': 'طابع المكان',
      'book.sampleGuest': 'مُعبّأ ببيانات ضيف تجريبي. يمكنك تعديل أي شيء.',
      'book.payDemo': 'الدفع متوقف في هذه المعاينة. اختيار الطريقة يعرض الخطوات فقط.',
      'book.demoSent': 'في هذه المعاينة لا يُرسَل أي بريد.',
      'book.pick': 'اختر يومي الوصول والمغادرة للمتابعة.',
      'book.ticks': 'ضع علامة على المربعين للمتابعة.',
      'book.addTitle': 'اجعل إقامتك بلا عناء',
      'book.addSub': 'أضف خدمات إلى الحساب نفسه وادفع ثمنها من سلة واحدة.',
      'book.add.clean': 'تنظيف قبل وصولك', 'book.add.cleanD': 'يجهّز فريق Here N Clean المنزل صباح يوم الوصول.',
      'book.add.chef': 'عشاء في ليلتك الأولى', 'book.add.chefD': 'يطهو طاهٍ من Here N Chef ويقدّم الطعام في مطبخ المنزل نفسه.',
      'book.add.maid': 'مساعدة أثناء الإقامة', 'book.add.maidD': 'غسيل وترتيب ومشاوير، تُحجز بالساعة.',
      'book.add.cta': 'اختر', 'book.another': 'احجز إقامة أخرى',
      'pay.card': 'بطاقة', 'pay.cardS': 'فيزا أو ماستركارد',
      'cart.add': 'أضف إلى السلة', 'cart.empty.cta': 'تصفّح الخدمات',
      'cart.order': 'طلبك', 'cart.demoDone': 'في هذه المعاينة لا يُخصم أي مبلغ ولا يُتواصل مع أحد.',
      'clean.item': 'Here N Clean', 'maid.item': 'Here N Maid', 'chef.item': 'Here N Chef',
      'clean.sizeDetail': '{size} م² · {freq}', 'maid.detail': '{h} · {freq} · {slot}', 'chef.detail': '{guests} · {date} · {dishes} أطباق',
      'chef.pickDishes': 'اختر طبقًا رئيسيًا واحدًا على الأقل.',
      'chef.perGuest': 'للضيف', 'chef.chefFee': 'زيارة الطاهي',
      'furnish.doneT': 'تم طلب الاستشارة',
      'furnish.doneM': 'في المنصّة الفعلية يتصل بك مصمّم من Here N Furnish لتأكيد الخطة والسعر. في هذه المعاينة لا يُرسَل شيء.',
      'furnish.again': 'ابدأ من جديد',
      'about.title': 'عن هذه المعاينة',
      'about.lead': 'Here N Home منصّة ضيافة وإيجارات في مصر. يحجز الضيف إقامة مفروشة، ثم يرتّب التنظيف وطاهيًا خاصًا ومساعدة منزلية وتأثيثًا من الحساب نفسه، بالعربية أو الإنجليزية. هذه معاينة عامة وتفاعلية للجانب المخصّص للضيوف.',
      'about.realT': 'مأخوذ من المنتج',
      'about.real': ['بنية الصفحات وخطوات الحجز', 'نصوص الواجهة بالعربية والإنجليزية', 'ألوان العلامة وخطوطها وهويات الخدمات الخمس', 'تخطيط العربية من اليمين إلى اليسار'],
      'about.fakeT': 'مُختلَق لهذه المعاينة',
      'about.fake': ['كل منزل وعنوان وسعر وتقييم وضيف', 'أسعار الخدمات والرسوم وسياسة الإلغاء', 'أرقام الحجوزات والطلبات', 'الصور: صور مجانية الترخيص من Unsplash'],
      'about.offT': 'متوقف هنا',
      'about.off': ['الحسابات وتسجيل الدخول', 'المدفوعات والبريد والرسائل النصية وواتساب', 'الخرائط التفاعلية: الخريطة هنا رسم توضيحي', 'لوحات تحكم الملّاك والموظفين والإدارة', 'أي نوع من التحليلات أو التتبّع'],
      'about.howT': 'كيف بُنيت',
      'about.how': 'تعمل المنصّة الفعلية بواجهة Next.js فوق خادم Django وDjango REST Framework وWagtail، مع PostgreSQL وRedis وCelery للمهام الخلفية. هذه المعاينة إعادة بناء ثابتة ومنفصلة لشاشات الضيوف بلغات HTML وCSS وJavaScript، وكل البيانات التجريبية في ملف واحد. ولا تتصل بالنظام الفعلي أبدًا.',
      'about.tryT': 'جرّب هذا',
      'about.try': ['ابحث حسب المنطقة والتواريخ وعدد الضيوف، ثم انتقل إلى الخريطة', 'افتح منزلًا وغيّر التواريخ وتابع الحجز حتى التأكيد', 'أضف تنظيفًا أو طاهيًا أو مساعدة، ثم ادفع من سلة واحدة', 'بدّل اللغة من الأعلى: يتحوّل التخطيط كله من اليمين إلى اليسار'],
      'about.liveCta': 'زُر الموقع الفعلي', 'about.repoCta': 'عرض المستودع',
      'nf.title': 'الصفحة غير موجودة', 'nf.text': 'هذه الصفحة ليست ضمن المعاينة.',
      'footer.note': 'معاينة تفاعلية ببيانات مُختلَقة. المنصّة الفعلية وشيفرتها خاصة.',
      'footer.stay': 'الإقامة', 'footer.preview': 'هذه المعاينة', 'footer.repo': 'مستودع GitHub',
      'partner.cta': 'كن شريكًا',
      'title.home': 'بيتك بعيدًا عن البيت', 'title.homes': 'منازل في كل مصر', 'title.cart': 'سلتك',
      'reviewsShort': 'تقييم', 'perNightShort': 'ليلة', 'from': 'من'
    }
  };

  var NOUNS = {
    night: { en: ['night', 'nights'], ar: ['ليلة واحدة', 'ليلتان', '{n} ليالٍ', '{n} ليلة'] },
    guest: { en: ['guest', 'guests'], ar: ['ضيف واحد', 'ضيفان', '{n} ضيوف', '{n} ضيفًا'] },
    home: { en: ['home', 'homes'], ar: ['منزل واحد', 'منزلان', '{n} منازل', '{n} منزلًا'] },
    bedroom: { en: ['bedroom', 'bedrooms'], ar: ['غرفة نوم واحدة', 'غرفتا نوم', '{n} غرف نوم', '{n} غرفة نوم'] },
    bathroom: { en: ['bath', 'baths'], ar: ['حمّام واحد', 'حمّامان', '{n} حمّامات', '{n} حمّامًا'] },
    bed: { en: ['bed', 'beds'], ar: ['سرير واحد', 'سريران', '{n} أسرّة', '{n} سريرًا'] },
    review: { en: ['review', 'reviews'], ar: ['تقييم واحد', 'تقييمان', '{n} تقييمات', '{n} تقييمًا'] },
    service: { en: ['service', 'services'], ar: ['خدمة واحدة', 'خدمتان', '{n} خدمات', '{n} خدمة'] },
    hour: { en: ['hour', 'hours'], ar: ['ساعة واحدة', 'ساعتان', '{n} ساعات', '{n} ساعة'] },
    adult: { en: ['adult', 'adults'], ar: ['بالغ واحد', 'بالغان', '{n} بالغين', '{n} بالغًا'] },
    child: { en: ['child', 'children'], ar: ['طفل واحد', 'طفلان', '{n} أطفال', '{n} طفلًا'] },
    week: { en: ['week', 'weeks'], ar: ['أسبوع واحد', 'أسبوعان', '{n} أسابيع', '{n} أسبوعًا'] }
  };

  function t(k, vars) {
    var s = X[LANG][k];
    if (s === undefined) s = TX[LANG][k];
    if (s === undefined) s = TX.en[k];
    if (s === undefined) s = X.en[k];
    if (s === undefined) return k;
    if (vars && typeof s === 'string') {
      s = s.replace(/\{(\w+)\}/g, function (m, n) { return vars[n] !== undefined ? vars[n] : m; });
    }
    return s;
  }
  function L(o) { return o && typeof o === 'object' ? (o[LANG] !== undefined ? o[LANG] : o.en) : o; }
  function plural(n, key) {
    var f = NOUNS[key][LANG];
    if (LANG === 'en') return n + ' ' + (n === 1 ? f[0] : f[1]);
    var s = n === 1 ? f[0] : n === 2 ? f[1] : (n % 100 >= 3 && n % 100 <= 10) ? f[2] : f[3];
    return s.replace('{n}', n);
  }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  // Money always uses Western digits, as in the product.
  var LOC = LANG === 'ar' ? 'ar-EG-u-nu-latn' : 'en-US';
  var moneyFmt = new Intl.NumberFormat(LOC, { style: 'currency', currency: 'EGP', currencyDisplay: LANG === 'ar' ? 'symbol' : 'code', maximumFractionDigits: 0 });
  var compactFmt = new Intl.NumberFormat(LOC, { style: 'currency', currency: 'EGP', currencyDisplay: LANG === 'ar' ? 'symbol' : 'code', notation: 'compact', maximumFractionDigits: 1 });
  function money(n) { return moneyFmt.format(Math.round(n)); }
  function moneyShort(n) { return compactFmt.format(n); }
  function num(n) { return new Intl.NumberFormat(LOC).format(n); }
  function rating(r) { return new Intl.NumberFormat(LOC, { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(r); }

  // ---------------------------------------------------------------- dates
  function today() { var d = new Date(); d.setHours(0, 0, 0, 0); return d; }
  function addDays(d, n) { var x = new Date(d); x.setDate(x.getDate() + n); return x; }
  function iso(d) { return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
  function parseIso(s) {
    if (!s || !/^\d{4}-\d{2}-\d{2}$/.test(s)) return null;
    var p = s.split('-').map(Number); var d = new Date(p[0], p[1] - 1, p[2]);
    return isNaN(d) ? null : d;
  }
  function nightsBetween(a, b) { return Math.round((b - a) / 86400000); }
  function fmtDate(d, o) { return new Intl.DateTimeFormat(LOC, o || { day: 'numeric', month: 'short' }).format(d); }
  function fmtRange(a, b) { return fmtDate(a) + ' – ' + fmtDate(b); }

  // ---------------------------------------------------------------- helpers
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function photo(id, w) { return 'https://images.unsplash.com/photo-' + id + '?auto=format&fit=crop&w=' + w + '&q=70'; }
  function img(id, w, alt, extra) {
    return '<img src="' + photo(id, w) + '" srcset="' + photo(id, w) + ' ' + w + 'w, ' + photo(id, w * 2) + ' ' + (w * 2) + 'w" sizes="(max-width: 860px) 100vw, ' + w + 'px" alt="' + esc(alt || '') + '" ' +
      (extra || 'loading="lazy"') + ' decoding="async" referrerpolicy="no-referrer">';
  }
  function mark(s) { return '../assets/brand/mark-' + (s === 'hosting' ? 'home' : s) + '.webp'; }

  var ICONS = {
    search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
    pin: '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
    calendar: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
    users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
    heart: '<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>',
    star: '<path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>',
    bed: '<path d="M2 4v16M2 8h18a2 2 0 0 1 2 2v10M2 17h20M6 8v9"/>',
    bath: '<path d="M9 6 6.5 3.5a1.5 1.5 0 0 0-1-.5C4.68 3 4 3.68 4 4.5V17a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5"/><path d="M2 12h20M7 19v2M17 19v2"/>',
    wifi: '<path d="M5 13a10 10 0 0 1 14 0M8.5 16.5a5 5 0 0 1 7 0M2 8.82a15 15 0 0 1 20 0"/><path d="M12 20h.01"/>',
    ac: '<path d="M2 12h20M12 2v20M20 16l-4-4 4-4M4 8l4 4-4 4M16 4l-4 4-4-4M8 20l4-4 4 4"/>',
    parking: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M9 17V7h4a3 3 0 0 1 0 6H9"/>',
    pool: '<path d="M2 6c.6.5 1.2 1 2.5 1C7 7 7 5 9.5 5c2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1M2 12c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1M2 18c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/>',
    kitchen: '<path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2M7 2v20M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"/>',
    washer: '<rect x="3" y="2" width="18" height="20" rx="2"/><circle cx="12" cy="13" r="5"/><path d="M7 6h.01M10 6h.01"/>',
    tv: '<rect x="2" y="7" width="20" height="15" rx="2"/><path d="m17 2-5 5-5-5"/>',
    workspace: '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M2 20h20"/>',
    elevator: '<rect x="4" y="2" width="16" height="20" rx="2"/><path d="m9 9 3-3 3 3M9 15l3 3 3-3"/>',
    balcony: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>',
    gym: '<path d="M6.5 6.5v11M17.5 6.5v11M3 9v6M21 9v6M6.5 12h11"/>',
    heating: '<path d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    chevR: '<path d="m9 18 6-6-6-6"/>', chevL: '<path d="m15 18-6-6 6-6"/>', chevD: '<path d="m6 9 6 6 6-6"/>',
    x: '<path d="M18 6 6 18M6 6l12 12"/>',
    menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
    bag: '<path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18M16 10a4 4 0 0 1-8 0"/>',
    shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/>',
    sparkles: '<path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z"/><path d="M19 3v4M17 5h4"/>',
    clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
    globe: '<circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>',
    key: '<circle cx="7.5" cy="15.5" r="5.5"/><path d="m21 2-9.6 9.6M15.5 7.5l3 3L22 7l-3-3"/>',
    video: '<path d="m22 8-6 4 6 4V8Z"/><rect x="2" y="6" width="14" height="12" rx="2"/>',
    headset: '<path d="M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3"/>',
    home: '<path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M9 22V12h6v10"/>',
    list: '<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>',
    map: '<path d="M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3z"/><path d="M9 3v15M15 6v15"/>',
    minus: '<path d="M5 12h14"/>', plus: '<path d="M5 12h14M12 5v14"/>',
    ext: '<path d="M15 3h6v6M10 14 21 3M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>',
    info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/>',
    trash: '<path d="M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>',
    card: '<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20"/>',
    phone: '<rect x="5" y="2" width="14" height="20" rx="2"/><path d="M12 18h.01"/>',
    bank: '<path d="M3 22h18M6 18v-7M10 18v-7M14 18v-7M18 18v-7M12 2l8 5H4z"/>',
    transfer: '<path d="M7 7h13l-4-4M17 17H4l4 4"/>',
    share: '<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.59 13.51 6.83 3.98M15.41 6.51l-6.82 3.98"/>',
    arrow: '<path d="M5 12h14M12 5l7 7-7 7"/>',
    grid: '<rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/>',
    mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/>',
    leaf: '<path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6"/>'
  };
  function icon(n, cls) { return '<svg class="icon ' + (cls || '') + '" viewBox="0 0 24 24" aria-hidden="true">' + (ICONS[n] || '') + '</svg>'; }
  var AMEN_ICON = { wifi: 'wifi', ac: 'ac', parking: 'parking', pool: 'pool', gym: 'gym', kitchen: 'kitchen', washer: 'washer', tv: 'tv', workspace: 'workspace', elevator: 'elevator', balcony: 'balcony', heating: 'heating' };

  var store = {
    get: function (k, d) { try { var v = sessionStorage.getItem('hnh-preview:' + k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
    set: function (k, v) { try { sessionStorage.setItem('hnh-preview:' + k, JSON.stringify(v)); } catch (e) { /* storage off */ } }
  };

  function toast(msg, link) {
    var el = $('#toast');
    el.innerHTML = '<span>' + esc(msg) + '</span>' + (link ? '<a href="' + link.href + '">' + esc(link.label) + '</a>' : '');
    el.classList.add('show');
    clearTimeout(toast.t);
    toast.t = setTimeout(function () { el.classList.remove('show'); }, 3200);
  }

  // Deterministic pseudo-random numbers, so every visitor sees the same calendar.
  function seeded(str) {
    var h = 2166136261;
    for (var i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
    return function () { h = Math.imul(h ^ (h >>> 15), 2246822507); h = Math.imul(h ^ (h >>> 13), 3266489909); h ^= h >>> 16; return (h >>> 0) / 4294967296; };
  }
  var blockedCache = {};
  function blockedFor(p) {
    if (blockedCache[p.slug]) return blockedCache[p.slug];
    var rnd = seeded(p.slug), set = {}, start = today(), day = 2 + Math.floor(rnd() * 4);
    while (day < 150) {
      var len = 2 + Math.floor(rnd() * 4);
      for (var i = 0; i < len; i++) set[iso(addDays(start, day + i))] = true;
      day += len + 9 + Math.floor(rnd() * 16);
    }
    blockedCache[p.slug] = set;
    return set;
  }
  function rangeFree(p, a, b) {
    var bl = blockedFor(p);
    for (var d = new Date(a); d < b; d = addDays(d, 1)) if (bl[iso(d)]) return false;
    return true;
  }
  function suggestDates(p) {
    var n = Math.max(p.minNights, 3);
    for (var s = 10; s < 140; s++) {
      var a = addDays(today(), s), b = addDays(a, n);
      if (rangeFree(p, a, b)) return { start: a, end: b };
    }
    return { start: addDays(today(), 10), end: addDays(today(), 10 + n) };
  }

  function bySlug(slug) { for (var i = 0; i < D.properties.length; i++) if (D.properties[i].slug === slug) return D.properties[i]; return null; }
  function areaName(p) { return L(D.areas[p.area]); }
  function cityOf(p) { return D.areas[p.area].city; }

  // ---------------------------------------------------------------- favourites and cart
  function favs() { return store.get('favs', ['nile-window-apartment']); }
  function isFav(slug) { return favs().indexOf(slug) !== -1; }
  function toggleFav(slug) {
    var f = favs(), i = f.indexOf(slug);
    if (i === -1) { f.push(slug); toast(t('toast.saved')); } else { f.splice(i, 1); toast(t('toast.removed')); }
    store.set('favs', f);
    return i === -1;
  }
  function cart() { return store.get('cart', []); }
  function setCart(c) { store.set('cart', c); var n = cartCount(); $$('.cart-count').forEach(function (el) { el.textContent = n; el.hidden = !n; }); }
  function cartCount() { return cart().reduce(function (s, it) { return s + it.qty; }, 0); }
  function addToCart(item) {
    var c = cart();
    item.id = item.svc + '-' + Date.now().toString(36);
    item.qty = 1;
    c.push(item);
    setCart(c);
    toast(t('toast.added'), { href: '#/cart', label: t('toast.view') });
  }
  function cartTotals(items) {
    var sub = items.reduce(function (s, it) { return s + it.price * it.qty; }, 0);
    var fee = Math.round(sub * D.services.feeRate);
    var vat = Math.round((sub + fee) * D.services.vatRate);
    return { sub: sub, fee: fee, vat: vat, total: sub + fee + vat };
  }
  function ref(prefix) {
    var a = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789', s = '';
    for (var i = 0; i < 6; i++) s += a[Math.floor(Math.random() * a.length)];
    return prefix + '-' + s;
  }

  // ---------------------------------------------------------------- routing
  function route() {
    var h = location.hash.replace(/^#/, '') || '/';
    var i = h.indexOf('?');
    var path = i === -1 ? h : h.slice(0, i);
    var q = new URLSearchParams(i === -1 ? '' : h.slice(i + 1));
    return { path: path, parts: path.split('/').filter(Boolean), q: q };
  }
  function qs(obj) {
    var u = new URLSearchParams();
    Object.keys(obj).forEach(function (k) { if (obj[k] !== undefined && obj[k] !== null && obj[k] !== '' && obj[k] !== false) u.set(k, obj[k]); });
    var s = u.toString();
    return s ? '?' + s : '';
  }
  function go(h) { if (location.hash === h) render(); else location.hash = h; }
  function langHref() { return '../' + OTHER + '/' + location.hash; }

  // ---------------------------------------------------------------- shell
  function header(active) {
    var n = cartCount();
    var svcLinks = SVCS.map(function (s) {
      return '<a href="#/' + s + '"><span class="mk" style="background:var(--' + s + '-tint)"><img src="' + mark(s) + '" alt=""></span><span><b>' + t('h.depts.' + s + '.name') + '</b><small>' + t('h.depts.' + s + '.blurb') + '</small></span></a>';
    }).join('');
    return '' +
      '<div class="demo-bar" role="note"><div class="wrap"><span class="tag">' + t('demo.tag') + '</span><span>' + t('demo.bar') + '</span><span class="sp"></span>' +
      '<a href="#/about">' + t('demo.about') + '</a><a href="' + LIVE + '" target="_blank" rel="noopener">' + t('demo.live') + '</a></div></div>' +
      '<header class="site-header" id="hdr"><div class="wrap">' +
      '<a class="logo" href="#/" aria-label="Here N Home"><img src="' + mark('home') + '" alt="" width="30" height="27"><span>Here N Home</span></a>' +
      '<nav class="nav" aria-label="' + esc(t('h.nav.menu')) + '">' +
      '<a href="#/homes" class="' + (active === 'homes' ? 'on' : '') + '">' + t('nav.homes') + '</a>' +
      '<div class="dropdown" id="svc-dd"><button type="button" aria-expanded="false" aria-haspopup="true" class="' + (SVCS.indexOf(active) !== -1 ? 'on' : '') + '">' + t('nav.services') + ' ' + icon('chevD', 'sm') + '</button><div class="dropdown-menu">' + svcLinks + '</div></div>' +
      '<a href="#/about" class="' + (active === 'about' ? 'on' : '') + '">' + t('demo.about') + '</a></nav>' +
      '<div class="header-actions">' +
      '<a class="lang-btn" id="lang-link" href="' + langHref() + '" hreflang="' + OTHER + '" lang="' + OTHER + '" aria-label="' + esc(t('h.nav.langToggleAria')) + '">' + (OTHER === 'ar' ? 'العربية' : 'English') + '</a>' +
      '<a class="icon-btn" href="#/cart" aria-label="' + esc(t('nav.cart')) + '">' + icon('bag') + '<span class="count cart-count"' + (n ? '' : ' hidden') + '>' + n + '</span></a>' +
      '<button class="icon-btn menu-btn" id="menu-btn" type="button" aria-label="' + esc(t('h.nav.menu')) + '">' + icon('menu') + '</button>' +
      '</div></div></header>' +
      '<div class="drawer" id="drawer" aria-hidden="true"><div class="scrim" data-close></div><div class="sheet" role="dialog" aria-label="' + esc(t('h.nav.menu')) + '">' +
      '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px"><span class="logo"><img src="' + mark('home') + '" alt="" width="30" height="27">Here N Home</span><button class="icon-btn" data-close aria-label="' + esc(t('pp.booking.close')) + '">' + icon('x') + '</button></div>' +
      '<a href="#/homes">' + icon('home') + t('nav.homes') + '</a>' +
      SVCS.map(function (s) { return '<a href="#/' + s + '"><img class="mk" src="' + mark(s) + '" alt="">' + t('h.depts.' + s + '.name') + '</a>'; }).join('') +
      '<hr><a href="#/cart">' + icon('bag') + t('nav.cart') + '</a><a href="#/about">' + icon('info') + t('demo.about') + '</a>' +
      '<a href="' + LIVE + '" target="_blank" rel="noopener">' + icon('ext') + t('demo.live') + '</a></div></div>';
  }

  function footer() {
    return '<footer class="site-footer"><div class="wrap"><div class="cols">' +
      '<div class="brand"><span class="logo"><img src="' + mark('white') + '" alt="" width="30" height="27">Here N Home</span><p>' + t('h.footer.tagline') + '</p></div>' +
      '<div><h4>' + t('footer.stay') + '</h4><ul><li><a href="#/homes">' + t('h.nav.stays') + '</a></li>' +
      ['cairo', 'north-coast', 'ain-sokhna', 'hurghada'].map(function (c) { return '<li><a href="#/homes' + qs({ where: c }) + '">' + L(D.cities[c]) + '</a></li>'; }).join('') + '</ul></div>' +
      '<div><h4>' + t('h.footer.colServices') + '</h4><ul>' + SVCS.map(function (s) { return '<li><a href="#/' + s + '">' + t('h.depts.' + s + '.name') + '</a></li>'; }).join('') + '</ul></div>' +
      '<div><h4>' + t('footer.preview') + '</h4><ul><li><a href="#/about">' + t('demo.about') + '</a></li>' +
      '<li><a href="' + LIVE + '" target="_blank" rel="noopener">' + t('demo.live') + ' ↗</a></li>' +
      '<li><a href="' + REPO + '" target="_blank" rel="noopener">' + t('footer.repo') + ' ↗</a></li></ul></div>' +
      '</div><div class="bottom"><span>© ' + new Date().getFullYear() + ' Here N Home</span><span>' + t('footer.note') + '</span></div></div></footer>';
  }

  // ---------------------------------------------------------------- static map
  // A drawn map of Egypt. Points are [longitude, latitude]; no tiles, no API.
  var COAST_N = [[25.15, 31.58], [26.3, 31.5], [27.23, 31.35], [28.2, 31.05], [28.95, 30.83], [29.5, 30.95], [29.9, 31.2], [30.07, 31.32], [30.42, 31.46], [31.0, 31.6], [31.82, 31.52], [32.3, 31.27], [33.1, 31.15], [33.8, 31.13], [34.24, 31.3]];
  var SINAI_E = [[34.88, 29.49], [34.66, 28.97], [34.52, 28.5], [34.25, 27.73]];
  var SUEZ_E = [[33.62, 28.24], [33.18, 28.9], [32.72, 29.6], [32.58, 29.95]];
  var COAST_RED = [[32.55, 29.97], [32.35, 29.58], [32.65, 29.11], [33.08, 28.36], [33.68, 27.39], [33.81, 27.25], [33.94, 26.74], [34.28, 26.1], [34.89, 25.07], [35.47, 23.95], [35.6, 23.5], [36.6, 22.2], [36.9, 22.0]];
  var SAUDI = [[37.4, 25.0], [36.6, 25.8], [35.8, 26.9], [35.2, 27.9], [34.95, 28.6], [35.0, 29.53]];
  var NILE = [[31.25, 30.05], [31.15, 29.5], [31.1, 29.07], [30.77, 28.1], [30.85, 27.6], [31.18, 27.18], [31.7, 26.56], [32.25, 26.1], [32.72, 25.69], [32.87, 24.6], [32.9, 24.09], [32.6, 23.4], [31.9, 22.6], [31.4, 21.9]];
  var CAIRO_BOX = { lon0: 30.85, lon1: 31.6, lat0: 29.88, lat1: 30.15 };
  var INSET = { x: 14, y: 140, w: 250, h: 150 };
  var PIN_OFF = { 'alexandria': [30, -8], 'north-coast': [-30, 10], 'ain-sokhna': [30, 6], 'sheikh-zayed': [4, 22] };

  function proj(p) { return [((p[0] - 24.6) * 40), ((32.6 - p[1]) * 44.8)]; }
  function pts(arr) { return arr.map(function (p) { var q = proj(p); return q[0].toFixed(1) + ',' + q[1].toFixed(1); }).join(' '); }
  function inCairo(a) { return a.lon >= CAIRO_BOX.lon0 && a.lon <= CAIRO_BOX.lon1 && a.lat >= CAIRO_BOX.lat0 && a.lat <= CAIRO_BOX.lat1; }
  function projInset(a) {
    return [INSET.x + (a.lon - CAIRO_BOX.lon0) / (CAIRO_BOX.lon1 - CAIRO_BOX.lon0) * INSET.w,
      INSET.y + (CAIRO_BOX.lat1 - a.lat) / (CAIRO_BOX.lat1 - CAIRO_BOX.lat0) * INSET.h];
  }
  function pinSvg(x, y, label, slug, on) {
    var w = Math.max(44, label.length * 7.4 + 18);
    return '<g class="pin' + (on ? ' on' : '') + '" data-pin="' + slug + '" transform="translate(' + x.toFixed(1) + ',' + y.toFixed(1) + ')" tabindex="0" role="button" aria-label="' + esc(label) + '">' +
      '<rect x="' + (-w / 2) + '" y="-30" width="' + w + '" height="24" rx="12"/><path d="M-5 -7 L0 0 L5 -7" fill="' + (on ? '#1C1917' : '#fff') + '"/>' +
      '<text x="0" y="-14" text-anchor="middle">' + esc(label) + '</text></g>';
  }
  function dotSvg(x, y) {
    return '<circle cx="' + x + '" cy="' + y + '" r="16" fill="rgba(223,107,43,.18)"/><circle cx="' + x + '" cy="' + y + '" r="7" fill="#df6b2b" stroke="#fff" stroke-width="2.5"/>';
  }
  function egyptMap(homes, opts) {
    opts = opts || {};
    var land = pts(COAST_N) + ' ' + pts(SINAI_E) + ' ' + pts(SUEZ_E) + ' ' + pts(COAST_RED) + ' ' + pts([[25.0, 22.0], [25.0, 31.5]]);
    var med = pts([[12, 34], [12, 32.0], [24.0, 31.62]]) + ' ' + pts(COAST_N) + ' ' + pts([[34.5, 31.62], [34.8, 32.4], [36, 34]]);
    var red = pts(COAST_RED) + ' ' + pts([[37.4, 21.0], [38, 21.0]]) + ' ' + pts(SAUDI) + ' ' + pts(SINAI_E) + ' ' + pts(SUEZ_E);
    var nile = 'M' + NILE.map(function (p) { return proj(p).map(function (v) { return v.toFixed(1); }).join(','); }).join(' L');
    var deltaW = 'M' + [[31.25, 30.05], [30.9, 30.6], [30.42, 31.46]].map(function (p) { return proj(p).join(','); }).join(' L');
    var deltaE = 'M' + [[31.25, 30.05], [31.4, 30.6], [31.82, 31.52]].map(function (p) { return proj(p).join(','); }).join(' L');
    var canal = 'M' + [[32.3, 31.27], [32.32, 30.6], [32.55, 29.97]].map(function (p) { return proj(p).join(','); }).join(' L');

    var cairoHomes = homes.filter(function (p) { return inCairo(D.areas[p.area]); });
    var others = homes.filter(function (p) { return !inCairo(D.areas[p.area]); });
    var showInset = cairoHomes.length > 0;
    var c = proj([31.24, 30.04]);
    var g = '';
    // labels of seas and places
    g += '<text x="' + proj([26.4, 32.15])[0] + '" y="' + proj([26.4, 32.15])[1] + '" class="sea-l">' + (LANG === 'ar' ? 'البحر المتوسط' : 'Mediterranean Sea') + '</text>';
    g += '<text x="' + proj([34.75, 26.6])[0] + '" y="' + proj([34.75, 26.6])[1] + '" class="sea-l" transform="rotate(59 ' + proj([34.75, 26.6]).join(' ') + ')">' + (LANG === 'ar' ? 'البحر الأحمر' : 'Red Sea') + '</text>';
    if (showInset) {
      var ix = INSET.x, iy = INSET.y, iw = INSET.w, ih = INSET.h;
      g += '<path d="M' + c[0] + ',' + c[1] + ' L' + (ix + iw) + ',' + iy + '" stroke="#a84a19" stroke-width="1.2" stroke-dasharray="4 4" fill="none"/>';
      g += '<circle cx="' + c[0] + '" cy="' + c[1] + '" r="10" fill="#a84a19" stroke="#fff" stroke-width="2"/><text x="' + c[0] + '" y="' + (c[1] + 4) + '" text-anchor="middle" class="cl-t">' + cairoHomes.length + '</text>';
      g += '<g class="inset"><rect x="' + ix + '" y="' + iy + '" width="' + iw + '" height="' + ih + '" rx="12" fill="#FBF8F2" stroke="#a84a19" stroke-width="1.2"/>';
      var n0 = projInset({ lon: 31.23, lat: 30.15 }), n1 = projInset({ lon: 31.25, lat: 29.88 });
      g += '<path d="M' + n0[0] + ',' + n0[1] + ' C' + (n0[0] - 6) + ',' + (n0[1] + 50) + ' ' + (n1[0] + 6) + ',' + (n1[1] - 50) + ' ' + n1[0] + ',' + n1[1] + '" stroke="#9cc3d8" stroke-width="4" fill="none"/>';
      g += '<text x="' + (ix + 10) + '" y="' + (iy + 18) + '" class="inset-l">' + t('map.cairo') + '</text>';
      cairoHomes.forEach(function (p) {
        var q = projInset(D.areas[p.area]);
        var off = PIN_OFF[p.area] || [0, 0];
        g += opts.single ? dotSvg(q[0], q[1]) : pinSvg(q[0] + off[0], q[1] + 6 + off[1], moneyShort(p.price), p.slug, opts.selected === p.slug);
      });
      g += '</g>';
    }
    others.forEach(function (p) {
      var q = proj([D.areas[p.area].lon, D.areas[p.area].lat]);
      var off = PIN_OFF[p.area] || [0, 0];
      g += opts.single ? dotSvg(q[0], q[1]) : pinSvg(q[0] + off[0], q[1] + off[1], moneyShort(p.price), p.slug, opts.selected === p.slug);
    });
    var vb = opts.viewBox || '0 0 504 330';
    return '<svg viewBox="' + vb + '" preserveAspectRatio="xMidYMid ' + (opts.slice ? 'slice' : 'meet') + '" role="img" aria-label="' + esc(t('pp.location')) + '">' +
      '<style>.sea-l{font:italic 600 13px ' + (LANG === 'ar' ? 'Cairo Variable,sans-serif' : 'Fraunces Variable,serif') + ';fill:#6d93a8;letter-spacing:.04em}.inset-l{font:700 11px Inter Variable,Cairo Variable,sans-serif;fill:#a84a19}.cl-t{font:700 11px Inter Variable,sans-serif;fill:#fff}</style>' +
      '<rect x="-600" y="-200" width="1700" height="900" fill="#ECE6DA"/>' +
      '<polygon points="' + med + '" fill="#CFE3EE"/><polygon points="' + red + '" fill="#CFE3EE"/>' +
      '<polygon points="' + land + '" fill="#F6F0E4" stroke="#D9CBB2" stroke-width="1.4" stroke-linejoin="round"/>' +
      '<path d="' + nile + '" stroke="#9cc3d8" stroke-width="2.6" fill="none" stroke-linejoin="round"/>' +
      '<path d="' + deltaW + '" stroke="#9cc3d8" stroke-width="1.6" fill="none"/><path d="' + deltaE + '" stroke="#9cc3d8" stroke-width="1.6" fill="none"/>' +
      '<path d="' + canal + '" stroke="#9cc3d8" stroke-width="1.4" fill="none"/>' +
      g + '</svg>';
  }

  // ---------------------------------------------------------------- shared pieces
  function homeCard(p, o) {
    o = o || {};
    var cover = p.photos[0][1];
    var href = '#/homes/' + p.slug + (o.q ? qs(o.q) : '');
    var fav = isFav(p.slug);
    var badge = p.favourite ? '<span class="badge white">' + t('p.browse.guestFavourite') + '</span>' : (p.instant ? '<span class="badge white">' + icon('sparkles', 'sm') + t('pp.hl.instantBook') + '</span>' : '');
    return '<article class="home-card' + (o.hl ? ' hl' : '') + '" data-card="' + p.slug + '">' +
      '<a class="ph" href="' + href + '">' + img(cover, 480, L(p.title)) + badge + '</a>' +
      '<button class="fav' + (fav ? ' on' : '') + '" data-fav="' + p.slug + '" aria-pressed="' + fav + '" aria-label="' + esc(t(fav ? 'p.card.removeFromFavorites' : 'p.card.saveToFavorites')) + '">' + icon('heart') + '</button>' +
      '<a href="' + href + '" class="info">' +
      '<div class="t"><h3>' + esc(L(p.title)) + '</h3><span class="rt num">' + icon('star', 'fill') + rating(p.rating) + '</span></div>' +
      '<div class="meta">' + esc(areaName(p)) + ' · ' + t('p.types.' + p.type) + '</div>' +
      '<div class="meta">' + plural(p.bedrooms, 'bedroom') + ' · ' + plural(p.guests, 'guest') + '</div>' +
      '<div class="price num"><b>' + money(p.price) + '</b> <span class="muted">/ ' + t('perNightShort') + '</span></div></a></article>';
  }

  function counterRow(key, label, sub, val, min, max) {
    return '<div class="counter-row"><div><b>' + label + '</b><small>' + sub + '</small></div><div class="counter">' +
      '<button type="button" data-step="' + key + '" data-d="-1" aria-label="' + esc(t('c.decrease') + ': ' + label) + '"' + (val <= min ? ' disabled' : '') + '>' + icon('minus', 'sm') + '</button>' +
      '<output class="num">' + val + '</output>' +
      '<button type="button" data-step="' + key + '" data-d="1" aria-label="' + esc(t('c.increase') + ': ' + label) + '"' + (val >= max ? ' disabled' : '') + '>' + icon('plus', 'sm') + '</button></div></div>';
  }

  // Calendar with range selection. state: {view, start, end, blocked, minNights, months}
  function calendarHTML(st) {
    var months = st.months || 2, html = '', t0 = today();
    var dows = [];
    for (var i = 0; i < 7; i++) dows.push(new Intl.DateTimeFormat(LOC, { weekday: 'narrow' }).format(new Date(2026, 1, 1 + i)));
    for (var m = 0; m < months; m++) {
      var first = new Date(st.view.getFullYear(), st.view.getMonth() + m, 1);
      var days = new Date(first.getFullYear(), first.getMonth() + 1, 0).getDate();
      html += '<div class="cal-month"><h4>' + new Intl.DateTimeFormat(LOC, { month: 'long', year: 'numeric' }).format(first) + '</h4><div class="cal-grid">';
      html += dows.map(function (d) { return '<span class="dow">' + d + '</span>'; }).join('');
      for (var b = 0; b < first.getDay(); b++) html += '<span></span>';
      for (var dd = 1; dd <= days; dd++) {
        var date = new Date(first.getFullYear(), first.getMonth(), dd), k = iso(date);
        var past = date < t0, blocked = st.blocked && st.blocked[k];
        var cls = 'cal-day';
        if (blocked && !past) cls += ' blocked';
        if (st.start && iso(st.start) === k) cls += ' start';
        if (st.end && iso(st.end) === k) cls += ' end';
        if (st.start && st.end && date > st.start && date < st.end) cls += ' in-range';
        html += '<button type="button" class="' + cls + ' num" data-day="' + k + '"' + (past || blocked ? ' disabled' : '') + ' aria-label="' + fmtDate(date, { weekday: 'long', day: 'numeric', month: 'long' }) + '">' + dd + '</button>';
      }
      html += '</div></div>';
    }
    return html;
  }
  function calPick(st, k, blocked) {
    var d = parseIso(k);
    if (!st.start || st.end || d <= st.start) { st.start = d; st.end = null; return null; }
    for (var x = addDays(st.start, 1); x < d; x = addDays(x, 1)) if (blocked && blocked[iso(x)]) { st.start = d; st.end = null; return null; }
    if (st.minNights && nightsBetween(st.start, d) < st.minNights) return t('b.minNightsRequired', { min: st.minNights });
    st.end = d;
    return null;
  }
  // Mount a calendar inside `box`. onChange fires with the state after each pick.
  function mountCal(box, st, onChange) {
    function paint() {
      box.innerHTML = '<div class="cal-head"><span class="hint">' + (st.start && !st.end ? t('h.search.checkOutHint') : st.start && st.end ? plural(nightsBetween(st.start, st.end), 'night') + ' · ' + fmtRange(st.start, st.end) : t('h.search.checkInHint')) + '</span>' +
        '<span class="cal-nav"><button type="button" data-cal="-1" aria-label="' + esc(t('h.search.prevMonth')) + '">' + icon('chevL', 'sm flip') + '</button><button type="button" data-cal="1" aria-label="' + esc(t('h.search.nextMonth')) + '">' + icon('chevR', 'sm flip') + '</button></span></div>' +
        '<div class="cal' + ((st.months || 2) === 1 ? ' one' : '') + '">' + calendarHTML(st) + '</div>' + (st.footer ? st.footer() : '');
    }
    box.addEventListener('click', function (e) {
      var nav = e.target.closest('[data-cal]');
      if (nav) {
        e.stopPropagation();
        var nv = new Date(st.view.getFullYear(), st.view.getMonth() + Number(nav.dataset.cal), 1);
        var floor = new Date(today().getFullYear(), today().getMonth(), 1);
        if (nv >= floor) { st.view = nv; paint(); }
        return;
      }
      var day = e.target.closest('[data-day]');
      if (day && !day.disabled) {
        e.stopPropagation();
        var err = calPick(st, day.dataset.day, st.blocked);
        if (err) toast(err);
        paint();
        if (onChange) onChange(st);
      }
    });
    paint();
    return paint;
  }

  // Close popovers when clicking elsewhere.
  document.addEventListener('click', function (e) {
    $$('[data-pop].open').forEach(function (w) { if (!w.contains(e.target)) { w.classList.remove('open'); var pp = $('.popover', w); if (pp) pp.hidden = true; } });
    var dd = $('#svc-dd');
    if (dd && !dd.contains(e.target)) { dd.classList.remove('open'); var b = $('button', dd); if (b) b.setAttribute('aria-expanded', 'false'); }
  });
  function togglePop(wrap) {
    var open = !wrap.classList.contains('open');
    $$('[data-pop].open').forEach(function (w) { if (w !== wrap) { w.classList.remove('open'); $('.popover', w).hidden = true; } });
    wrap.classList.toggle('open', open);
    $('.popover', wrap).hidden = !open;
    return open;
  }

  // ---------------------------------------------------------------- search bar
  var WHERE_OPTS = ['cairo', 'new-cairo', 'zamalek', 'maadi', 'sheikh-zayed', 'north-coast', 'ain-sokhna', 'hurghada', 'alexandria'];
  function whereLabel(w) { return !w ? t('anywhere') : D.cities[w] && !D.areas[w] ? L(D.cities[w]) : D.areas[w] ? L(D.areas[w]) : t('anywhere'); }
  function searchBarHTML(s, compact) {
    var opts = '<option value="">' + t('anywhere') + '</option>' + WHERE_OPTS.map(function (w) {
      var lab = D.areas[w] ? L(D.areas[w]) : L(D.cities[w]);
      if (w !== 'cairo' && D.areas[w] && D.areas[w].city === 'cairo') lab = '— ' + lab;
      return '<option value="' + w + '"' + (s.where === w ? ' selected' : '') + '>' + lab + '</option>';
    }).join('');
    var when = s.start && s.end ? fmtRange(s.start, s.end) : t('h.search.whenPh');
    var guests = s.adults + s.children;
    return '<form class="searchbar' + (compact ? ' compact' : '') + '" data-search>' +
      '<label class="field where"><span class="ic">' + icon('pin') + '</span><span style="flex:1;min-width:0"><span class="lbl">' + t('h.search.where') + '</span><select name="where" aria-label="' + esc(t('h.search.where')) + '">' + opts + '</select></span></label>' +
      '<div class="field" data-pop="when" style="cursor:pointer"><span class="ic">' + icon('calendar') + '</span><button type="button" data-open style="text-align:start;flex:1;min-width:0"><span class="lbl">' + t('h.search.when') + '</span><span class="val num' + (s.start && s.end ? '' : ' ph') + '">' + when + '</span></button>' +
      '<div class="popover wide" hidden style="inset-inline-start:0"><div data-calbox></div></div></div>' +
      '<div class="field" data-pop="guests" style="cursor:pointer"><span class="ic">' + icon('users') + '</span><button type="button" data-open style="text-align:start;flex:1;min-width:0"><span class="lbl">' + t('h.search.guests') + '</span><span class="val">' + plural(guests, 'guest') + '</span></button>' +
      '<div class="popover" hidden style="inset-inline-end:0">' + counterRow('adults', t('h.search.adults'), t('h.search.adultsSub'), s.adults, 1, 16) + counterRow('children', t('h.search.children'), t('h.search.childrenSub'), s.children, 0, 10) +
      '<div style="display:flex;justify-content:flex-end;margin-top:8px"><button type="button" class="btn btn-dark sm" data-done>' + t('h.search.apply') + '</button></div></div></div>' +
      '<button class="btn btn-primary go" type="submit">' + icon('search', 'sm') + t('h.search.search') + '</button></form>';
  }
  function mountSearch(root, s, onSubmit) {
    var form = $('[data-search]', root);
    if (!form) return;
    var whenW = $('[data-pop="when"]', form), guestsW = $('[data-pop="guests"]', form);
    var calSt = { view: new Date((s.start || today()).getFullYear(), (s.start || today()).getMonth(), 1), start: s.start, end: s.end, months: window.innerWidth < 860 ? 1 : 2,
      footer: function () { return '<div style="display:flex;justify-content:space-between;margin-top:14px"><button type="button" class="btn btn-ghost sm" data-clear>' + t('h.search.clearDates') + '</button><button type="button" class="btn btn-dark sm" data-done>' + t('h.search.apply') + '</button></div>'; } };
    var box = $('[data-calbox]', whenW);
    var paintS = mountCal(box, calSt, function (st) {
      s.start = st.start; s.end = st.end;
      $('.val', whenW).textContent = s.start && s.end ? fmtRange(s.start, s.end) : t('h.search.whenPh');
      $('.val', whenW).classList.toggle('ph', !(s.start && s.end));
    });
    box.addEventListener('click', function (e) {
      if (e.target.closest('[data-clear]')) { e.stopPropagation(); calSt.start = calSt.end = s.start = s.end = null; $('.val', whenW).textContent = t('h.search.whenPh'); $('.val', whenW).classList.add('ph'); paintS(); }
      if (e.target.closest('[data-done]')) { e.stopPropagation(); togglePop(whenW); }
    });
    $('[data-open]', whenW).addEventListener('click', function (e) { e.stopPropagation(); togglePop(whenW); });
    $('[data-open]', guestsW).addEventListener('click', function (e) { e.stopPropagation(); togglePop(guestsW); });
    $('.popover', guestsW).addEventListener('click', function (e) {
      e.stopPropagation();
      var b = e.target.closest('[data-step]');
      if (b) {
        var k = b.dataset.step; s[k] = Math.max(k === 'adults' ? 1 : 0, Math.min(k === 'adults' ? 16 : 10, s[k] + Number(b.dataset.d)));
        $('.popover', guestsW).innerHTML = counterRow('adults', t('h.search.adults'), t('h.search.adultsSub'), s.adults, 1, 16) + counterRow('children', t('h.search.children'), t('h.search.childrenSub'), s.children, 0, 10) +
          '<div style="display:flex;justify-content:flex-end;margin-top:8px"><button type="button" class="btn btn-dark sm" data-done>' + t('h.search.apply') + '</button></div>';
        $('.val', guestsW).textContent = plural(s.adults + s.children, 'guest');
      }
      if (e.target.closest('[data-done]')) togglePop(guestsW);
    });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      s.where = form.elements.where.value;
      onSubmit(s);
    });
  }
  function searchFromQuery(q) {
    var a = parseIso(q.get('in')), b = parseIso(q.get('out'));
    if (!(a && b && b > a)) { a = null; b = null; }
    return { where: q.get('where') || '', start: a, end: b, adults: Math.max(1, Number(q.get('a')) || 2), children: Math.max(0, Number(q.get('c')) || 0) };
  }
  function searchToQuery(s, extra) {
    var o = { where: s.where, in: s.start ? iso(s.start) : '', out: s.end ? iso(s.end) : '', a: s.adults !== 2 ? s.adults : '', c: s.children || '' };
    Object.keys(extra || {}).forEach(function (k) { o[k] = extra[k]; });
    return o;
  }

  // ---------------------------------------------------------------- views: home
  function viewHome() {
    var s = { where: '', start: null, end: null, adults: 2, children: 0 };
    var depts = ['hosting'].concat(SVCS);
    var html =
      '<section class="hero"><div class="hero-bg">' + img(P.hero, 1600, '', 'loading="eager" fetchpriority="high"') + '</div><div class="wrap">' +
      '<span class="eyebrow-pill">' + icon('sparkles', 'sm') + t('h.hero.eyebrow') + '</span>' +
      '<h1 class="display">' + t('h.hero.titleA') + ' <em>' + t('h.hero.titleB') + '</em></h1>' +
      '<p class="lead">' + t('h.hero.para') + '</p>' +
      '<div class="intents"><button type="button" class="on" data-intent="stay">' + icon('home', 'sm') + t('h.hero.intents.stay') + '</button>' +
      '<button type="button" data-intent="clean">' + icon('heart', 'sm') + t('h.hero.intents.home') + '</button>' +
      '<button type="button" data-intent="furnish">' + icon('sparkles', 'sm') + t('h.hero.intents.furnish') + '</button>' +
      '<button type="button" data-intent="own">' + icon('key', 'sm') + t('h.hero.intents.own') + '</button></div>' +
      searchBarHTML(s) +
      '<p class="rating-line">' + t('h.hero.ratingLine') + '</p>' +
      '<div class="trust"><span>' + icon('check', 'sm') + t('h.hero.chips.account') + '</span><span>' + icon('shield', 'sm') + t('h.hero.chips.vetted') + '</span><span>' + icon('headset', 'sm') + t('h.hero.chips.support') + '</span></div>' +
      '</div></section>' +

      '<section class="section warm"><div class="wrap"><div class="section-head center"><span class="kicker center">' + t('h.one.label') + '</span><h2 class="display h2" style="max-width:760px">' + t('h.one.title') + '</h2><p class="muted" style="max-width:680px">' + t('h.one.para') + '</p></div>' +
      '<div class="depts">' + depts.map(function (d) {
        return '<a class="dept" href="' + (d === 'hosting' ? '#/homes' : '#/' + d) + '"><span class="mk" style="background:var(--' + (d === 'hosting' ? 'home' : d) + '-tint)"><img src="' + mark(d) + '" alt=""></span><b style="color:var(--' + (d === 'hosting' ? 'home' : d) + '-ink)">' + t('h.depts.' + d + '.verb') + '</b><small>' + t('h.depts.' + d + '.blurb') + '</small></a>';
      }).join('') + '</div></div></section>' +

      '<section class="section"><div class="wrap"><div class="section-head center"><span class="kicker center">' + t('h.services.label') + '</span><h2 class="display h2">' + t('h.services.title') + '</h2></div>' +
      '<div class="svc-grid">' + depts.map(function (d) {
        var key = d === 'hosting' ? 'home' : d;
        var ph = { hosting: P.bed9, clean: P.clean, chef: P.chef, maid: P.maid, furnish: P.liv4 }[d];
        var cta = d === 'hosting' ? t('h.nav.stays') : t('h.services.' + d + '.cta');
        return '<a class="svc-card" href="' + (d === 'hosting' ? '#/homes' : '#/' + d) + '"><div class="ph">' + img(ph, 400, '') + '<span class="mk"><img src="' + mark(d) + '" alt=""></span></div>' +
          '<div class="body"><span class="verb" style="color:var(--' + key + '-ink)">' + t('h.depts.' + d + '.verb') + '</span><h3 class="display" style="color:var(--' + key + '-ink)">' + t('h.depts.' + d + '.name') + '</h3><p>' + t('h.services.' + d + '.tagline') + '</p>' +
          '<span class="link">' + cta + icon('arrow', 'sm flip') + '</span></div></a>';
      }).join('') + '</div></div></section>' +

      '<section class="section warm"><div class="wrap"><div class="section-head"><span class="kicker">' + t('h.featured.label') + '</span><div class="row"><h2 class="display h2">' + t('h.featured.title') + '</h2><a class="btn btn-outline" href="#/homes">' + t('h.featured.viewAll') + icon('arrow', 'sm flip') + '</a></div></div>' +
      '<div class="grid-homes">' + D.properties.filter(function (p) { return p.featured; }).map(function (p) { return homeCard(p); }).join('') + '</div></div></section>' +

      '<section class="section"><div class="wrap"><div class="section-head"><span class="kicker">' + t('h.destinations.label') + '</span><h2 class="display h2">' + t('h.destinations.title') + '</h2></div>' +
      '<div class="dest-grid">' + ['north-coast', 'ain-sokhna', 'cairo', 'hurghada'].map(function (c) {
        var n = D.properties.filter(function (p) { return cityOf(p) === c; }).length;
        return '<a class="dest" href="#/homes' + qs({ where: c }) + '">' + img(D.cities[c].photo, 480, L(D.cities[c])) + '<span class="badge white cnt">' + plural(n, 'home') + '</span><span class="cap"><b class="display">' + L(D.cities[c]) + '</b><small>' + L(D.cities[c].sub) + '</small></span></a>';
      }).join('') + '</div></div></section>' +

      '<section class="section warm"><div class="wrap"><div class="section-head center"><span class="kicker center">' + t('h.why.label') + '</span><h2 class="display h2" style="max-width:720px">' + t('h.why.title') + '</h2></div>' +
      '<div class="feature-grid">' + [['video', 'video'], ['team', 'shield'], ['managed', 'key'], ['support', 'headset']].map(function (f) {
        return '<div class="feature"><span class="ic">' + icon(f[1]) + '</span><b>' + t('h.why.' + f[0] + '.title') + '</b><p>' + t('h.why.' + f[0] + '.body') + '</p></div>';
      }).join('') + '</div></div></section>' +

      '<section class="section"><div class="wrap"><div class="section-head center"><span class="kicker center">' + t('h.how.label') + '</span><h2 class="display h2">' + t('h.how.title') + '</h2></div>' +
      '<div class="steps-3">' + ['find', 'book', 'arrive'].map(function (k) { return '<div class="st"><b>' + t('h.how.' + k + '.title') + '</b><p>' + t('h.how.' + k + '.body') + '</p></div>'; }).join('') + '</div></div></section>' +

      '<section class="section tight" id="owners"><div class="wrap"><div class="owner"><img class="wm" src="' + mark('white') + '" alt=""><div><span class="kicker">' + t('h.owner.eyebrow') + '</span><h2 class="display">' + t('h.owner.title') + '</h2><p>' + t('h.owner.para') + '</p>' +
      '<a class="btn btn-light" style="margin-top:20px" href="' + LIVE + '/become-partner" target="_blank" rel="noopener">' + t('partner.cta') + icon('ext', 'sm') + '</a></div>' +
      '<ul><li>' + icon('sparkles') + t('h.owner.bullets.furnish') + '</li><li>' + icon('key') + t('h.owner.bullets.host') + '</li><li>' + icon('leaf') + t('h.owner.bullets.earn') + '</li></ul></div></div></section>';

    return {
      title: t('title.home'), html: html,
      mount: function (root) {
        mountSearch(root, s, function (st) { go('#/homes' + qs(searchToQuery(st))); });
        $$('[data-intent]', root).forEach(function (b) {
          b.addEventListener('click', function () {
            var k = b.dataset.intent;
            if (k === 'stay') { var sel = $('select[name="where"]', root); sel.focus(); }
            else if (k === 'own') { $('#owners').scrollIntoView({ behavior: 'smooth' }); }
            else go('#/' + k);
          });
        });
      }
    };
  }

  // ---------------------------------------------------------------- views: browse
  var TYPES = ['apartment', 'villa', 'chalet', 'studio', 'townhouse', 'penthouse'];
  function filterHomes(s, f) {
    var guests = s.adults + s.children;
    var list = D.properties.filter(function (p) {
      if (s.where) {
        if (D.areas[s.where] && p.area !== s.where) return false;
        if (!D.areas[s.where] && cityOf(p) !== s.where) return false;
      }
      if (p.guests < guests) return false;
      if (f.type && p.type !== f.type) return false;
      if (f.beds && p.bedrooms < f.beds) return false;
      if (f.max && p.price > f.max) return false;
      if (s.start && s.end && !rangeFree(p, s.start, s.end)) return false;
      return true;
    });
    var sorts = {
      price_low: function (a, b) { return a.price - b.price; },
      price_high: function (a, b) { return b.price - a.price; },
      rating: function (a, b) { return b.rating - a.rating; }
    };
    if (sorts[f.sort]) list.sort(sorts[f.sort]);
    return list;
  }
  function viewBrowse(r) {
    var q = r.q, s = searchFromQuery(q);
    var f = { type: q.get('type') || '', beds: Number(q.get('beds')) || 0, max: Number(q.get('max')) || 0, sort: q.get('sort') || 'recommended', view: q.get('view') || 'list', sel: q.get('sel') || '' };
    var list = filterHomes(s, f);
    function link(over) {
      var o = searchToQuery(s, { type: f.type, beds: f.beds || '', max: f.max || '', sort: f.sort !== 'recommended' ? f.sort : '', view: f.view !== 'list' ? f.view : '' });
      Object.keys(over).forEach(function (k) { o[k] = over[k]; });
      return '#/homes' + qs(o);
    }
    var carry = searchToQuery(s);
    var place = s.where ? whereLabel(s.where) : '';
    var priceOpts = [0, 3000, 6000, 10000].map(function (v) { return '<option value="' + v + '"' + (f.max === v ? ' selected' : '') + '>' + (v ? t('s.quick.underPrice', { price: money(v) }) : t('s.quick.anyPrice')) + '</option>'; }).join('');
    var bedOpts = [0, 1, 2, 3, 4].map(function (v) { return '<option value="' + v + '"' + (f.beds === v ? ' selected' : '') + '>' + (v ? (LANG === 'ar' ? plural(v, 'bedroom') + '+' : v + '+ ' + t('pp.hl.bedrooms').toLowerCase()) : t('s.quick.anyBeds')) + '</option>'; }).join('');
    var sortOpts = ['recommended', 'price_low', 'price_high', 'rating'].map(function (v) { return '<option value="' + v + '"' + (f.sort === v ? ' selected' : '') + '>' + t('s.controls.sorts.' + v) + '</option>'; }).join('');
    var grid = list.length ? '<div class="grid-homes">' + list.map(function (p) { return homeCard(p, { q: carry, hl: f.sel === p.slug }); }).join('') + '</div>' :
      '<div class="empty"><span class="ic">' + icon('search') + '</span><b>' + t('p.noResultsFiltered') + '</b><p class="muted">' + t('p.noResultsFilteredText') + '</p><a class="btn btn-outline" href="#/homes">' + t('p.clearFilters') + '</a></div>';
    var selP = f.sel && bySlug(f.sel);
    var mapBox = '<div class="map-box" id="map">' + egyptMap(list, { selected: f.sel }) + '<span class="map-note">' + t('map.note') + '</span>' +
      (selP ? '<a class="map-pop" href="#/homes/' + selP.slug + qs(carry) + '">' + img(selP.photos[0][1], 200, '') + '<span><b>' + esc(L(selP.title)) + '</b><span class="muted" style="font-size:14px">' + esc(areaName(selP)) + '</span><br><span class="num"><b style="display:inline">' + money(selP.price) + '</b> / ' + t('perNightShort') + '</span></span></a>' : '') + '</div>';

    var html = '<div class="browse-top"><div class="wrap">' + searchBarHTML(s, true) +
      '<div class="row2"><div class="seg" role="group"><button type="button" data-view="list" class="' + (f.view === 'list' ? 'on' : '') + '">' + icon('list', 'sm') + t('s.controls.list') + '</button><button type="button" data-view="map" class="' + (f.view === 'map' ? 'on' : '') + '">' + icon('map', 'sm') + t('s.controls.map') + '</button></div>' +
      '<label class="select-chip"><span class="sr-only">' + t('s.controls.sortBy') + '</span><select data-f="sort">' + sortOpts + '</select>' + icon('chevD') + '</label>' +
      '<label class="select-chip"><span class="sr-only">' + t('s.filters.priceRange') + '</span><select data-f="max">' + priceOpts + '</select>' + icon('chevD') + '</label>' +
      '<label class="select-chip"><span class="sr-only">' + t('s.filters.bedrooms') + '</span><select data-f="beds">' + bedOpts + '</select>' + icon('chevD') + '</label>' +
      TYPES.map(function (ty) { return '<a class="chip' + (f.type === ty ? ' on' : '') + '" href="' + link({ type: f.type === ty ? '' : ty }) + '" aria-pressed="' + (f.type === ty) + '">' + t('p.types.' + ty) + '</a>'; }).join('') +
      '</div></div></div>' +
      '<div class="wrap"><div class="browse-head"><div><h1 class="display">' + (place ? esc(t('s.context.titleIn', { place: place })) : t('s.context.title')) + '</h1>' +
      '<div class="sub"><b class="num">' + plural(list.length, 'home') + '</b><span>·</span><span>' + icon('shield', 'sm') + ' ' + t('s.context.bookDirect') + '</span>' +
      (s.start && s.end ? '<span>·</span><span class="num">' + fmtRange(s.start, s.end) + '</span>' : '') + '</div></div>' +
      '<span class="badge brand">' + icon('info', 'sm') + t('samplePrices') + '</span></div>' +
      (f.view === 'map' ? '<div class="split">' + grid + mapBox + '</div>' : grid) +
      '<div style="height:72px"></div></div>';

    return {
      title: place ? t('s.context.titleIn', { place: place }) : t('title.homes'), html: html, keepScroll: true,
      mount: function (root) {
        mountSearch(root, s, function (st) { s = st; go(link({ where: st.where, in: st.start ? iso(st.start) : '', out: st.end ? iso(st.end) : '', a: st.adults !== 2 ? st.adults : '', c: st.children || '' })); });
        $$('[data-view]', root).forEach(function (b) { b.addEventListener('click', function () { go(link({ view: b.dataset.view === 'map' ? 'map' : '', sel: '' })); }); });
        $$('[data-f]', root).forEach(function (sel) {
          sel.addEventListener('change', function () { var o = {}; o[sel.dataset.f] = sel.value === '0' || sel.value === 'recommended' ? '' : sel.value; go(link(o)); });
        });
        var map = $('#map', root);
        if (map) {
          map.addEventListener('click', function (e) {
            var pin = e.target.closest('[data-pin]');
            if (pin) go(link({ view: 'map', sel: pin.dataset.pin === f.sel ? '' : pin.dataset.pin }));
          });
          map.addEventListener('keydown', function (e) {
            var pin = e.target.closest('[data-pin]');
            if (pin && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); go(link({ view: 'map', sel: pin.dataset.pin })); }
          });
          $$('[data-card]', root).forEach(function (c) {
            c.addEventListener('mouseenter', function () { var p = $('[data-pin="' + c.dataset.card + '"]', map); if (p) p.classList.add('on'); });
            c.addEventListener('mouseleave', function () { var p = $('[data-pin="' + c.dataset.card + '"]', map); if (p && c.dataset.card !== f.sel) p.classList.remove('on'); });
          });
        }
      }
    };
  }

  // ---------------------------------------------------------------- views: property
  function stayPrice(p, a, b) {
    var n = nightsBetween(a, b), base = n * p.price, fee = Math.round(base * D.services.feeRate);
    return { nights: n, base: base, cleaning: p.cleaningFee, fee: fee, total: base + p.cleaningFee + fee };
  }
  function breakdownHTML(p, a, b) {
    if (!(a && b)) return '';
    var pr = stayPrice(p, a, b);
    return '<div class="breakdown num">' +
      '<div class="ln"><span>' + money(p.price) + ' × ' + plural(pr.nights, 'night') + '</span><span>' + money(pr.base) + '</span></div>' +
      '<div class="ln"><span>' + t('b.cleaningFee') + '</span><span>' + money(pr.cleaning) + '</span></div>' +
      '<div class="ln"><span>' + t('b.serviceFee') + ' (' + Math.round(D.services.feeRate * 100) + '%)</span><span>' + money(pr.fee) + '</span></div>' +
      '<div class="ln total"><span>' + t('b.total') + '</span><span>' + money(pr.total) + '</span></div></div>';
  }
  var AV = ['#a84a19', '#2F6A63', '#6E2D2D', '#9C4E58', '#8F4527', '#2b3a4b'];

  function viewProperty(r) {
    var p = bySlug(r.parts[1]);
    if (!p) return viewNotFound();
    var s = searchFromQuery(r.q);
    if (!(s.start && s.end) || !rangeFree(p, s.start, s.end)) { var sg = suggestDates(p); s.start = sg.start; s.end = sg.end; }
    s.adults = Math.min(s.adults, p.guests); s.children = Math.min(s.children, Math.max(0, p.guests - s.adults));
    var gal = p.photos;
    var blocked = blockedFor(p);
    var fav = isFav(p.slug);
    var subtype = { apartment: 'subtypeApartment', villa: 'subtypeVilla', studio: 'subtypeStudio', penthouse: 'subtypePenthouse', townhouse: 'subtypeHouse', chalet: 'subtypeDefault' }[p.type];
    var reviews = p.reviewIdx.map(function (ri, i) {
      var who = D.reviewers[(ri + i * 2 + p.slug.length) % D.reviewers.length];
      var when = addDays(today(), -(18 + ri * 23 + i * 9));
      return '<div class="review"><div class="who"><span class="avatar" style="background:' + AV[(ri + i) % AV.length] + '">' + esc(L(who).charAt(0)) + '</span><span><b>' + esc(L(who)) + '</b><small>' + fmtDate(when, { month: 'long', year: 'numeric' }) + ' · ' + t('pp.reviews.verified') + '</small></span></div>' +
        '<span class="stars">' + [1, 2, 3, 4, 5].map(function () { return icon('star', 'fill'); }).join('') + '</span><p>' + esc(L(D.reviewTexts[ri])) + '</p></div>';
    }).join('');

    var bookCard = '<div class="panel book-card" id="book-card"><div class="price-line num"><b>' + money(p.price) + '</b><span class="muted">/ ' + t('perNightShort') + '</span>' + (p.instant ? '<span class="badge ok" style="margin-inline-start:auto">' + icon('sparkles', 'sm') + t('pp.booking.instantBook') + '</span>' : '') + '</div>' +
      '<div data-pop="dates" style="position:relative"><div class="date-fields joined"><button type="button" data-open><small>' + t('pp.booking.checkIn') + '</small><span class="num" data-in>' + fmtDate(s.start, { day: 'numeric', month: 'short', year: 'numeric' }) + '</span></button>' +
      '<button type="button" data-open><small>' + t('pp.booking.checkOut') + '</small><span class="num" data-out>' + fmtDate(s.end, { day: 'numeric', month: 'short', year: 'numeric' }) + '</span></button></div>' +
      '<div class="popover wide" hidden style="inset-inline-end:0;top:calc(100% + 8px)"><div data-calbox></div></div></div>' +
      '<div data-pop="g" style="position:relative"><button type="button" class="guest-field" data-open><span><small>' + t('pp.booking.guests') + '</small><span data-gl>' + plural(s.adults + s.children, 'guest') + '</span></span>' + icon('chevD', 'sm') + '</button>' +
      '<div class="popover" hidden style="inset-inline-end:0;top:calc(100% + 8px);min-width:300px" data-gbox></div></div>' +
      '<div data-bd>' + breakdownHTML(p, s.start, s.end) + '</div>' +
      '<a class="btn btn-primary lg block" style="margin-top:18px" data-reserve href="#">' + t('pp.booking.reserve') + '</a>' +
      '<p class="faint" style="text-align:center;font-size:14px;margin-top:10px">' + t('pp.booking.noCharge') + '</p>' +
      '<div class="trust-row"><span>' + icon('shield', 'sm') + t('pp.booking.trustSecure') + '</span><span>' + icon('check', 'sm') + t('pp.booking.trustVerified') + '</span><span>' + icon('headset', 'sm') + t('pp.booking.trustSupport') + '</span></div></div>';

    var html = '<div class="wrap">' +
      '<nav class="crumbs" aria-label="breadcrumb"><a href="#/homes">' + t('prop.all') + '</a><span>' + icon('chevR', 'sm flip') + '</span><a href="#/homes' + qs({ where: cityOf(p) }) + '">' + L(D.cities[cityOf(p)]) + '</a><span>' + icon('chevR', 'sm flip') + '</span><span>' + esc(L(p.title)) + '</span></nav>' +
      '<div class="prop-title"><div><h1 class="display">' + esc(L(p.title)) + '</h1><div class="sub"><span class="rt num">' + icon('star', 'fill sm') + rating(p.rating) + '</span><button type="button" data-goto="reviews" style="text-decoration:underline">' + plural(p.reviews, 'review') + '</button><span>·</span><span>' + icon('pin', 'sm') + ' ' + esc(areaName(p)) + '</span><span class="badge ok">' + icon('shield', 'sm') + t('pp.verified') + '</span></div></div>' +
      '<div class="acts"><button class="btn btn-ghost sm" data-share>' + icon('share', 'sm') + '<span>' + t('pp.gallery.share') + '</span></button><button class="btn btn-ghost sm" data-fav="' + p.slug + '" aria-pressed="' + fav + '">' + icon('heart', 'sm') + '<span>' + t(fav ? 'p.card.removeFromFavorites' : 'p.card.saveToFavorites') + '</span></button></div></div>' +
      '<div class="gallery' + (gal.length < 5 ? ' n3' : '') + '">' + gal.slice(0, 5).map(function (g, i) { return '<button type="button" data-photo="' + i + '" aria-label="' + esc(t('pp.cat.' + g[0])) + '">' + img(g[1], i === 0 ? 960 : 480, L(p.title) + ' · ' + t('pp.cat.' + g[0]), i === 0 ? 'loading="eager"' : 'loading="lazy"') + '</button>'; }).join('') +
      '<button type="button" class="btn btn-light sm all" data-photo="0">' + icon('grid', 'sm') + t('pp.gallery.showAll') + '</button></div>' +
      '<div class="prop-layout"><div class="prop-main">' +
      '<section><div class="highlights">' +
      '<div class="hl">' + icon('home') + '<b>' + t('p.types.' + p.type) + '</b><small>' + t('pp.hl.' + subtype) + '</small></div>' +
      '<div class="hl">' + icon('bed') + '<b>' + plural(p.bedrooms, 'bedroom') + '</b><small>' + plural(p.beds, 'bed') + '</small></div>' +
      '<div class="hl">' + icon('bath') + '<b>' + plural(p.bathrooms, 'bathroom') + '</b><small>' + t('pp.hl.subtypeBath') + '</small></div>' +
      '<div class="hl">' + icon('users') + '<b>' + plural(p.guests, 'guest') + '</b><small>' + t('prop.sqm', { n: num(p.sqm) }) + '</small></div></div></section>' +
      '<section><h2>' + t('pp.about') + '</h2><p class="muted" style="font-size:17px">' + esc(L(p.summary)) + '</p>' +
      '<div class="vibes">' + p.vibes.map(function (v) { return '<span class="chip">' + t('p.vibes.' + v) + '</span>'; }).join('') + '</div>' +
      '<button type="button" class="btn btn-outline sm" style="margin-top:16px" data-demo>' + icon('video', 'sm') + t('pp.videoTour') + '</button></section>' +
      '<section><h2>' + t('pp.amenities') + '</h2><div class="amen-grid">' + p.amenities.map(function (a) { return '<div class="amen">' + icon(AMEN_ICON[a] || 'check') + t('p.amen.' + a) + '</div>'; }).join('') + '</div></section>' +
      '<section><h2>' + t('pp.avail.title') + '</h2><div data-viewcal></div><div class="cal-legend"><span><i style="background:#1C1917"></i>' + t('pp.avail.legend.selected') + '</span><span><i style="background:var(--primary-100)"></i>' + t('pp.avail.legend.inRange') + '</span><span><i style="background:var(--stone-200)"></i>' + t('pp.avail.legend.unavailable') + '</span></div>' +
      '<p class="faint" style="font-size:14px;margin-top:8px">' + t('pp.booking.stayRequirements', { min: p.minNights, max: p.maxNights }) + '</p></section>' +
      '<section><div class="managed"><span class="mk"><img src="' + mark('home') + '" alt=""></span><div><h2 style="margin:0">' + t('pp.managedBy.title') + '</h2><p class="muted">' + t('pp.managedBy.subtitle') + '</p></div></div>' +
      '<div class="managed-grid"><div><b>' + icon('shield', 'sm') + t('pp.managedBy.verified') + '</b>' + t('pp.managedBy.verifiedDesc') + '</div><div><b>' + icon('headset', 'sm') + t('pp.managedBy.support247') + '</b>' + t('pp.managedBy.support247Desc') + '</div><div><b>' + icon('sparkles', 'sm') + t('pp.managedBy.qualityStandards') + '</b>' + t('pp.managedBy.qualityStandardsDesc') + '</div></div>' +
      '<p class="promise"><b>' + t('pp.managedBy.promiseTitle') + '</b> ' + t('pp.managedBy.promiseText') + '</p></section>' +
      '<section id="reviews"><h2>' + t('pp.reviews.title') + '</h2><div class="rev-summary"><span class="big num">' + rating(p.rating) + '</span><span><span class="stars">' + [1, 2, 3, 4, 5].map(function () { return icon('star', 'fill'); }).join('') + '</span><br><span class="muted">' + plural(p.reviews, 'review') + '</span></span></div><div class="rev-grid">' + reviews + '</div></section>' +
      '<section><h2>' + t('pp.location') + '</h2><p class="muted" style="margin-bottom:12px">' + icon('pin', 'sm') + ' ' + esc(areaName(p)) + ' · ' + t('map.area') + '</p><div class="map-box static-map">' + egyptMap([p], { single: true }) + '<span class="map-note">' + t('map.note') + '</span></div></section>' +
      '<section><div class="rules"><div><h2>' + t('pp.houseRules') + '</h2><ul><li>' + t('prop.times') + '</li><li>' + t('prop.rule1') + '</li><li>' + t('prop.rule2') + '</li><li>' + t('prop.rule3') + '</li><li>' + t(p.pets ? 'prop.pets' : 'prop.noPets') + '</li></ul></div>' +
      '<div><h2>' + t('pp.cancellation') + '</h2><ul><li>' + t('prop.cancel1') + '</li><li>' + t('prop.cancel2') + '</li><li class="faint">' + t('prop.cancel3') + '</li></ul></div></div></section>' +
      '<section class="faq"><h2>' + t('pp.faq.title') + '</h2>' + [1, 2, 3].map(function (i) { return '<details><summary>' + t('pp.faq.q' + i) + icon('chevD', 'sm') + '</summary><p>' + t('pp.faq.a' + i) + '</p></details>'; }).join('') + '</section>' +
      '</div><aside class="prop-aside">' + bookCard + '</aside></div><div style="height:56px"></div></div>' +
      '<div class="mobile-bar"><div><b class="num">' + money(p.price) + '</b> <span class="muted">/ ' + t('perNightShort') + '</span><br><span class="faint num" style="font-size:13px" data-mb>' + fmtRange(s.start, s.end) + '</span></div><a class="btn btn-primary" data-reserve href="#">' + t('pp.booking.reserve') + '</a></div>' +
      '<div class="lightbox" id="lightbox" role="dialog" aria-modal="true" aria-label="' + esc(L(p.title)) + '"><div class="top"><span class="num" data-lbc></span><button class="icon-btn" data-lbx aria-label="' + esc(t('pp.gallery.close')) + '">' + icon('x') + '</button></div>' +
      '<div class="stage"><button class="nav-b" data-lbd="-1" aria-label="' + esc(t('pp.gallery.previous')) + '">' + icon('chevL', 'flip') + '</button><img alt="" data-lbi referrerpolicy="no-referrer"><button class="nav-b" data-lbd="1" aria-label="' + esc(t('pp.gallery.next')) + '">' + icon('chevR', 'flip') + '</button></div></div>';

    return {
      title: L(p.title), html: html, bodyClass: 'has-mobile-bar',
      mount: function (root) {
        var st = { view: new Date(s.start.getFullYear(), s.start.getMonth(), 1), start: s.start, end: s.end, blocked: blocked, minNights: p.minNights, months: window.innerWidth < 860 ? 1 : 2 };
        function bookHref() { return '#/book/' + p.slug + qs({ in: iso(s.start), out: iso(s.end), a: s.adults, c: s.children || '' }); }
        function refresh() {
          $('[data-in]', root).textContent = s.start ? fmtDate(s.start, { day: 'numeric', month: 'short', year: 'numeric' }) : t('pp.booking.addDate');
          $('[data-out]', root).textContent = s.end ? fmtDate(s.end, { day: 'numeric', month: 'short', year: 'numeric' }) : t('pp.booking.addDate');
          $('[data-bd]', root).innerHTML = breakdownHTML(p, s.start, s.end);
          $('[data-mb]', root).textContent = s.start && s.end ? fmtRange(s.start, s.end) : t('pp.booking.selectDates');
          $$('[data-reserve]', root).forEach(function (a) { a.setAttribute('href', s.start && s.end ? bookHref() : '#'); a.classList.toggle('is-off', !(s.start && s.end)); });
        }
        var bookCal = $('[data-pop="dates"] [data-calbox]', root);
        var paintBook, paintView;
        var stB = { view: st.view, start: s.start, end: s.end, blocked: blocked, minNights: p.minNights, months: st.months,
          footer: function () { return '<div style="display:flex;justify-content:space-between;margin-top:12px"><button type="button" class="btn btn-ghost sm" data-clear>' + t('pp.booking.clearDates') + '</button><button type="button" class="btn btn-dark sm" data-done>' + t('pp.booking.done') + '</button></div>'; } };
        paintBook = mountCal(bookCal, stB, function (x) { s.start = x.start; s.end = x.end; st.start = x.start; st.end = x.end; refresh(); if (paintView) paintView(); });
        bookCal.addEventListener('click', function (e) {
          if (e.target.closest('[data-clear]')) { e.stopPropagation(); s.start = s.end = stB.start = stB.end = st.start = st.end = null; paintBook(); paintView(); refresh(); }
          if (e.target.closest('[data-done]')) { e.stopPropagation(); togglePop($('[data-pop="dates"]', root)); }
        });
        paintView = mountCal($('[data-viewcal]', root), st, function (x) { s.start = x.start; s.end = x.end; stB.start = x.start; stB.end = x.end; refresh(); paintBook(); });
        $$('[data-pop="dates"] [data-open]', root).forEach(function (b) { b.addEventListener('click', function (e) { e.stopPropagation(); togglePop($('[data-pop="dates"]', root)); }); });
        var gWrap = $('[data-pop="g"]', root), gBox = $('[data-gbox]', root);
        function paintG() {
          var total = s.adults + s.children;
          gBox.innerHTML = counterRow('adults', t('pp.booking.adults'), t('pp.booking.adultsDescription'), s.adults, 1, p.guests - s.children) +
            counterRow('children', t('pp.booking.children'), t('pp.booking.childrenDescription'), s.children, 0, p.guests - s.adults) +
            '<p class="faint" style="font-size:13px;margin-top:6px">' + t('pp.booking.maxGuests', { max: p.guests }) + (total >= p.guests ? '' : '') + '</p>' +
            '<div style="display:flex;justify-content:flex-end;margin-top:8px"><button type="button" class="btn btn-dark sm" data-done>' + t('pp.booking.done') + '</button></div>';
          $('[data-gl]', root).textContent = plural(total, 'guest');
        }
        paintG();
        $('[data-open]', gWrap).addEventListener('click', function (e) { e.stopPropagation(); togglePop(gWrap); });
        gBox.addEventListener('click', function (e) {
          e.stopPropagation();
          var b = e.target.closest('[data-step]');
          if (b && !b.disabled) { s[b.dataset.step] += Number(b.dataset.d); paintG(); refresh(); }
          if (e.target.closest('[data-done]')) togglePop(gWrap);
        });
        $$('[data-reserve]', root).forEach(function (a) {
          a.addEventListener('click', function (e) { if (!(s.start && s.end)) { e.preventDefault(); toast(t('book.pick')); } });
        });
        refresh();
        $('[data-share]', root).addEventListener('click', function () {
          var url = location.href;
          if (navigator.clipboard) navigator.clipboard.writeText(url).then(function () { toast(t('toast.copied')); }, function () { toast(url); });
          else toast(url);
        });
        $('[data-demo]', root).addEventListener('click', function () { toast(t('toast.demo')); });
        $('[data-goto]', root).addEventListener('click', function () { $('#reviews').scrollIntoView({ behavior: 'smooth' }); });
        // lightbox
        var lb = $('#lightbox'), li = 0;
        function show(i) {
          li = (i + gal.length) % gal.length;
          var im = $('[data-lbi]', lb); im.src = photo(gal[li][1], 1600); im.alt = L(p.title) + ' · ' + t('pp.cat.' + gal[li][0]);
          $('[data-lbc]', lb).textContent = (li + 1) + ' / ' + gal.length + ' · ' + t('pp.cat.' + gal[li][0]);
        }
        $$('[data-photo]', root).forEach(function (b) { b.addEventListener('click', function () { show(Number(b.dataset.photo)); lb.classList.add('open'); $('[data-lbx]', lb).focus(); }); });
        $('[data-lbx]', lb).addEventListener('click', function () { lb.classList.remove('open'); });
        $$('[data-lbd]', lb).forEach(function (b) { b.addEventListener('click', function () { show(li + Number(b.dataset.lbd)); }); });
        lb.addEventListener('keydown', function (e) {
          if (e.key === 'Escape') lb.classList.remove('open');
          if (e.key === 'ArrowRight') show(li + (LANG === 'ar' ? -1 : 1));
          if (e.key === 'ArrowLeft') show(li + (LANG === 'ar' ? 1 : -1));
        });
      }
    };
  }

  // ---------------------------------------------------------------- views: booking
  var lastBookStep = 0;
  function viewBooking(r) {
    var p = bySlug(r.parts[1]);
    if (!p) return viewNotFound();
    var q = r.q;
    var bk = store.get('booking', {});
    if (bk.slug !== p.slug) bk = { slug: p.slug };
    var a = parseIso(q.get('in')), b = parseIso(q.get('out'));
    if (!(a && b && b > a && rangeFree(p, a, b))) { var sg = suggestDates(p); a = sg.start; b = sg.end; }
    var adults = Math.max(1, Math.min(p.guests, Number(q.get('a')) || 2)), children = Math.max(0, Math.min(p.guests - adults, Number(q.get('c')) || 0));
    var step = Math.max(1, Math.min(4, Number(q.get('step')) || 1));
    var keep = step === 1 && lastBookStep === 1;
    lastBookStep = step;
    var g = bk.guest || { first: L(D.demoGuest.firstName), last: L(D.demoGuest.lastName), email: D.demoGuest.email, phone: D.demoGuest.phone, notes: '' };
    var pay = bk.pay || 'card';
    function stepHref(n, over) {
      var o = { in: iso(a), out: iso(b), a: adults, c: children || '', step: n > 1 ? n : '' };
      Object.keys(over || {}).forEach(function (k) { o[k] = over[k]; });
      return '#/book/' + p.slug + qs(o);
    }
    var pr = stayPrice(p, a, b);
    var steps = ['b.step1', 'b.step2', 'b.step3', 'b.step4'];
    var progress = '<div class="progress">' + steps.map(function (k, i) {
      var n = i + 1, cls = n < step ? 'done' : n === step ? 'on' : '';
      return (i ? '<span class="sep"></span>' : '') + '<span class="p ' + cls + '"><i>' + (n < step ? icon('check', 'sm') : n) + '</i><span>' + t(k) + '</span></span>';
    }).join('') + '</div>';

    var summary = '<aside class="panel summary"><div class="sum-prop">' + img(p.photos[0][1], 240, '') + '<div><small>' + t('p.types.' + p.type) + ' · ' + esc(areaName(p)) + '</small><b>' + esc(L(p.title)) + '</b><span class="num" style="font-size:14px">' + icon('star', 'fill sm') + ' ' + rating(p.rating) + ' <span class="faint">(' + plural(p.reviews, 'review') + ')</span></span></div></div>' +
      '<div class="sum-rows"><div class="r"><span><b>' + t('b.dates') + '</b><small class="num">' + fmtDate(a, { weekday: 'short', day: 'numeric', month: 'short' }) + ' – ' + fmtDate(b, { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' }) + '</small></span>' + (step < 4 ? '<a class="link" href="' + stepHref(1) + '">' + t('b.edit') + '</a>' : '') + '</div>' +
      '<div class="r"><span><b>' + t('b.guests') + '</b><small>' + plural(adults, 'adult') + (children ? ' · ' + plural(children, 'child') : '') + '</small></span>' + (step < 4 ? '<a class="link" href="' + stepHref(1) + '">' + t('b.edit') + '</a>' : '') + '</div></div>' +
      '<h3 style="font-size:17px;margin-top:16px">' + t('b.priceDetails') + '</h3>' + breakdownHTML(p, a, b) +
      '<p class="note ok" style="margin-top:16px">' + icon('check', 'sm') + '<span><b>' + t('b.freeCancellation') + '</b> · ' + t('prop.cancel1') + '</span></p></aside>';

    var body = '';
    if (step === 1) {
      body = '<div class="panel"><h2 class="h3" style="margin-bottom:14px">' + t('b.section1Title') + '</h2><div data-bcal></div>' +
        '<h3 style="font-size:17px;margin:22px 0 4px">' + t('b.numberOfGuests') + '</h3><div data-bguests>' +
        counterRow('adults', t('pp.booking.adults'), t('pp.booking.adultsDescription'), adults, 1, p.guests - children) +
        counterRow('children', t('pp.booking.children'), t('pp.booking.childrenDescription'), children, 0, p.guests - adults) + '</div>' +
        '<div style="display:flex;justify-content:flex-end;margin-top:18px"><a class="btn btn-primary lg" data-next href="' + stepHref(2) + '">' + t('b.continue') + icon('arrow', 'sm flip') + '</a></div></div>';
    } else if (step === 2) {
      body = '<form class="panel" data-guest novalidate><h2 class="h3">' + t('b.section2Title') + '</h2><p class="muted" style="margin:6px 0 14px">' + t('b.guestInformationDesc') + '</p>' +
        '<p class="note warm" style="margin-bottom:16px">' + icon('info', 'sm') + '<span>' + t('book.sampleGuest') + '</span></p>' +
        '<div class="form-grid"><div class="field-c"><label for="g-first">' + t('b.firstName') + '</label><input id="g-first" name="first" autocomplete="off" value="' + esc(g.first) + '" required></div>' +
        '<div class="field-c"><label for="g-last">' + t('b.lastName') + '</label><input id="g-last" name="last" autocomplete="off" value="' + esc(g.last) + '" required></div>' +
        '<div class="field-c"><label for="g-email">' + t('b.email') + '</label><input id="g-email" name="email" type="email" dir="ltr" autocomplete="off" value="' + esc(g.email) + '" required></div>' +
        '<div class="field-c"><label for="g-phone">' + t('b.phone') + '</label><input id="g-phone" name="phone" type="tel" dir="ltr" autocomplete="off" value="' + esc(g.phone) + '" required></div>' +
        '<div class="field-c full"><label for="g-notes">' + t('b.specialRequests') + ' <span class="faint">(' + t('b.optional') + ')</span></label><textarea id="g-notes" name="notes" placeholder="' + esc(t('b.specialRequestsPlaceholder')) + '">' + esc(g.notes || '') + '</textarea></div></div>' +
        '<p class="faint" style="font-size:13px;margin-top:12px">' + icon('shield', 'sm') + ' ' + t('b.privacyNote') + '</p>' +
        '<div style="display:flex;justify-content:space-between;align-items:center;margin-top:18px;gap:12px;flex-wrap:wrap"><span class="badge ok" data-fieldstate>' + icon('check', 'sm') + t('b.allFieldsValid') + '</span>' +
        '<span style="display:flex;gap:8px"><a class="btn btn-ghost" href="' + stepHref(1) + '">' + t('b.back') + '</a><button class="btn btn-primary lg" type="submit">' + t('b.continue') + icon('arrow', 'sm flip') + '</button></span></div></form>';
    } else if (step === 3) {
      var opts = [['card', 'card', t('pay.card'), t('pay.cardS')], ['instapay', 'transfer', t('c.pay.instapay.name'), t('c.pay.instapay.sub')], ['wallet', 'phone', t('c.pay.paymob.name'), t('c.pay.paymob.sub')]];
      body = '<div class="panel"><h2 class="h3" style="margin-bottom:14px">' + t('b.section3Title') + '</h2>' +
        '<p class="note" style="margin-bottom:16px">' + icon('info', 'sm') + '<span>' + t('book.payDemo') + '</span></p>' +
        '<div class="pay-opts" role="radiogroup">' + opts.map(function (o) { return '<button type="button" role="radio" aria-checked="' + (pay === o[0]) + '" class="pay-opt' + (pay === o[0] ? ' on' : '') + '" data-pay="' + o[0] + '"><span class="ic">' + icon(o[1]) + '</span><span><b>' + o[2] + '</b><small>' + o[3] + '</small></span><span class="radio"></span></button>'; }).join('') + '</div>' +
        '<h2 class="h3" style="margin:26px 0 12px">' + t('b.section4Title') + '</h2><div class="stack">' +
        '<label class="check"><input type="checkbox" data-agree> <span>' + t('b.acceptCancellationPolicy') + '</span></label>' +
        '<label class="check"><input type="checkbox" data-agree> <span>' + t('b.acceptHouseRules') + '</span></label></div>' +
        '<div style="display:flex;justify-content:space-between;align-items:center;margin-top:20px;gap:12px;flex-wrap:wrap"><a class="btn btn-ghost" href="' + stepHref(2) + '">' + t('b.back') + '</a>' +
        '<button class="btn btn-primary lg" data-confirm disabled>' + icon('shield', 'sm') + t('b.confirmAndPay') + ' · <span class="num">' + money(pr.total) + '</span></button></div>' +
        '<p class="faint" style="font-size:13px;margin-top:10px;text-align:end">' + t('book.ticks') + '</p></div>';
    } else {
      var number = bk.ref || (bk.ref = ref('HNH'));
      store.set('booking', bk);
      body = '<div class="panel"><div class="done-hero"><span class="ok-ic">' + icon('check') + '</span><h2 class="display h2">' + t('b.bookingConfirmed') + '</h2><p class="muted">' + t('b.confirmationMessage') + ' ' + t('book.demoSent') + '</p></div>' +
        '<div class="kv" style="margin-top:18px"><div><small>' + t('b.bookingNumber') + '</small><b class="num" dir="ltr">' + number + '</b></div><div><small>' + t('b.checkIn') + '</small><b class="num">' + fmtDate(a, { weekday: 'short', day: 'numeric', month: 'short' }) + '</b></div><div><small>' + t('b.checkOut') + '</small><b class="num">' + fmtDate(b, { weekday: 'short', day: 'numeric', month: 'short' }) + '</b></div>' +
        '<div><small>' + t('b.guests') + '</small><b>' + plural(adults + children, 'guest') + '</b></div><div><small>' + t('b.totalPaid') + '</small><b class="num">' + money(pr.total) + '</b></div><div><small>' + t('b.paymentMethod') + '</small><b>' + ({ card: t('pay.card'), instapay: t('c.pay.instapay.name'), wallet: t('c.pay.paymob.name') })[pay] + '</b></div></div>' +
        '<h3 style="font-size:18px;margin:26px 0 12px">' + t('b.whatsNext') + '</h3><div class="next-list">' +
        [['mail', 1], ['key', 2], ['headset', 3]].map(function (x) { return '<div class="it"><span class="ic">' + icon(x[0]) + '</span><span><b>' + t('b.whatsNext' + x[1] + 'Title') + '</b><br><span class="muted">' + t('b.whatsNext' + x[1] + 'Desc') + '</span></span></div>'; }).join('') + '</div>' +
        '<div style="margin-top:28px;padding-top:24px;border-top:1px solid var(--border)"><h3 style="font-size:18px">' + t('book.addTitle') + '</h3><p class="muted" style="margin:4px 0 14px">' + t('book.addSub') + '</p><div class="addon-grid">' +
        [['clean', '#/clean' + qs({ size: p.sqm })], ['chef', '#/chef' + qs({ guests: adults + children })], ['maid', '#/maid']].map(function (x) {
          return '<div class="addon"><span class="mk" style="background:var(--' + x[0] + '-tint)"><img src="' + mark(x[0]) + '" alt=""></span><b>' + t('book.add.' + x[0]) + '</b><p>' + t('book.add.' + x[0] + 'D') + '</p><a class="btn btn-outline sm" href="' + x[1] + '">' + t('h.depts.' + x[0] + '.name') + icon('arrow', 'sm flip') + '</a></div>';
        }).join('') + '</div></div>' +
        '<div style="display:flex;gap:10px;justify-content:center;margin-top:24px;flex-wrap:wrap"><a class="btn btn-outline" href="#/homes">' + t('book.another') + '</a><a class="btn btn-dark" href="#/">' + t('b.backToHome') + '</a></div></div>';
    }

    var html = '<div class="wrap"><div class="checkout-head"><a class="link" href="#/homes/' + p.slug + qs({ in: iso(a), out: iso(b), a: adults, c: children || '' }) + '">' + icon('chevL', 'sm flip') + t('b.backToProperty') + '</a>' +
      '<div style="display:flex;justify-content:space-between;gap:16px;flex-wrap:wrap;align-items:center"><h1 class="display" style="font-size:clamp(26px,3vw,34px)">' + t('b.secureCheckout') + '</h1>' + progress + '</div></div>' +
      '<div class="checkout"><div>' + body + '</div>' + summary + '</div></div>';

    return {
      title: t('b.secureCheckout') + ' · ' + L(p.title), html: html, keepScroll: keep,
      mount: function (root) {
        if (step === 1) {
          var st = { view: new Date(a.getFullYear(), a.getMonth(), 1), start: a, end: b, blocked: blockedFor(p), minNights: p.minNights, months: window.innerWidth < 860 ? 1 : 2 };
          mountCal($('[data-bcal]', root), st, function (x) {
            if (x.start && x.end) { a = x.start; b = x.end; go(stepHref(1)); }
            else $('[data-next]', root).classList.add('is-off');
          });
          $('[data-next]', root).addEventListener('click', function (e) { if (!(st.start && st.end)) { e.preventDefault(); toast(t('book.pick')); } });
          $('[data-bguests]', root).addEventListener('click', function (e) {
            var bt = e.target.closest('[data-step]');
            if (!bt || bt.disabled) return;
            if (bt.dataset.step === 'adults') adults += Number(bt.dataset.d); else children += Number(bt.dataset.d);
            go(stepHref(1));
          });
        }
        if (step === 2) {
          var form = $('[data-guest]', root);
          function check() {
            var missing = ['first', 'last', 'email', 'phone'].filter(function (k) { return !form.elements[k].value.trim() || (k === 'email' && !/^\S+@\S+\.\S+$/.test(form.elements[k].value)); });
            var badge = $('[data-fieldstate]', root);
            badge.className = 'badge ' + (missing.length ? 'brand' : 'ok');
            badge.innerHTML = missing.length ? (LANG === 'ar' ? 'حقول متبقية: ' + missing.length : missing.length + (missing.length === 1 ? ' field remaining' : ' fields remaining')) : icon('check', 'sm') + t('b.allFieldsValid');
            return missing;
          }
          form.addEventListener('input', check);
          form.addEventListener('submit', function (e) {
            e.preventDefault();
            var m = check();
            if (m.length) { form.elements[m[0]].focus(); return; }
            bk.guest = { first: form.elements.first.value, last: form.elements.last.value, email: form.elements.email.value, phone: form.elements.phone.value, notes: form.elements.notes.value };
            store.set('booking', bk);
            go(stepHref(3));
          });
        }
        if (step === 3) {
          $$('[data-pay]', root).forEach(function (o) {
            o.addEventListener('click', function () {
              pay = bk.pay = o.dataset.pay; store.set('booking', bk);
              $$('[data-pay]', root).forEach(function (x) { x.classList.toggle('on', x === o); x.setAttribute('aria-checked', String(x === o)); });
            });
          });
          var boxes = $$('[data-agree]', root), btn = $('[data-confirm]', root);
          boxes.forEach(function (c) { c.addEventListener('change', function () { btn.disabled = !boxes.every(function (x) { return x.checked; }); }); });
          btn.addEventListener('click', function () {
            btn.disabled = true; btn.innerHTML = t('b.processing');
            bk.ref = ref('HNH'); store.set('booking', bk);
            setTimeout(function () { go(stepHref(4)); }, 700);
          });
        }
      }
    };
  }

  // ---------------------------------------------------------------- views: services
  function svcHero(svc, o) {
    return '<section class="svc-hero" style="background:linear-gradient(180deg,var(--' + svc + '-tint),var(--surface-page))"><div class="wrap grid"><div>' +
      '<span class="eyebrow-tint" style="background:#fff;color:var(--' + svc + '-ink)"><img src="' + mark(svc) + '" alt="">' + o.eyebrow + '</span>' +
      '<h1 class="display" style="color:var(--' + svc + '-ink)">' + o.title + '</h1><p class="lead">' + o.sub + '</p>' +
      '<div class="acts"><a class="btn btn-primary lg" href="#builder" data-scroll style="background:var(--' + svc + '-ink)">' + o.cta + '</a>' + (o.secondary ? '<a class="btn btn-outline lg" href="' + (o.secondaryHref || '#how') + '" data-scroll>' + o.secondary + '</a>' : '') + '</div>' +
      '<div class="trust">' + o.trust.map(function (x) { return '<span>' + icon('check', 'sm') + x + '</span>'; }).join('') + '</div></div>' +
      '<div class="pic">' + img(o.photo, 720, '', 'loading="eager"') + (o.from ? '<span class="chip-from"><small>' + o.fromLabel + '</small><b class="num">' + o.from + '</b></span>' : '') + '</div></div></section>';
  }
  function scrollLinks(root) {
    $$('[data-scroll]', root).forEach(function (a) {
      a.addEventListener('click', function (e) { e.preventDefault(); var el = $(a.getAttribute('href'), root); if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' }); });
    });
  }
  function howSection(prefix, kicker, title, keys) {
    return '<section class="section warm" id="how"><div class="wrap"><div class="section-head center"><span class="kicker center">' + t(prefix + kicker) + '</span><h2 class="display h2">' + t(prefix + title) + '</h2></div>' +
      '<div class="steps-3">' + keys.map(function (k) { return '<div class="st"><b>' + t(prefix + k + 't') + '</b><p>' + t(prefix + k + 'd') + '</p></div>'; }).join('') + '</div></div></section>';
  }

  // Here N Clean
  var cleanSt = null;
  function viewClean(r) {
    var C = D.services.clean;
    if (!cleanSt) cleanSt = { svc: 'deep', size: 120, type: 'apartment', freq: 'onetime', oven: false, express: false };
    var qsize = Number(r.q.get('size'));
    if (qsize) cleanSt.size = Math.max(40, Math.min(400, qsize));
    var S = cleanSt;
    function calc() {
      var base = S.size * C.rates[S.svc] + (S.oven ? C.extras.oven : 0) + (S.express ? C.extras.express : 0);
      var minApplied = base < C.minOrder; if (minApplied) base = C.minOrder;
      var disc = S.freq !== 'onetime' ? Math.round(base * C.recurringDiscount) : 0;
      var per = base - disc, visits = S.freq === 'weekly' ? 4 : S.freq === 'biweekly' ? 2 : 1;
      return { base: base, disc: disc, per: per, visits: visits, total: per * visits, minApplied: minApplied };
    }
    var svcs = ['regular', 'deep', 'postconstruction'];
    function optsHTML() {
      return svcs.map(function (k) {
        var feats = [1, 2, 3, 4, 5].map(function (i) { return '<li>' + icon('check') + t('cl.svc.' + k + '.f' + i) + '</li>'; }).join('');
        var badge = k === 'deep' ? t('cl.svc.deep.badge') : k === 'postconstruction' ? t('cl.svc.postconstruction.badge') : '';
        return '<button type="button" class="opt' + (S.svc === k ? ' on' : '') + '" data-svc="' + k + '" aria-pressed="' + (S.svc === k) + '">' + (badge ? '<span class="badge top-badge" style="background:var(--clean-ink);color:#fff">' + badge + '</span>' : '') +
          '<h3 class="display">' + t('cl.svc.' + k + '.name') + '</h3><p>' + t('cl.svc.' + k + '.desc') + '</p><span class="anchor num">' + money(100 * C.rates[k]) + ' <span class="faint" style="font-weight:500">· 100 m²</span></span>' +
          (k === 'deep' ? '<small class="faint">' + t('cl.svc.deep.plus') + '</small>' : '') + '<ul>' + feats + '</ul><span class="sel btn btn-outline sm">' + t(S.svc === k ? 'cl.selected' : 'cl.select') + '</span></button>';
      }).join('');
    }
    function controlsHTML() {
      var noRec = S.svc === 'postconstruction';
      if (noRec) S.freq = 'onetime';
      return '<div class="blk"><span class="lab">' + t('cl.quote.homeSize') + '</span><div class="range-row"><input type="range" min="40" max="400" step="5" value="' + S.size + '" data-size aria-label="' + esc(t('cl.quote.homeSize')) + '"><span class="v num" data-sizev>' + S.size + ' m²</span></div></div>' +
        '<div class="blk"><span class="lab">' + t('cl.quote.propType') + '</span><div class="choice-row">' + ['apartment', 'villa', 'studio', 'penthouse', 'chalet'].map(function (ty) { return '<button type="button" class="chip' + (S.type === ty ? ' on' : '') + '" data-type="' + ty + '">' + t('p.types.' + ty) + '</button>'; }).join('') + '</div></div>' +
        '<div class="blk"><span class="lab">' + t('cl.quote.frequency') + '</span><small>' + (noRec ? t('cl.plans.unavail') : t('cl.quote.freqHint')) + '</small><div class="tile-row" style="grid-template-columns:repeat(3,1fr)">' +
        ['onetime', 'weekly', 'biweekly'].map(function (fq) { return '<button type="button" class="tile' + (S.freq === fq ? ' on' : '') + '" data-freq="' + fq + '"' + (noRec && fq !== 'onetime' ? ' disabled style="opacity:.45"' : '') + '><b>' + t('cl.quote.' + fq) + '</b></button>'; }).join('') + '</div></div>' +
        '<div class="blk"><span class="lab">' + t('cl.quote.extras') + '</span><label class="toggle-row"><input type="checkbox" data-x="oven"' + (S.oven ? ' checked' : '') + '><span><b>' + t('cl.quote.ovenL') + '</b><small>' + t('cl.quote.ovenS') + '</small></span><span class="price num">+' + money(C.extras.oven) + '</span></label>' +
        '<label class="toggle-row"><input type="checkbox" data-x="express"' + (S.express ? ' checked' : '') + '><span><b>' + t('cl.quote.expressL') + '</b><small>' + t('cl.quote.expressS') + '</small></span><span class="price num">+' + money(C.extras.express) + '</span></label></div>';
    }
    function sumHTML() {
      var c = calc();
      return '<span class="kicker">' + t('cl.sum.kicker') + '</span><div style="margin-top:10px" class="muted">' + t('cl.svc.' + S.svc + '.name') + ' · ' + S.size + ' m² · ' + t('p.types.' + S.type) + '</div>' +
        '<div class="breakdown num"><div class="ln"><span>' + t('cl.sum.perVisit') + '</span><span>' + money(c.base) + '</span></div>' +
        (c.disc ? '<div class="ln disc"><span>' + t('cl.sum.save') + ' ' + t('cl.sum.everyVisit') + '</span><span>−' + money(c.disc) + '</span></div>' : '') +
        '<div class="ln total"><span>' + t('cl.sum.total') + '</span><span>' + money(c.total) + '</span></div>' +
        (S.freq === 'onetime' ? '' : '<div class="ln" style="justify-content:flex-end;margin-top:-6px"><small class="faint">' + t('cl.sum.month').replace(/^\/\s*/, '') + '</small></div>') + '</div>' +
        (c.minApplied ? '<p class="faint" style="font-size:13px;margin-top:8px">' + t('cl.sum.min').replace(/\d[\d,]*/, num(C.minOrder)) + '</p>' : '') +
        '<button class="btn btn-primary lg block" style="margin-top:18px;background:var(--clean-ink)" data-add>' + icon('bag', 'sm') + t('cart.add') + '</button>' +
        '<p class="faint" style="font-size:13px;margin-top:12px">' + t('cl.sum.foot') + '</p><p class="badge brand" style="margin-top:10px">' + t('samplePrices') + '</p>';
    }
    var html = svcHero('clean', { eyebrow: t('cl.hero.eyebrow').replace('✦ ', ''), title: t('cl.hero.t1') + '<em>' + t('cl.hero.em') + '</em>' + t('cl.hero.t2'), sub: t('cl.hero.sub'), cta: t('cl.hero.cta'), secondary: t('cl.hero.compare'), secondaryHref: '#compare',
      trust: [t('cl.hero.trust1'), t('cl.hero.trust2'), t('cl.hero.trust3')], photo: P.clean, fromLabel: t('cl.hero.chipLabel'), from: money(C.minOrder) }) +
      '<section class="section" id="compare" style="--accent:var(--clean-ink);--tint:var(--clean-tint)"><div class="wrap"><div class="section-head center"><span class="kicker center">' + t('cl.svcHead.kicker') + '</span><h2 class="display h2">' + t('cl.svcHead.title') + '</h2><p class="muted">' + t('cl.svcHead.sub') + '</p></div>' +
      '<div class="opt-grid" data-opts>' + optsHTML() + '</div></div></section>' +
      '<section class="section warm" id="builder" style="--accent:var(--clean-ink);--tint:var(--clean-tint)"><div class="wrap"><div class="section-head"><span class="kicker">' + t('cl.quote.kicker') + '</span><h2 class="display h2">' + t('cl.quote.title') + '</h2><p class="muted">' + t('cl.quote.sub') + '</p></div>' +
      '<div class="builder"><div class="panel" data-controls>' + controlsHTML() + '</div><aside class="panel summary" data-sum>' + sumHTML() + '</aside></div></div></section>' +
      howSection('cl.process.', 'kicker', 'title', ['s1', 's2', 's3']);
    return {
      title: t('h.depts.clean.name'), html: html,
      mount: function (root) {
        scrollLinks(root);
        var opts = $('[data-opts]', root), ctr = $('[data-controls]', root), sum = $('[data-sum]', root);
        function repaint(all) { if (all) { opts.innerHTML = optsHTML(); ctr.innerHTML = controlsHTML(); } sum.innerHTML = sumHTML(); }
        opts.addEventListener('click', function (e) { var b = e.target.closest('[data-svc]'); if (b) { S.svc = b.dataset.svc; repaint(true); } });
        ctr.addEventListener('input', function (e) { if (e.target.matches('[data-size]')) { S.size = Number(e.target.value); $('[data-sizev]', ctr).textContent = S.size + ' m²'; repaint(); } });
        ctr.addEventListener('change', function (e) { if (e.target.matches('[data-x]')) { S[e.target.dataset.x] = e.target.checked; repaint(); } });
        ctr.addEventListener('click', function (e) {
          var ty = e.target.closest('[data-type]'), fq = e.target.closest('[data-freq]');
          if (ty) { S.type = ty.dataset.type; repaint(true); }
          if (fq && !fq.disabled) { S.freq = fq.dataset.freq; repaint(true); }
        });
        sum.addEventListener('click', function (e) {
          if (!e.target.closest('[data-add]')) return;
          var c = calc(), fq = { en: TX.en['cl.quote.' + S.freq], ar: TX.ar['cl.quote.' + S.freq] };
          addToCart({ svc: 'clean', price: c.total,
            title: { en: 'Here N Clean · ' + TX.en['cl.svc.' + S.svc + '.name'], ar: 'Here N Clean · ' + TX.ar['cl.svc.' + S.svc + '.name'] },
            detail: { en: X.en['clean.sizeDetail'].replace('{size}', S.size).replace('{freq}', fq.en), ar: X.ar['clean.sizeDetail'].replace('{size}', S.size).replace('{freq}', fq.ar) } });
        });
      }
    };
  }

  // Here N Maid
  var maidSt = null;
  function viewMaid() {
    var M = D.services.maid;
    if (!maidSt) maidSt = { h: 4, tasks: { tidy: true, laundry: true }, freq: 'weekly', slot: 'tue9' };
    var S = maidSt;
    var EXTRA = ['cook', 'groceries', 'childcare', 'elderly'];
    function calc() {
      var extras = EXTRA.filter(function (k) { return S.tasks[k]; }).length;
      var base = S.h * M.rate + extras * M.taskExtra, disc = Math.round(base * M.discounts[S.freq]);
      return { base: base, extras: extras, disc: disc, total: base - disc };
    }
    function controlsHTML() {
      return '<div class="blk"><span class="lab">' + t('m.bk.helpQ') + '</span><small>' + t('m.bk.helpSub') + '</small><span class="lab" style="font-size:14px;margin:10px 0 8px">' + t('m.bk.visitLen') + '</span>' +
        '<div class="tile-row">' + [3, 4, 6, 8].map(function (h) { return '<button type="button" class="tile' + (S.h === h ? ' on' : '') + '" data-h="' + h + '"><b>' + t('m.hours.h' + h + '.label') + '</b><small>' + t('m.hours.h' + h + '.sub') + '</small></button>'; }).join('') + '</div>' +
        '<span class="lab" style="font-size:14px;margin:18px 0 8px">' + t('m.bk.tasksT') + '</span>' +
        ['tidy', 'laundry'].concat(EXTRA).map(function (k) {
          var inc = k === 'tidy' || k === 'laundry';
          return '<label class="toggle-row"><input type="checkbox" data-task="' + k + '"' + (S.tasks[k] ? ' checked' : '') + (inc ? ' disabled' : '') + '><span><b>' + t('m.tasks.' + k) + '</b></span><span class="price num">' + (inc ? t('m.bk.included') : '+' + money(M.taskExtra)) + '</span></label>';
        }).join('') + '</div>' +
        '<div class="blk"><span class="lab">' + t('m.bk.schedQ') + '</span><small>' + t('m.bk.schedSub') + '</small><div class="tile-row">' +
        ['daily', 'weekly', 'biweekly', 'oneoff'].map(function (f) { return '<button type="button" class="tile' + (S.freq === f ? ' on' : '') + '" data-freq="' + f + '"><b>' + t('m.freq.' + f + '.label') + '</b><small>' + (t('m.freq.' + f + '.note') || '&nbsp;') + '</small></button>'; }).join('') + '</div>' +
        '<span class="lab" style="font-size:14px;margin:18px 0 8px">' + t('m.bk.firstVisit') + '</span><div class="choice-row">' +
        ['mon9', 'mon13', 'tue9', 'wed10', 'thu9', 'sat11'].map(function (k) { return '<button type="button" class="chip' + (S.slot === k ? ' on' : '') + '" data-slot="' + k + '">' + t('m.slots.' + k) + '</button>'; }).join('') + '</div></div>';
    }
    function sumHTML() {
      var c = calc();
      return '<span class="kicker">' + t('m.bk.summary') + '</span><div class="breakdown num">' +
        '<div class="ln"><span>' + plural(S.h, 'hour') + ' × ' + money(M.rate) + '</span><span>' + money(S.h * M.rate) + '</span></div>' +
        (c.extras ? '<div class="ln"><span>' + t('m.cf.extras') + ' (' + c.extras + ')</span><span>' + money(c.extras * M.taskExtra) + '</span></div>' : '') +
        (c.disc ? '<div class="ln disc"><span>' + t('m.freq.' + S.freq + '.label') + ' · ' + t('m.freq.' + S.freq + '.note') + '</span><span>−' + money(c.disc) + '</span></div>' : '') +
        '<div class="ln total"><span>' + t('m.bk.total') + '</span><span>' + money(c.total) + '</span></div></div>' +
        '<p class="muted" style="font-size:14px;margin-top:10px">' + icon('calendar', 'sm') + ' ' + t('m.slots.' + S.slot) + '</p>' +
        '<button class="btn btn-primary lg block" style="margin-top:16px;background:var(--maid-ink)" data-add>' + icon('bag', 'sm') + t('cart.add') + '</button><p class="badge brand" style="margin-top:12px">' + t('samplePrices') + '</p>';
    }
    var html = svcHero('maid', { eyebrow: t('m.hero.eyebrow'), title: t('m.hero.h1a') + ' <em>' + t('m.hero.h1b') + '</em>', sub: t('m.hero.sub'), cta: t('m.hero.cta'),
      trust: [t('m.hero.proof'), t('m.band.p1'), t('m.band.p2')], photo: P.maid, fromLabel: t('from'), from: money(M.rate) + ' / ' + (LANG === 'ar' ? 'ساعة' : 'hr') }) +
      '<section class="section"><div class="wrap"><div class="feature-grid three">' + ['shield', 'hand', 'heart'].map(function (k) {
        return '<div class="feature"><span class="ic" style="background:var(--maid-tint);color:var(--maid-ink)">' + icon(k === 'hand' ? 'sparkles' : k) + '</span><b>' + t('m.feats.' + k + '.title') + '</b><p>' + t('m.feats.' + k + '.desc') + '</p></div>';
      }).join('') + '</div></div></section>' +
      '<section class="section warm" id="builder" style="--accent:var(--maid-ink);--tint:var(--maid-tint)"><div class="wrap"><div class="section-head"><span class="kicker">' + t('m.bk.step1') + ' · ' + t('m.bk.step2') + '</span><h2 class="display h2">' + t('m.band.title', { rate: money(M.rate) }) + '</h2><p class="muted">' + t('m.band.p3') + '</p></div>' +
      '<div class="builder"><div class="panel" data-controls>' + controlsHTML() + '</div><aside class="panel summary" data-sum>' + sumHTML() + '</aside></div></div></section>';
    return {
      title: t('h.depts.maid.name'), html: html,
      mount: function (root) {
        scrollLinks(root);
        var ctr = $('[data-controls]', root), sum = $('[data-sum]', root);
        function repaint() { ctr.innerHTML = controlsHTML(); sum.innerHTML = sumHTML(); }
        ctr.addEventListener('click', function (e) {
          var h = e.target.closest('[data-h]'), f = e.target.closest('[data-freq]'), sl = e.target.closest('[data-slot]');
          if (h) { S.h = Number(h.dataset.h); repaint(); }
          if (f) { S.freq = f.dataset.freq; repaint(); }
          if (sl) { S.slot = sl.dataset.slot; repaint(); }
        });
        ctr.addEventListener('change', function (e) { if (e.target.matches('[data-task]')) { S.tasks[e.target.dataset.task] = e.target.checked; sum.innerHTML = sumHTML(); } });
        sum.addEventListener('click', function (e) {
          if (!e.target.closest('[data-add]')) return;
          var c = calc();
          function det(lang) {
            var hh = lang === LANG ? plural(S.h, 'hour') : (lang === 'en' ? S.h + ' hours' : S.h + ' ساعات');
            return X[lang]['maid.detail'].replace('{h}', hh).replace('{freq}', TX[lang]['m.freq.' + S.freq + '.label']).replace('{slot}', TX[lang]['m.slots.' + S.slot]);
          }
          addToCart({ svc: 'maid', price: c.total, title: { en: 'Here N Maid', ar: 'Here N Maid' }, detail: { en: det('en'), ar: det('ar') } });
        });
      }
    };
  }

  // Here N Chef
  var chefSt = null;
  function viewChef(r) {
    var C = D.services.chef;
    if (!chefSt) chefSt = { mode: 'cookDine', guests: 4, day: 7, time: 'arrivalEvening', dishes: { molokhia: true, fattoush: true, omali: true } };
    var qg = Number(r.q.get('guests')); if (qg) chefSt.guests = Math.max(1, Math.min(20, qg));
    var S = chefSt;
    function calc() {
      var per = C.dishes.filter(function (d) { return S.dishes[d.id]; }).reduce(function (s, d) { return s + d.price; }, 0);
      return { per: per, food: per * S.guests, total: per * S.guests + C.serviceFee, mains: C.dishes.filter(function (d) { return S.dishes[d.id] && d.kind === 'main'; }).length };
    }
    function controlsHTML() {
      var days = '';
      for (var i = 2; i < 16; i++) {
        var d = addDays(today(), i);
        days += '<button type="button" class="date-chip' + (S.day === i ? ' on' : '') + '" data-day2="' + i + '"><small>' + fmtDate(d, { weekday: 'short' }) + '</small><b class="num">' + d.getDate() + '</b><small>' + fmtDate(d, { month: 'short' }) + '</small></button>';
      }
      return '<div class="blk"><span class="lab">' + t('ch.book.modeQ') + '</span><div class="tile-row" style="grid-template-columns:1fr 1fr;margin-top:10px">' +
        ['cookDine', 'prepStore'].map(function (m) { return '<button type="button" class="tile' + (S.mode === m ? ' on' : '') + '" data-mode="' + m + '"><b>' + t('ch.modes.' + m + '.name') + '</b><small>' + t('ch.modes.' + m + '.tag') + '</small><br><small>' + t('ch.modes.' + m + '.detail') + '</small></button>'; }).join('') + '</div>' +
        '<span class="lab" style="font-size:14px;margin:16px 0 8px">' + t('ch.book.presetsQ') + '</span><div class="choice-row">' +
        [['weeknight', 4], ['party', 8], ['celebration', 16]].map(function (x) { return '<button type="button" class="chip' + (S.guests === x[1] ? ' on' : '') + '" data-preset="' + x[1] + '">' + t('ch.presets.' + x[0] + '.name') + ' · ' + t('ch.presets.' + x[0] + '.sub') + '</button>'; }).join('') + '</div>' +
        '<div style="margin-top:10px">' + counterRow('guests', t(S.mode === 'cookDine' ? 'ch.book.guests' : 'ch.book.people'), t('ch.book.presetHint'), S.guests, 1, S.mode === 'cookDine' ? 20 : 6) + '</div></div>' +
        '<div class="blk"><span class="lab">' + t('ch.book.date') + '</span><div class="date-chips" style="margin-top:10px">' + days + '</div>' +
        '<span class="lab" style="font-size:14px;margin:16px 0 8px">' + t('ch.book.arrivalQ') + '</span><div class="choice-row">' +
        ['arrivalMorning', 'arrivalAfternoon', 'arrivalEvening'].map(function (k) { return '<button type="button" class="chip' + (S.time === k ? ' on' : '') + '" data-time="' + k + '">' + t('ch.book.' + k) + '</button>'; }).join('') + '</div></div>' +
        '<div class="blk"><span class="lab">' + t('ch.menuPreview.title') + '</span><small>' + t('ch.menuPreview.sub') + '</small>' +
        ['main', 'side'].map(function (kind) {
          return '<span class="lab" style="font-size:14px;margin:14px 0 8px">' + t('ch.kind.' + kind) + '</span><div class="dish-grid">' + C.dishes.filter(function (d) { return d.kind === kind; }).map(function (d) {
            return '<button type="button" class="dish' + (S.dishes[d.id] ? ' on' : '') + '" data-dish="' + d.id + '" aria-pressed="' + !!S.dishes[d.id] + '"><span><b>' + esc(L(d)) + '</b><small class="num">' + money(d.price) + ' ' + t('chef.perGuest') + ' · ' + t('ch.cuisines.' + d.cuisine) + '</small></span><span class="add">' + icon(S.dishes[d.id] ? 'check' : 'plus', 'sm') + '</span></button>';
          }).join('') + '</div>';
        }).join('') + '</div>';
    }
    function sumHTML() {
      var c = calc(), d = addDays(today(), S.day);
      return '<span class="kicker">' + t('ch.book.summary') + '</span><p class="muted" style="margin-top:10px">' + t('ch.modes.' + S.mode + '.name') + ' · ' + fmtDate(d, { weekday: 'long', day: 'numeric', month: 'long' }) + ' · ' + t('ch.book.' + S.time) + '</p>' +
        '<div class="breakdown num"><div class="ln"><span>' + money(c.per) + ' × ' + plural(S.guests, 'guest') + '</span><span>' + money(c.food) + '</span></div>' +
        '<div class="ln"><span>' + t('chef.chefFee') + '</span><span>' + money(C.serviceFee) + '</span></div>' +
        '<div class="ln total"><span>' + t('ch.book.total') + '</span><span>' + money(c.total) + '</span></div></div>' +
        '<button class="btn btn-primary lg block" style="margin-top:16px;background:var(--chef-ink)" data-add' + (c.mains ? '' : ' disabled') + '>' + icon('bag', 'sm') + t('cart.add') + '</button>' +
        (c.mains ? '' : '<p class="faint" style="font-size:13px;margin-top:8px">' + t('chef.pickDishes') + '</p>') + '<p class="badge brand" style="margin-top:12px">' + t('samplePrices') + '</p>';
    }
    var html = svcHero('chef', { eyebrow: t('ch.hero.eyebrow'), title: t('ch.hero.t1') + ' <em>' + t('ch.hero.t2') + '</em>', sub: t('ch.hero.sub'), cta: t('ch.hero.cta'), secondary: t('ch.hero.secondary'),
      trust: [t('ch.hero.trust1'), t('ch.hero.trust2'), t('ch.hero.trust3', { hours: 48 })], photo: P.chef, fromLabel: t('ch.hero.chipLabel'), from: money(C.serviceFee) }) +
      howSection('ch.proc.', 'kicker', 'title', ['s1', 's2', 's3']) +
      '<section class="section" id="builder" style="--accent:var(--chef-ink);--tint:var(--chef-tint)"><div class="wrap"><div class="section-head"><span class="kicker">' + t('ch.book.step1') + ' · ' + t('ch.book.step2') + '</span><h2 class="display h2">' + t('ch.cta.title') + '</h2><p class="muted">' + t('ch.cta.sub') + '</p></div>' +
      '<div class="builder"><div class="panel" data-controls>' + controlsHTML() + '</div><aside class="panel summary" data-sum>' + sumHTML() + '</aside></div></div></section>';
    return {
      title: t('h.depts.chef.name'), html: html,
      mount: function (root) {
        scrollLinks(root);
        var ctr = $('[data-controls]', root), sum = $('[data-sum]', root);
        function repaint() { var sx = $('.date-chips', ctr) ? $('.date-chips', ctr).scrollLeft : 0; ctr.innerHTML = controlsHTML(); $('.date-chips', ctr).scrollLeft = sx; sum.innerHTML = sumHTML(); }
        ctr.addEventListener('click', function (e) {
          var m = e.target.closest('[data-mode]'), pr = e.target.closest('[data-preset]'), st = e.target.closest('[data-step]'), dy = e.target.closest('[data-day2]'), tm = e.target.closest('[data-time]'), ds = e.target.closest('[data-dish]');
          if (m) { S.mode = m.dataset.mode; if (S.mode === 'prepStore') S.guests = Math.min(S.guests, 6); }
          else if (pr) { S.guests = Number(pr.dataset.preset); if (S.mode === 'prepStore') S.mode = 'cookDine'; }
          else if (st && !st.disabled) S.guests += Number(st.dataset.d);
          else if (dy) S.day = Number(dy.dataset.day2);
          else if (tm) S.time = tm.dataset.time;
          else if (ds) S.dishes[ds.dataset.dish] = !S.dishes[ds.dataset.dish];
          else return;
          repaint();
        });
        sum.addEventListener('click', function (e) {
          var b = e.target.closest('[data-add]');
          if (!b || b.disabled) return;
          var c = calc(), d = addDays(today(), S.day), n = C.dishes.filter(function (x) { return S.dishes[x.id]; }).length;
          function det(lang) {
            var loc = lang === 'ar' ? 'ar-EG-u-nu-latn' : 'en-US';
            var g = lang === 'en' ? S.guests + (S.guests === 1 ? ' guest' : ' guests') : (lang === LANG ? plural(S.guests, 'guest') : S.guests + ' ضيوف');
            return X[lang]['chef.detail'].replace('{guests}', g).replace('{date}', new Intl.DateTimeFormat(loc, { day: 'numeric', month: 'short' }).format(d)).replace('{dishes}', n);
          }
          addToCart({ svc: 'chef', price: c.total, title: { en: 'Here N Chef · ' + TX.en['ch.modes.' + S.mode + '.name'], ar: 'Here N Chef · ' + TX.ar['ch.modes.' + S.mode + '.name'] }, detail: { en: det('en'), ar: det('ar') } });
        });
      }
    };
  }

  // Here N Furnish
  var furnSt = null;
  function viewFurnish() {
    var F = D.services.furnish;
    if (!furnSt) furnSt = { tier: 'signature', style: 'warm-minimal', beds: 2, extras: {}, done: false };
    var S = furnSt;
    var SW = { 'warm-minimal': ['#EDE3D6', '#C9A985', '#8A6A4F'], 'modern-mono': ['#F2F2F0', '#5B5B5B', '#1F1F1F'], 'coastal-calm': ['#EAF2F5', '#A9C7D3', '#D8C7A8'] };
    function calc() {
      var base = F.tiers[S.tier] + (S.beds - 1) * F.perBedroom[S.tier];
      var add = F.extras.filter(function (x) { return S.extras[x.id]; }).reduce(function (s, x) { return s + x.price; }, 0);
      return { base: base, add: add, n: F.extras.filter(function (x) { return S.extras[x.id]; }).length, total: base + add, weeks: F.weeks[S.tier] + (S.beds > 2 ? 1 : 0) };
    }
    function optsHTML() {
      return ['essential', 'signature', 'premium'].map(function (k) {
        var badge = t('f.tiers.' + k + '.badge');
        return '<button type="button" class="opt' + (S.tier === k ? ' on' : '') + '" data-tier="' + k + '" aria-pressed="' + (S.tier === k) + '">' + (badge ? '<span class="badge top-badge" style="background:var(--furnish-ink);color:#fff">' + badge + '</span>' : '') +
          '<h3 class="display">' + t('f.tiers.' + k + '.name') + '</h3><p>' + t('f.tiers.' + k + '.summary') + '</p><span class="anchor num">' + t('f.cfg.from') + ' ' + money(F.tiers[k]) + '</span>' +
          '<small class="faint">' + t('f.cfg.materials') + '</small><ul>' + [1, 2, 3].map(function (i) { return '<li>' + icon('check') + t('f.tiers.' + k + '.m' + i) + '</li>'; }).join('') + '</ul>' +
          '<small class="faint">' + t('f.cfg.accessories') + '</small><ul>' + [1, 2, 3].map(function (i) { return '<li>' + icon('check') + t('f.tiers.' + k + '.a' + i) + '</li>'; }).join('') + '</ul>' +
          '<small class="faint">' + t('f.cfg.timeline') + ': ' + t('f.cfg.weeks', { n: F.weeks[k] }) + '</small><span class="sel btn btn-outline sm">' + t(S.tier === k ? 'f.cfg.selected' : 'f.cfg.select') + '</span></button>';
      }).join('');
    }
    function controlsHTML() {
      return '<div class="blk"><span class="lab">' + t('f.cfg.chooseStyle') + '</span><small>' + t('f.cfg.chooseStyleHint') + '</small><div class="tile-row" style="grid-template-columns:repeat(3,1fr)">' +
        Object.keys(SW).map(function (k) { return '<button type="button" class="tile' + (S.style === k ? ' on' : '') + '" data-style="' + k + '"><span class="style-swatch">' + SW[k].map(function (c) { return '<i style="background:' + c + '"></i>'; }).join('') + '</span><b>' + t('f.styles.' + k + '.name') + '</b><small>' + t('f.styles.' + k + '.blurb') + '</small></button>'; }).join('') + '</div></div>' +
        '<div class="blk">' + counterRow('beds', t('f.ctrl.bedrooms'), plural(S.beds, 'bedroom'), S.beds, 1, 5) + '</div>' +
        '<div class="blk"><span class="lab">' + t('f.ctrl.addExtras') + '</span>' + F.extras.map(function (x) {
          return '<label class="toggle-row"><input type="checkbox" data-ex="' + x.id + '"' + (S.extras[x.id] ? ' checked' : '') + '><span><b>' + esc(L(x)) + '</b></span><span class="price num">+' + money(x.price) + '</span></label>';
        }).join('') + '</div>';
    }
    function sumHTML() {
      var c = calc();
      if (S.done) {
        return '<div class="done-hero" style="padding:8px 0"><span class="ok-ic">' + icon('check') + '</span><h3 class="h3">' + t('furnish.doneT') + '</h3><p class="muted" style="font-size:14px">' + t('furnish.doneM') + '</p>' +
          '<div class="kv" style="grid-template-columns:1fr;width:100%;margin-top:8px"><div><small>' + t('f.sum.total') + '</small><b class="num">' + money(c.total) + '</b></div></div>' +
          '<button class="btn btn-outline" data-reset>' + t('furnish.again') + '</button></div>';
      }
      return '<span class="kicker">' + t('f.sum.kicker') + '</span><p class="muted" style="margin-top:10px">' + t('f.tiers.' + S.tier + '.name') + ' · ' + t('f.styles.' + S.style + '.name') + ' · ' + plural(S.beds, 'bedroom') + '</p>' +
        '<div class="breakdown num"><div class="ln"><span>' + t('f.tiers.' + S.tier + '.name') + ' (' + t('f.sum.base') + ')</span><span>' + money(c.base) + '</span></div>' +
        (c.n ? '<div class="ln"><span>' + t('f.sum.addonsN', { n: c.n }) + '</span><span>' + money(c.add) + '</span></div>' : '') +
        '<div class="ln total"><span>' + t('f.sum.total') + '</span><span>' + money(c.total) + '</span></div></div>' +
        '<p class="muted" style="font-size:14px;margin-top:10px">' + icon('clock', 'sm') + ' ' + t('f.sum.timeline', { n: c.weeks }) + '</p>' +
        '<form data-lead style="margin-top:16px;display:grid;gap:10px"><div class="field-c"><label for="f-name">' + t('f.lead.name') + '</label><input id="f-name" name="name" autocomplete="off" value="' + esc(L(D.demoGuest.firstName) + ' ' + L(D.demoGuest.lastName)) + '"></div>' +
        '<div class="field-c"><label for="f-area">' + t('f.lead.area') + '</label><input id="f-area" name="area" autocomplete="off" value="' + esc(L(D.areas['new-cairo'])) + '"></div>' +
        '<button class="btn btn-primary lg block" style="background:var(--furnish-ink)" type="submit">' + t('f.sum.cta') + '</button></form>' +
        '<p class="faint" style="font-size:13px;margin-top:10px">' + t('f.cfg.sampleNote') + '</p>';
    }
    var html = svcHero('furnish', { eyebrow: t('f.hero.eyebrow'), title: t('f.hero.t1') + ' <em>' + t('f.hero.t2') + '</em>', sub: t('f.hero.sub'), cta: t('f.hero.cta'), secondary: t('f.hero.secondary'),
      trust: [t('f.hero.trust1'), t('f.hero.trust2'), t('f.hero.trust3')], photo: P.liv4, fromLabel: t('f.hero.chipLabel'), from: money(F.tiers.essential) }) +
      howSection('f.proc.', 'kicker', 'title', ['s1', 's2', 's3']) +
      '<section class="section" id="builder" style="--accent:var(--furnish-ink);--tint:var(--furnish-tint)"><div class="wrap"><div class="section-head"><span class="kicker">' + t('f.cfg.kicker') + '</span><h2 class="display h2">' + t('f.cfg.title') + '</h2><p class="muted">' + t('f.cfg.sub') + '</p></div>' +
      '<span class="lab" style="display:block;font-weight:700;margin-bottom:12px">' + t('f.cfg.chooseType') + '</span><div class="opt-grid" data-opts style="margin-bottom:28px">' + optsHTML() + '</div>' +
      '<div class="builder"><div class="panel" data-controls>' + controlsHTML() + '</div><aside class="panel summary" data-sum>' + sumHTML() + '</aside></div></div></section>';
    return {
      title: t('h.depts.furnish.name'), html: html,
      mount: function (root) {
        scrollLinks(root);
        var opts = $('[data-opts]', root), ctr = $('[data-controls]', root), sum = $('[data-sum]', root);
        function repaint() { opts.innerHTML = optsHTML(); ctr.innerHTML = controlsHTML(); sum.innerHTML = sumHTML(); }
        opts.addEventListener('click', function (e) { var b = e.target.closest('[data-tier]'); if (b) { S.tier = b.dataset.tier; S.done = false; repaint(); } });
        ctr.addEventListener('click', function (e) {
          var st = e.target.closest('[data-style]'), sp = e.target.closest('[data-step]');
          if (st) { S.style = st.dataset.style; S.done = false; repaint(); }
          if (sp && !sp.disabled) { S.beds += Number(sp.dataset.d); S.done = false; repaint(); }
        });
        ctr.addEventListener('change', function (e) { if (e.target.matches('[data-ex]')) { S.extras[e.target.dataset.ex] = e.target.checked; S.done = false; sum.innerHTML = sumHTML(); } });
        sum.addEventListener('submit', function (e) { e.preventDefault(); S.done = true; sum.innerHTML = sumHTML(); });
        sum.addEventListener('click', function (e) { if (e.target.closest('[data-reset]')) { S.done = false; sum.innerHTML = sumHTML(); } });
      }
    };
  }

  // ---------------------------------------------------------------- views: cart
  function viewCart(r) {
    var sub = r.parts[1] || '';
    var items = cart();
    var tot = cartTotals(items);
    var payM = store.get('cartPay', 'instapay');
    function summary(btn) {
      return '<aside class="panel summary"><h2 class="h3">' + t('c.summary') + '</h2><div class="breakdown num">' +
        '<div class="ln"><span>' + t('c.subtotal') + '</span><span>' + money(tot.sub) + '</span></div>' +
        '<div class="ln"><span>' + t('c.feeLabel', { rate: Math.round(D.services.feeRate * 100) }) + '</span><span>' + money(tot.fee) + '</span></div>' +
        '<div class="ln"><span>' + t('c.vatLabel', { rate: Math.round(D.services.vatRate * 100) }) + '</span><span>' + money(tot.vat) + '</span></div>' +
        '<div class="ln total"><span>' + t('c.total') + '</span><span>' + money(tot.total) + '</span></div></div>' + btn +
        '<p class="faint" style="font-size:13px;margin-top:12px">' + t('c.secureNote') + '</p><p class="badge brand" style="margin-top:10px">' + t('samplePrices') + '</p></aside>';
    }
    var html, title = t('title.cart');
    if (sub === 'done') {
      var last = store.get('lastOrder', null);
      html = '<div class="wrap narrow" style="padding-block:40px 72px"><div class="panel"><div class="done-hero"><span class="ok-ic">' + icon('check') + '</span><h1 class="display h2">' + t('c.success.title') + '</h1><p class="muted">' + t('c.success.note') + '</p><p class="note warm" style="margin-top:6px">' + icon('info', 'sm') + '<span>' + t('cart.demoDone') + '</span></p></div>' +
        (last ? '<div class="kv" style="margin-top:18px;grid-template-columns:1fr 1fr"><div><small>' + t('c.success.orderNumber') + '</small><b class="num" dir="ltr">' + esc(last.ref) + '</b></div><div><small>' + t('c.success.totalPaid') + '</small><b class="num">' + money(last.total) + '</b></div></div>' +
          '<div style="margin-top:18px">' + last.items.map(function (it) { return '<div class="cart-item"><span class="mk" style="background:var(--' + it.svc + '-tint)"><img src="' + mark(it.svc) + '" alt=""></span><span><b>' + esc(L(it.title)) + '</b><small>' + esc(L(it.detail)) + '</small></span><span class="end num"><b>' + money(it.price * it.qty) + '</b></span></div>'; }).join('') + '</div>' : '') +
        '<div style="display:flex;gap:10px;justify-content:center;margin-top:24px;flex-wrap:wrap"><a class="btn btn-outline" href="#/homes">' + t('h.nav.stays') + '</a><a class="btn btn-dark" href="#/">' + t('c.success.browse') + '</a></div></div></div>';
    } else if (!items.length) {
      html = '<div class="wrap narrow" style="padding-block:48px 72px"><div class="empty panel"><span class="ic">' + icon('bag') + '</span><h1 class="display h2">' + t('c.emptyTitle') + '</h1><p class="muted" style="max-width:460px">' + t('c.emptySub') + '</p>' +
        '<div class="addon-grid" style="width:100%;margin-top:12px">' + ['clean', 'chef', 'maid'].map(function (s) { return '<a class="addon" href="#/' + s + '"><span class="mk" style="background:var(--' + s + '-tint)"><img src="' + mark(s) + '" alt=""></span><b>' + t('h.depts.' + s + '.name') + '</b><p>' + t('h.depts.' + s + '.blurb') + '</p></a>'; }).join('') + '</div></div></div>';
    } else if (sub === 'pay') {
      var opts = [['instapay', 'transfer', t('c.pay.instapay.name'), t('c.pay.instapay.sub')], ['card', 'card', t('c.pay.stripe.name'), t('c.pay.stripe.sub')], ['wallet', 'phone', t('c.pay.paymob.name'), t('c.pay.paymob.sub')], ['bank', 'bank', t('c.pay.bank_transfer.name'), t('c.pay.bank_transfer.sub')]];
      html = '<div class="wrap" style="padding-top:24px"><a class="link" href="#/cart">' + icon('chevL', 'sm flip') + t('c.pay.back') + '</a><h1 class="display" style="font-size:clamp(26px,3vw,34px);margin:12px 0 4px">' + t('c.pay.title') + '</h1><p class="muted">' + t('c.pay.note') + '</p>' +
        '<div class="cart-layout" style="margin-top:20px"><div class="panel"><p class="note" style="margin-bottom:16px">' + icon('info', 'sm') + '<span>' + t('book.payDemo') + '</span></p><div class="pay-opts" role="radiogroup">' +
        opts.map(function (o) { return '<button type="button" role="radio" aria-checked="' + (payM === o[0]) + '" class="pay-opt' + (payM === o[0] ? ' on' : '') + '" data-pay="' + o[0] + '"><span class="ic">' + icon(o[1]) + '</span><span><b>' + o[2] + '</b><small>' + o[3] + '</small></span><span class="radio"></span></button>'; }).join('') + '</div></div>' +
        summary('<button class="btn btn-primary lg block" style="margin-top:18px" data-paynow>' + icon('shield', 'sm') + t('c.pay.payNow', { amount: money(tot.total) }) + '</button>') + '</div></div>';
    } else {
      html = '<div class="wrap" style="padding-top:28px"><span class="kicker">' + t('c.kicker') + '</span><h1 class="display h2" style="margin:10px 0 6px">' + t('c.title') + '</h1><p class="muted">' + plural(cartCount(), 'service') + ' ' + t('c.subRest') + '</p>' +
        '<div class="cart-layout" style="margin-top:24px"><div><div data-items>' + items.map(function (it) {
          return '<div class="cart-item" data-id="' + it.id + '"><span class="mk" style="background:var(--' + it.svc + '-tint)"><img src="' + mark(it.svc) + '" alt=""></span><span><b>' + esc(L(it.title)) + '</b><small>' + esc(L(it.detail)) + '</small></span>' +
            '<span class="end"><b class="num">' + money(it.price * it.qty) + '</b><span class="counter"><button type="button" data-q="-1" aria-label="' + esc(t('c.decrease')) + '"' + (it.qty <= 1 ? ' disabled' : '') + '>' + icon('minus', 'sm') + '</button><output class="num">' + it.qty + '</output><button type="button" data-q="1" aria-label="' + esc(t('c.increase')) + '"' + (it.qty >= 8 ? ' disabled' : '') + '>' + icon('plus', 'sm') + '</button></span>' +
            '<button type="button" class="link" data-rm style="font-size:14px">' + icon('trash', 'sm') + t('c.remove') + '</button></span></div>';
        }).join('') + '</div><a class="btn btn-outline" style="margin-top:16px" href="#/clean">' + icon('plus', 'sm') + t('c.addAnother') + '</a></div>' +
        summary('<a class="btn btn-primary lg block" style="margin-top:18px" href="#/cart/pay">' + icon('shield', 'sm') + t('c.checkout') + '</a>') + '</div><div style="height:72px"></div></div>';
    }
    return {
      title: title, html: html, keepScroll: !sub,
      mount: function (root) {
        var list = $('[data-items]', root);
        if (list) list.addEventListener('click', function (e) {
          var row = e.target.closest('[data-id]'); if (!row) return;
          var c = cart(), it = c.filter(function (x) { return x.id === row.dataset.id; })[0]; if (!it) return;
          var q = e.target.closest('[data-q]');
          if (q && !q.disabled) it.qty = Math.max(1, Math.min(8, it.qty + Number(q.dataset.q)));
          else if (e.target.closest('[data-rm]')) c = c.filter(function (x) { return x !== it; });
          else return;
          setCart(c); render();
        });
        $$('[data-pay]', root).forEach(function (o) {
          o.addEventListener('click', function () { store.set('cartPay', o.dataset.pay); $$('[data-pay]', root).forEach(function (x) { x.classList.toggle('on', x === o); x.setAttribute('aria-checked', String(x === o)); }); });
        });
        var pn = $('[data-paynow]', root);
        if (pn) pn.addEventListener('click', function () {
          pn.disabled = true; pn.textContent = t('c.pay.processing');
          store.set('lastOrder', { ref: ref('ORD'), total: tot.total, items: items });
          setTimeout(function () { setCart([]); go('#/cart/done'); }, 700);
        });
      }
    };
  }

  // ---------------------------------------------------------------- views: about, not found
  function viewAbout() {
    function list(k) { return '<ul>' + t(k).map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>'; }
    var html = '<div class="wrap" style="padding-block:40px 72px"><div class="prose"><span class="kicker">' + t('demo.tag') + '</span><h1 class="display h2" style="margin:10px 0 14px">' + t('about.title') + '</h1>' +
      '<p style="font-size:18px;color:var(--text)">' + t('about.lead') + '</p>' +
      '<div class="cmp"><div class="card"><h3>' + icon('check', 'sm') + t('about.realT') + '</h3>' + list('about.real') + '</div><div class="card"><h3>' + icon('sparkles', 'sm') + t('about.fakeT') + '</h3>' + list('about.fake') + '</div></div>' +
      '<h2>' + t('about.offT') + '</h2>' + list('about.off') +
      '<h2>' + t('about.tryT') + '</h2><ol style="color:var(--text-2);display:grid;gap:6px;padding-inline-start:20px">' + t('about.try').map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ol>' +
      '<h2>' + t('about.howT') + '</h2><p>' + t('about.how') + '</p>' +
      '<div style="display:flex;gap:10px;margin-top:24px;flex-wrap:wrap"><a class="btn btn-primary" href="' + LIVE + '" target="_blank" rel="noopener">' + t('about.liveCta') + icon('ext', 'sm') + '</a><a class="btn btn-outline" href="' + REPO + '" target="_blank" rel="noopener">' + t('about.repoCta') + icon('ext', 'sm') + '</a></div></div></div>';
    return { title: t('about.title'), html: html };
  }
  function viewNotFound() {
    return { title: t('nf.title'), html: '<div class="wrap" style="padding-block:72px"><div class="empty"><span class="ic">' + icon('search') + '</span><h1 class="display h2">' + t('nf.title') + '</h1><p class="muted">' + t('nf.text') + '</p><a class="btn btn-dark" href="#/">' + t('b.backToHome') + '</a></div></div>' };
  }

  // ---------------------------------------------------------------- render
  var lastPath = null;
  function render() {
    var r = route(), v, active = r.parts[0] || '';
    try {
      if (!r.parts.length) v = viewHome(r);
      else if (r.parts[0] === 'homes') v = r.parts[1] ? viewProperty(r) : viewBrowse(r);
      else if (r.parts[0] === 'book') v = viewBooking(r);
      else if (r.parts[0] === 'clean') v = viewClean(r);
      else if (r.parts[0] === 'maid') v = viewMaid(r);
      else if (r.parts[0] === 'chef') v = viewChef(r);
      else if (r.parts[0] === 'furnish') v = viewFurnish(r);
      else if (r.parts[0] === 'cart') v = viewCart(r);
      else if (r.parts[0] === 'about') v = viewAbout(r);
      else v = viewNotFound();
    } catch (err) {
      if (window.console) console.error(err);
      v = viewNotFound();
    }
    var app = $('#app');
    var y = window.scrollY;
    app.innerHTML = header(active) + '<main id="main">' + v.html + '</main>' + footer() + '<div class="toast" id="toast" role="status" aria-live="polite"></div>';
    document.body.className = v.bodyClass || '';
    document.title = v.title + ' · Here N Home (' + t('demo.tag') + ')';
    if (v.mount) v.mount($('#main'));
    mountShell();
    window.scrollTo({ top: lastPath === r.path && v.keepScroll ? y : 0, left: 0, behavior: 'instant' });
    lastPath = r.path;
  }
  function mountShell() {
    var dd = $('#svc-dd');
    if (dd) $('button', dd).addEventListener('click', function (e) { e.stopPropagation(); var o = dd.classList.toggle('open'); this.setAttribute('aria-expanded', String(o)); });
    var drawer = $('#drawer');
    $('#menu-btn').addEventListener('click', function () { drawer.classList.add('open'); drawer.setAttribute('aria-hidden', 'false'); });
    $$('[data-close]', drawer).forEach(function (b) { b.addEventListener('click', function () { drawer.classList.remove('open'); drawer.setAttribute('aria-hidden', 'true'); }); });
    $$('a', drawer).forEach(function (a) { a.addEventListener('click', function () { drawer.classList.remove('open'); }); });
    // favourites anywhere on the page
    $('#main').addEventListener('click', function (e) {
      var f = e.target.closest('[data-fav]');
      if (!f) return;
      e.preventDefault();
      var on = toggleFav(f.dataset.fav);
      $$('[data-fav="' + f.dataset.fav + '"]').forEach(function (b) {
        b.classList.toggle('on', on); b.setAttribute('aria-pressed', String(on));
        var label = t(on ? 'p.card.removeFromFavorites' : 'p.card.saveToFavorites');
        if ($('span', b)) $('span', b).textContent = label; else b.setAttribute('aria-label', label);
      });
    });
  }
  window.addEventListener('scroll', function () { var h = $('#hdr'); if (h) h.classList.toggle('scrolled', window.scrollY > 8); }, { passive: true });
  window.addEventListener('hashchange', function () {
    var ll = $('#lang-link'); if (ll) ll.setAttribute('href', langHref());
    render();
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      $$('[data-pop].open').forEach(function (w) { w.classList.remove('open'); $('.popover', w).hidden = true; });
      var d = $('#drawer'); if (d) d.classList.remove('open');
    }
  });
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  render();
})();
