/* ============================================================
   بين السطور — app.js
   ============================================================ */

// ============================================================
// DATA
// ============================================================

const COVER_COLORS = [
  '#5C2A0A,#A04520',
  '#0E2E24,#205040',
  '#2A1A0A,#5A3A14',
  '#3A1A0A,#6A3220',
  '#0A1E2E,#14405A',
  '#2A1028,#58245A',
];

const books = [
  { id:1,  title:"ثلاثية القاهرة",          author:"نجيب محفوظ",                  category:"رواية",   price:89,  oldPrice:110, rating:4.9, reviews:1247, pages:1200, year:1956, publisher:"دار الشروق",    lang:"عربي",   authorId:1, desc:"ثلاثية القاهرة هي أعظم أعمال نجيب محفوظ، تتألف من ثلاثة أجزاء: بين القصرين، وقصر الشوق، والسكرية. تتناول حياة عائلة مصرية عبر ثلاثة أجيال في فترة الاحتلال البريطاني." },
  { id:2,  title:"موسم الهجرة إلى الشمال",  author:"الطيب صالح",                   category:"رواية",   price:65,  oldPrice:null, rating:4.8, reviews:892,  pages:200,  year:1966, publisher:"دار العودة",    lang:"عربي",   authorId:2, desc:"رواية تعدّ من أعظم الروايات العربية في القرن العشرين، تتناول صراع الهوية والثقافة بين الشرق والغرب." },
  { id:3,  title:"مئة عام من العزلة",        author:"غابرييل غارسيا ماركيز",        category:"رواية",   price:72,  oldPrice:95,  rating:4.7, reviews:2341, pages:422,  year:1967, publisher:"دار المدى",     lang:"مترجم",  authorId:3, desc:"رواية الواقعية السحرية الأشهر في التاريخ، تحكي قصة عائلة بوينديا عبر سبعة أجيال في قرية ماكوندو الخيالية." },
  { id:4,  title:"الأمير الصغير",            author:"أنطوان دو سانت إكزوبيري",     category:"رواية",   price:45,  oldPrice:null, rating:4.9, reviews:5621, pages:96,   year:1943, publisher:"دار الفكر",    lang:"مترجم",  authorId:4, desc:"قصة شاعرية فلسفية خلّدها التاريخ، تحكي عن أمير صغير يزور الأرض ويتعلم دروساً عن الحياة والحب والصداقة." },
  { id:5,  title:"جريمة ودستويفسكي",         author:"فيودور دستويفسكي",             category:"فلسفة",   price:78,  oldPrice:null, rating:4.6, reviews:1089, pages:548,  year:1866, publisher:"دار الرواق",   lang:"مترجم",  authorId:5, desc:"رواية فلسفية تدور حول طالب جامعي وكيف تتفكك نفسيته تدريجياً تحت وطأة الذنب." },
  { id:6,  title:"ألف شمس مشرقة",           author:"خالد حسيني",                   category:"رواية",   price:68,  oldPrice:80,  rating:4.8, reviews:3200, pages:372,  year:2007, publisher:"دار الساقي",   lang:"مترجم",  authorId:6, desc:"رواية مؤثرة عن حياة امرأتين أفغانيتين تجمعهما الظروف القاسية وتوحّدهما علاقة قوية تتحدى الزمن والحرب." },
  { id:7,  title:"فن الحرب",                 author:"سون تزو",                     category:"تاريخ",   price:55,  oldPrice:null, rating:4.7, reviews:765,  pages:152,  year:500,  publisher:"بيت الحكمة",  lang:"مترجم",  authorId:7, desc:"أقدم وأشهر كتاب عسكري في التاريخ، كُتب قبل 2500 عام ولا يزال مرجعاً أساسياً في الإستراتيجية والقيادة." },
  { id:8,  title:"المتنبي - حياته وشعره",    author:"طه حسين",                     category:"شعر",     price:58,  oldPrice:null, rating:4.5, reviews:445,  pages:280,  year:1950, publisher:"دار المعارف",  lang:"عربي",   authorId:1, desc:"دراسة شاملة وعميقة في حياة أعظم شعراء العربية أبي الطيب المتنبي وتحليل شعره العذب." },
  { id:9,  title:"الخيميائي",                author:"باولو كويلو",                  category:"رواية",   price:62,  oldPrice:75,  rating:4.6, reviews:4100, pages:208,  year:1988, publisher:"دار الفرقد",  lang:"مترجم",  authorId:8, desc:"رواية ملهمة تحكي قصة راعي أغنام أندلسي يسافر نحو أحلامه ويتعلم في طريقه أسرار الكون والروح." },
  { id:10, title:"عزازيل",                   author:"يوسف زيدان",                  category:"تاريخ",   price:85,  oldPrice:null, rating:4.7, reviews:678,  pages:384,  year:2008, publisher:"دار الشروق",   lang:"عربي",   authorId:9, desc:"رواية تاريخية مثيرة تتخيل حياة راهب مصري في القرن الخامس الميلادي وصراعاته الروحية والفكرية." },
  { id:11, title:"نظرية كل شيء",            author:"ستيفن هوكينج",                 category:"علوم",    price:90,  oldPrice:120, rating:4.8, reviews:1560, pages:224,  year:1988, publisher:"دار العلم",    lang:"مترجم",  authorId:10, desc:"استكشاف رائع لأصول الكون ومستقبله من أعظم عقول الفيزياء النظرية في العصر الحديث." },
  { id:12, title:"رحلة ابن بطوطة",          author:"ابن بطوطة",                   category:"تاريخ",   price:75,  oldPrice:null, rating:4.9, reviews:892,  pages:720,  year:1355, publisher:"مؤسسة هنداوي", lang:"عربي",   authorId:11, desc:"رحلة الرحّالة العظيم ابن بطوطة حول العالم في القرن الرابع عشر." },
];

const authors = [
  { id:1,  name:"نجيب محفوظ",     initial:"ن", nationality:"مصر",             born:"1911", died:"2006", bio:"روائي مصري عملاق، حصل على جائزة نوبل في الأدب عام 1988 ليكون أول أديب عربي يحقق هذا الإنجاز. تضم أعماله أكثر من خمسين رواية وعشرات المجموعات القصصية.",      awards:["جائزة نوبل في الأدب 1988","جائزة الدولة التقديرية","وسام الجمهورية"],   books:52,  followers:"520K", rating:4.9 },
  { id:2,  name:"الطيب صالح",     initial:"ط", nationality:"السودان",         born:"1929", died:"2009", bio:"روائي سوداني عبقري، يُعدّ صاحب أعظم رواية عربية في القرن العشرين وفق استطلاع اليونسكو. تناولت أعماله إشكاليات الهوية والاغتراب بأسلوب شعري فريد.",      awards:["لقب أعظم رواية عربية من اليونسكو","جائزة الشيخ زايد للكتاب"],          books:18,  followers:"180K", rating:4.8 },
  { id:3,  name:"يوسف إدريس",     initial:"ي", nationality:"مصر",             born:"1927", died:"1991", bio:"طبيب وأديب مصري بارع، يُلقّب بـ«تشيخوف العرب» لبراعته في فن القصة القصيرة. كتب بقلمه عن الطبقات الشعبية المصرية بواقعية مؤثرة.",                          awards:["جائزة الدولة التقديرية في الأدب","جائزة قلادة النيل"],                  books:24,  followers:"95K",  rating:4.6 },
  { id:4,  name:"غادة السمان",    initial:"غ", nationality:"سوريا",           born:"1942", died:null,   bio:"روائية وصحفية وشاعرة سورية، من رائدات الأدب النسوي العربي الحديث. تتميز كتاباتها بجرأة فكرية نادرة في تناول قضايا المرأة والحب والحرية.",               awards:["جائزة الكاتب العربي المتميز","تكريمات دولية عديدة"],                    books:31,  followers:"140K", rating:4.7 },
  { id:5,  name:"أحمد مطر",       initial:"أ", nationality:"العراق",          born:"1954", died:null,   bio:"شاعر عراقي ساخر ومعارض، اشتُهر بـ«اللافتات» — سلسلة قصائد قصيرة تنتقد الاستبداد والظلم بأسلوب لاذع ومقتضب.",                                              awards:["رمز المعارضة الشعرية العربية"],                                          books:15,  followers:"320K", rating:4.8 },
  { id:6,  name:"رجاء عالم",      initial:"ر", nationality:"السعودية",        born:"1956", died:null,   bio:"روائية سعودية مبدعة، حاصلة على جائزة البوكر العربية مرتين. كتاباتها تمزج بين الموروث الثقافي الحجازي والخيال الخصب.",                                    awards:["جائزة البوكر العربية 2011","جائزة البوكر العربية 2017"],                 books:12,  followers:"88K",  rating:4.7 },
  { id:7,  name:"سون تزو",        initial:"س", nationality:"الصين",           born:"544 ق.م", died:"496 ق.م", bio:"فيلسوف وقائد عسكري صيني، مؤلف «فن الحرب» أقدم الكتب الاستراتيجية في التاريخ والأكثر قراءةً حتى اليوم.",                                       awards:["أحد أعظم العقول الاستراتيجية في التاريخ"],                              books:3,   followers:"500K", rating:4.7 },
  { id:8,  name:"باولو كويلو",    initial:"ب", nationality:"البرازيل",        born:"1947", died:null,   bio:"روائي برازيلي يُعدّ من الأكثر مبيعاً في تاريخ الأدب العالمي. روايته «الخيميائي» وحدها بيعت أكثر من 150 مليون نسخة.",                                   awards:["جائزة الكريستال من المنتدى الاقتصادي العالمي"],                          books:28,  followers:"2.5M", rating:4.6 },
  { id:9,  name:"يوسف زيدان",     initial:"ي", nationality:"مصر",             born:"1958", died:null,   bio:"روائي ومفكر مصري متخصص في التراث العربي والإسلامي. حاصل على جائزة البوكر العربية عن روايته «عزازيل».",                                                   awards:["جائزة البوكر العربية 2009"],                                             books:20,  followers:"210K", rating:4.7 },
  { id:10, name:"ستيفن هوكينج",   initial:"س", nationality:"المملكة المتحدة", born:"1942", died:"2018", bio:"عالم فيزياء نظرية بريطاني، من أعظم العقول العلمية في تاريخ الإنسانية.",                                                                                   awards:["ميدالية الحرية الرئاسية","جائزة الفيزياء الأساسية"],                    books:15,  followers:"1.2M", rating:4.8 },
  { id:11, name:"ابن بطوطة",      initial:"ب", nationality:"المغرب",          born:"1304", died:"1368", bio:"رحّالة ومستكشف مغربي، قطع أكثر من 120,000 كيلومتر حول العالم في رحلاته الأسطورية.",                                                                          awards:["أعظم رحّالة في التاريخ"],                                                books:1,   followers:"—",    rating:4.9 },
];

const quizData = [
  { q:"ما الذي يستهويك أكثر في القراءة؟",      opts:["الغوص في عوالم خيالية بعيدة","فهم النفس البشرية وتعقيداتها","اكتساب معارف وحقائق جديدة","الاستمتاع بجمال اللغة وإيقاعها"] },
  { q:"كيف تصف مزاجك القرائي في الغالب؟",     opts:["باحث عن الإثارة والمغامرة","محب للتأمل والهدوء الداخلي","فضولي ومحب للتعلم المستمر","عاشق للجماليات والفن"] },
  { q:"ما البيئة المثالية للقراءة؟",            opts:["مقهى صاخب ومليء بالحياة","غرفة هادئة ومضاءة بالشموع","مكتبة محاطة بالكتب","حديقة تحت ضوء الشمس"] },
  { q:"ما الذي تبحث عنه في نهاية الكتاب؟",    opts:["نهاية مفاجئة تقلب كل شيء","أسئلة تدفعك للتفكير العميق","معلومات يمكنك تطبيقها في حياتك","شعور بالدفء والسكينة"] },
  { q:"كتابك المثالي يجب أن يكون...",           opts:["رحلة ملحمية شيّقة لا تنتهي","مرآة تعكس مشاعرك الداخلية","مرجعاً موثوقاً يُثري معرفتك","تحفة أدبية لا تُنسى"] },
];

const quizResults = [
  { type:"القارئ المغامر",  desc:"تحب الروايات والقصص الملحمية التي تنقلك إلى عوالم أخرى.",                                               books:[1,3,9]  },
  { type:"القارئ الفيلسوف", desc:"تميل للكتب العميقة التي تطرح أسئلة وجودية وتحرّك مشاعرك.",                                             books:[2,5,8]  },
  { type:"القارئ المعرفي",  desc:"تعشق اكتساب المعرفة. الكتب بالنسبة لك أداة تطوير ذاتي ونافذة على عوالم العلم والتاريخ.",               books:[7,11,12] },
  { type:"القارئ الجمالي",  desc:"تقدّر جمال اللغة والأسلوب الأدبي. أنت قارئ ذواق يجد المتعة في الكلمات الجميلة والصور الشعرية.",       books:[4,6,10] },
];

const plans = [
  {
    id:'single', icon:'📖', name:'كتاب واحد', badge:null,
    monthlyPrice:29, yearlyPrice:29, color:'var(--sage)', featured:false,
    desc:'اشترِ كتاباً واحداً واقرأه أونلاين أو حمّله للقراءة أوفلاين',
    features:['قراءة كتاب واحد أونلاين','تحميل للقراءة أوفلاين','تمييز وملاحظات','دعم عبر البريد'],
  },
  {
    id:'monthly', icon:'🌙', name:'الباقة الشهرية', badge:'الأكثر شيوعاً',
    monthlyPrice:79, yearlyPrice:59, color:'var(--ember)', featured:true,
    desc:'قراءة غير محدودة من مكتبتنا الكاملة مع ميزات متقدمة للقراء النشطين',
    features:['قراءة غير محدودة','تحميل حتى 10 كتب','توصيات بالذكاء الاصطناعي','اختبارات القراءة','مجتمع القراء','دعم فوري'],
  },
  {
    id:'yearly', icon:'⭐', name:'الباقة السنوية', badge:'وفّر 30%',
    monthlyPrice:55, yearlyPrice:45, color:'var(--gold)', featured:false,
    desc:'كل مزايا الباقة الشهرية بسعر أقل مع امتيازات حصرية للمشتركين السنويين',
    features:['كل مزايا الشهري','خصم 30% على الكتب المطبوعة','وصول مبكر للإصدارات','قراءة مع الأسرة (شخصين)','شهادة القارئ المميز','دعم أولوية 24/7'],
  },
  {
    id:'premium', icon:'👑', name:'بريميوم', badge:'للعائلة',
    monthlyPrice:129, yearlyPrice:99, color:'#B47AB0', featured:false,
    desc:'تجربة قراءة فاخرة كاملة للعائلة — حتى 5 حسابات بمزايا لا محدودة',
    features:['5 حسابات عائلية','قراءة غير محدودة للجميع','كتب أطفال ومصورة حصرية','جلسات مناقشة افتراضية','استشارة أدبية شخصية','هدية ترحيب مطبوعة','كل مزايا السنوي'],
  },
];

const comparisonFeatures = [
  ['القراءة أونلاين',       '✓',          '✓',          '✓',           '✓'],
  ['التحميل أوفلاين',       'كتاب واحد', 'حتى 10',    'غير محدود',   'غير محدود'],
  ['عدد الكتب المتاحة',     '1 كتاب',    'غير محدود', 'غير محدود',   'غير محدود'],
  ['التوصيات الذكية',       '—',          '✓',          '✓',           '✓'],
  ['خصم الكتب المطبوعة',    '—',          '—',          '30%',         '35%'],
  ['عدد الحسابات',          '1',          '1',          '2',           '5'],
  ['كتب الأطفال الحصرية',   '—',          '—',          '—',           '✓'],
  ['الدعم الفني',           'بريد',      'فوري',      'أولوية',      '24/7 خاص'],
  ['التجربة المجانية',      '7 أيام',    '7 أيام',    '7 أيام',      '7 أيام'],
];

const faqs = [
  { q:'هل يمكنني إلغاء اشتراكي في أي وقت؟',    a:'نعم، يمكنك إلغاء الاشتراك في أي وقت من إعدادات حسابك. لن يتم خصم أي رسوم بعد تاريخ الإلغاء.' },
  { q:'ما الفرق بين القراءة أونلاين والتحميل؟',  a:'القراءة أونلاين تتطلب اتصالاً بالإنترنت، أما التحميل فيتيح لك قراءة الكتاب دون إنترنت عبر تطبيقنا.' },
  { q:'كيف تعمل التجربة المجانية؟',              a:'ستحصل على 7 أيام مجانية كاملة عند التسجيل لأي باقة. لن يتم خصم أي رسوم حتى نهاية فترة التجربة.' },
  { q:'هل يمكنني تغيير باقتي لاحقاً؟',          a:'بالطبع! يمكنك الترقية أو التخفيض في أي وقت.' },
  { q:'هل الكتب العربية متاحة بالكامل؟',         a:'نعم، مكتبتنا تضم أكثر من 12,000 كتاب باللغة العربية والمترجمة إليها، وتتوسع باستمرار.' },
];

const authorQuotes = {
  1: "الكتابة هي صوت الصمت — أن تقول ما لا تستطيع أن تتفوه به.",
  2: "الإنسان غريب في كل مكان، حتى في وطنه.",
  3: "القصة القصيرة لوحة فنية يرسمها الأديب بضربات دقيقة.",
  5: "لا تسألوني عن قصيدة — اسألوا الجلاد.",
  8: "عندما تريد شيئاً بكل قوة، يتحالف الكون كله لمساعدتك.",
  10:"الذكاء قدرتك على التكيف مع التغيير.",
  11:"السفر هو الذي يُعلّمك ما لا تستطيع الكتب أن تعلمه.",
};

// ============================================================
// STATE
// ============================================================

let cart          = [];
let currentBookId = null;
let billingMode   = 'monthly';
let quizStep      = 0;
let quizAnswers   = [];

// ============================================================
// HELPERS
// ============================================================

function coverColors(id) {
  const [c1, c2] = COVER_COLORS[(id - 1) % 6].split(',');
  return { c1, c2 };
}

function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 2800);
}

function toggleMobileMenu() { document.getElementById('mobileMenu').classList.toggle('open'); }
function closeMobile()       { document.getElementById('mobileMenu').classList.remove('open'); }
function togglePass()        { const p = document.getElementById('passInput'); p.type = p.type === 'password' ? 'text' : 'password'; }
function switchAuth(tab)     { document.getElementById('loginTab').style.display = tab === 'login' ? 'block' : 'none'; document.getElementById('signupTab').style.display = tab === 'signup' ? 'block' : 'none'; }
function submitReview()      { showToast('✓ تم نشر مراجعتك بنجاح!'); }
window.addEventListener('resize', () => { if (window.innerWidth > 768) closeMobile(); });

// ============================================================
// NAVIGATION
// ============================================================

const pageInits = {
  home:          initHome,
  store:         initStore,
  latest:        initLatest,
  quiz:          initQuiz,
  authors:       initAuthors,
  categories:    initCategoryPage,
  profile:       initProfilePage,
  reviews:       initReviewsPage,
  search:        initSearch,
  cart:          renderCart,
  subscriptions: initSubscriptions,
};

function showPage(page) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  const el = document.getElementById(`page-${page}`);
  if (el) el.classList.add('active');

  document.querySelectorAll('.nav-links a').forEach(a => {
    a.classList.toggle('active', a.id === `nav-${page}`);
  });

  window.scrollTo({ top: 0, behavior: 'smooth' });
  if (pageInits[page]) pageInits[page]();
}

// ============================================================
// BOOK CARD
// ============================================================

function createBookCard(book) {
  const { c1, c2 } = coverColors(book.id);
  const stars = '★'.repeat(Math.floor(book.rating)) + '☆'.repeat(5 - Math.floor(book.rating));

  return `
    <div class="book-card" onclick="openBookModal(${book.id})">
      <div class="book-card-img">
        <div class="book-cover-placeholder" style="background:linear-gradient(160deg,${c1},${c2})">
          <div class="book-spine"></div>
          <div class="book-cover-title">${book.title}</div>
          <div class="book-cover-author">${book.author}</div>
          <div class="book-decor"></div>
        </div>
      </div>
      <div class="book-card-body">
        <div class="book-title">${book.title}</div>
        <div class="book-author">${book.author}</div>
        <div><span class="tag">${book.category}</span></div>
        <div class="stars book-stars">${stars} <span class="book-reviews">(${book.reviews})</span></div>
      </div>
      <div class="book-card-footer">
        <div>
          <span class="price">${book.price} ر.س</span>
          ${book.oldPrice ? `<span class="old-price">${book.oldPrice}</span>` : ''}
        </div>
        <button class="btn btn-primary btn-sm" onclick="event.stopPropagation(); addToCart(${book.id})">+ السلة</button>
      </div>
    </div>`;
}

// ============================================================
// HOME
// ============================================================

function initHome() {
  renderHeroBooks();
  renderCarousel();
}

function renderHeroBooks() {
  const container = document.getElementById('heroBooks');
  if (!container) return;
  const miniBooks = [
    { title:'أجنحة الليل',    w:88,  h:128, colors:'#5C2A0A,#A04520', mb:0  },
    { title:'خمسة وعشرون',   w:78,  h:116, colors:'#0A1E2E,#14405A', mb:14 },
    { title:'نهاية اللعبة',   w:98,  h:140, colors:'#2A1028,#58245A', mb:0  },
  ];
  container.innerHTML = miniBooks.map(b => `
    <div class="mini-book" style="width:${b.w}px;height:${b.h}px;background:linear-gradient(160deg,${b.colors});${b.mb ? `margin-bottom:${b.mb}px` : ''};display:flex;align-items:center;justify-content:center;font-family:var(--ff-d);color:rgba(255,255,255,0.88);font-size:0.73rem;padding:10px;text-align:center;">
      ${b.title}
    </div>`).join('');
}

function renderCarousel() {
  const track = document.getElementById('carousel-featured');
  if (!track) return;
  track.innerHTML = books.slice(0, 8).map(b => {
    const { c1, c2 } = coverColors(b.id);
    return `
      <div class="carousel-book" onclick="openBookModal(${b.id})">
        <div class="carousel-book-cover" style="background:linear-gradient(160deg,${c1},${c2})">
          <div class="carousel-book-line"></div>
          <div class="carousel-book-inner">
            <div class="carousel-book-title-text">${b.title}</div>
            <div class="carousel-book-author-text">${b.author}</div>
          </div>
          <div class="carousel-book-decoration"></div>
        </div>
        <div class="carousel-book-info">
          <div class="carousel-book-name">${b.title}</div>
          <div class="carousel-book-writer">${b.author}</div>
          <div class="carousel-book-meta">
            <span class="carousel-book-price">${b.price} ر.س</span>
            <span class="carousel-book-rating">★ ${b.rating}</span>
          </div>
        </div>
      </div>`;
  }).join('');
}

// ============================================================
// STORE
// ============================================================

function initStore() {
  document.getElementById('storeGrid').innerHTML = books.map(b => createBookCard(b)).join('');
}

function filterStoreByCategory(btn, cat) {
  document.querySelectorAll('#page-store .cat-pill').forEach(p => p.classList.remove('active'));
  btn.classList.add('active');
  const list = cat === 'all' ? books : books.filter(b => b.category === cat);
  document.getElementById('storeGrid').innerHTML = list.map(b => createBookCard(b)).join('');
}

function sortBooks(val) {
  let sorted = [...books];
  if (val === 'price-asc')  sorted.sort((a, b) => a.price  - b.price);
  if (val === 'price-desc') sorted.sort((a, b) => b.price  - a.price);
  if (val === 'rating')     sorted.sort((a, b) => b.rating - a.rating);
  if (val === 'newest')     sorted.sort((a, b) => b.id     - a.id);
  document.getElementById('storeGrid').innerHTML = sorted.map(b => createBookCard(b)).join('');
}

function loadMoreBooks() {
  const grid  = document.getElementById('storeGrid');
  const extra = books.slice(0, 4).map(b => ({ ...b, id: b.id + 100 }));
  extra.forEach(b => grid.insertAdjacentHTML('beforeend', createBookCard(b)));
  showToast('✓ تم تحميل المزيد من الكتب');
}

// ============================================================
// LATEST
// ============================================================

function initLatest() {
  document.getElementById('latestGrid').innerHTML =
    [...books].sort((a, b) => b.id - a.id).map(b => createBookCard(b)).join('');
}

// ============================================================
// CAROUSEL
// ============================================================

const carouselPos = {};

function slide(id, dir) {
  const track = document.getElementById(`carousel-${id}`);
  if (!track || !track.children.length) return;
  const itemW = track.children[0].offsetWidth + 18;
  carouselPos[id] = (carouselPos[id] || 0) + dir;
  carouselPos[id] = Math.max(0, Math.min(carouselPos[id], track.children.length - 4));
  track.style.transform = `translateX(${carouselPos[id] * itemW}px)`;
}

// ============================================================
// BOOK MODAL
// ============================================================

function openBookModal(id) {
  const book = books.find(b => b.id === id);
  if (!book) return;
  currentBookId = id;
  const { c1, c2 } = coverColors(id);

  document.getElementById('modalCover').innerHTML = `
    <div style="width:100%;height:100%;background:linear-gradient(160deg,${c1},${c2});display:flex;flex-direction:column;align-items:center;justify-content:center;padding:20px;position:relative">
      <div style="position:absolute;right:0;top:0;bottom:0;width:8px;background:rgba(0,0,0,0.3)"></div>
      <div style="font-family:var(--ff-d);color:rgba(255,255,255,0.95);font-size:1.2rem;text-align:center;line-height:1.5">${book.title}</div>
      <div style="color:rgba(255,255,255,0.6);font-size:0.8rem;margin-top:10px">${book.author}</div>
    </div>`;

  document.getElementById('modalTitle').textContent     = book.title;
  document.getElementById('modalBookTitle').textContent = book.title;
  document.getElementById('modalAuthorName').textContent= `بقلم: ${book.author}`;
  document.getElementById('modalCategory').textContent  = book.category;
  document.getElementById('modalPrice').textContent     = `${book.price} ر.س`;
  document.getElementById('modalOldPrice').textContent  = book.oldPrice ? `${book.oldPrice} ر.س` : '';
  document.getElementById('modalStars').textContent     = '★'.repeat(Math.floor(book.rating));
  document.getElementById('modalRatingCount').textContent = `${book.rating} (${book.reviews} مراجعة)`;
  document.getElementById('modalDesc').textContent      = book.desc;
  document.getElementById('modalPublisher').textContent = book.publisher;
  document.getElementById('modalYear').textContent      = book.year;
  document.getElementById('modalPages').textContent     = `${book.pages} صفحة`;
  document.getElementById('modalLang').textContent      = book.lang;

  const colors = ['var(--ember)', 'var(--sage)', 'var(--gold)'];
  const reviews = [
    { name:"أحمد م.", color:0, stars:5, text:"كتاب استثنائي ولا يُنسى" },
    { name:"سمر ع.",  color:1, stars:4, text:"أسلوب جميل وقصة شيقة"   },
  ];
  document.getElementById('modalReviews').innerHTML = reviews.map(r => `
    <div style="display:flex;gap:10px;align-items:flex-start;margin-bottom:12px">
      <div style="width:32px;height:32px;border-radius:50%;background:${colors[r.color]};display:flex;align-items:center;justify-content:center;color:${r.color===2?'var(--bg)':'#fff'};font-size:0.76rem;flex-shrink:0">${r.name[0]}</div>
      <div>
        <div style="font-size:0.83rem;font-weight:500;color:var(--cream)">${r.name}</div>
        <div style="color:var(--gold);font-size:0.76rem">${'★'.repeat(r.stars)}</div>
        <div style="font-size:0.83rem;color:var(--cream-2);margin-top:2px">${r.text}</div>
      </div>
    </div>`).join('');

  document.getElementById('bookModal').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  document.getElementById('bookModal').classList.remove('open');
  document.body.style.overflow = '';
}

function addToCartFromModal() {
  if (currentBookId) addToCart(currentBookId);
}

document.getElementById('bookModal').addEventListener('click', function (e) {
  if (e.target === this) closeModal();
});

// ============================================================
// CART
// ============================================================

function addToCart(bookId) {
  const book = books.find(b => b.id === bookId);
  if (!book) return;
  const existing = cart.find(c => c.id === bookId);
  existing ? existing.qty++ : cart.push({ ...book, qty: 1 });
  updateCartBadge();
  showToast(`✓ تمت إضافة "${book.title}" إلى السلة`);
}

function updateCartBadge() {
  document.getElementById('cartBadge').textContent = cart.reduce((s, i) => s + i.qty, 0);
}

function renderCart() {
  const container = document.getElementById('cartItems');
  if (!cart.length) {
    container.innerHTML = `
      <div class="empty-state">
        <div class="empty-state-icon">🛒</div>
        <p>سلتك فارغة!</p>
        <button class="btn btn-primary" style="margin-top:16px" onclick="showPage('store')">تصفح المكتبة</button>
      </div>`;
  } else {
    container.innerHTML = cart.map(item => {
      const { c1, c2 } = coverColors(item.id);
      return `
        <div class="cart-item">
          <div class="cart-item-img" style="background:linear-gradient(160deg,${c1},${c2})">
            <div style="font-family:var(--ff-d);color:rgba(255,255,255,0.9);font-size:0.66rem;text-align:center;padding:6px;line-height:1.4">${item.title}</div>
          </div>
          <div style="flex:1">
            <div class="cart-item-title">${item.title}</div>
            <div class="cart-item-author">${item.author}</div>
            <div class="cart-qty">
              <button class="qty-btn" onclick="changeQty(${item.id},-1)">−</button>
              <span style="font-size:0.93rem;font-weight:500;min-width:20px;text-align:center;color:var(--cream)">${item.qty}</span>
              <button class="qty-btn" onclick="changeQty(${item.id},1)">+</button>
            </div>
          </div>
          <div class="cart-item-price-col">
            <div class="price">${item.price * item.qty} ر.س</div>
            <button class="cart-remove" onclick="removeFromCart(${item.id})">إزالة ×</button>
          </div>
        </div>`;
    }).join('');
  }
  updateCartSummary();
}

function changeQty(id, delta) {
  const item = cart.find(c => c.id === id);
  if (!item) return;
  item.qty = Math.max(0, item.qty + delta);
  if (!item.qty) cart = cart.filter(c => c.id !== id);
  updateCartBadge();
  renderCart();
}

function removeFromCart(id) {
  cart = cart.filter(c => c.id !== id);
  updateCartBadge();
  renderCart();
}

function updateCartSummary() {
  const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const tax      = Math.round(subtotal * 0.15);
  document.getElementById('cartSubtotal').textContent = `${subtotal} ر.س`;
  document.getElementById('cartTax').textContent      = `${tax} ر.س`;
  document.getElementById('cartTotal').textContent    = `${subtotal + tax} ر.س`;
}

function showCheckout() {
  if (!cart.length) { showToast('⚠️ سلتك فارغة'); return; }
  showToast('🔒 جارٍ الانتقال إلى صفحة الدفع الآمنة...');
}

// ============================================================
// QUIZ
// ============================================================

function initQuiz() {
  quizStep = 0;
  quizAnswers = [];
  renderQuizStep();
}

function renderQuizStep() {
  const container = document.getElementById('quizContainer');
  if (quizStep >= quizData.length) { showQuizResult(); return; }
  const q   = quizData[quizStep];
  const pct = (quizStep / quizData.length) * 100;

  container.innerHTML = `
    <div class="quiz-progress"><div class="quiz-progress-fill" style="width:${pct}%"></div></div>
    <p class="quiz-step-label">سؤال ${quizStep + 1} من ${quizData.length}</p>
    <div class="quiz-question">${q.q}</div>
    <div class="quiz-options">
      ${q.opts.map((o, i) => `<button class="quiz-opt" onclick="selectQuizAnswer(${i})">${o}</button>`).join('')}
    </div>`;
}

function selectQuizAnswer(idx) {
  document.querySelectorAll('.quiz-opt').forEach((b, i) => b.classList.toggle('selected', i === idx));
  quizAnswers.push(idx);
  setTimeout(() => { quizStep++; renderQuizStep(); }, 300);
}

function showQuizResult() {
  const result   = quizResults[quizAnswers[2] % 4];
  const recBooks = result.books.map(id => books.find(b => b.id === id)).filter(Boolean);

  document.getElementById('quizContainer').innerHTML = `
    <div style="text-align:center;margin-bottom:32px">
      <div style="font-size:3rem;margin-bottom:12px">🎉</div>
      <div style="font-family:var(--ff-d);font-size:1.8rem;color:var(--gold);margin-bottom:8px">أنت "${result.type}"</div>
      <p style="color:var(--cream-3);line-height:1.85;max-width:440px;margin:0 auto">${result.desc}</p>
    </div>
    <div style="background:var(--bg-3);border-radius:14px;padding:20px;margin-bottom:24px;border:1px solid var(--border)">
      <p style="font-size:0.85rem;font-weight:500;color:var(--cream-2);margin-bottom:16px">كتبنا المقترحة لك:</p>
      <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:12px">
        ${recBooks.map(b => {
          const { c1, c2 } = coverColors(b.id);
          return `
            <div onclick="openBookModal(${b.id})" style="cursor:pointer;text-align:center">
              <div style="background:linear-gradient(160deg,${c1},${c2});border-radius:10px;height:110px;display:flex;align-items:center;justify-content:center;padding:12px;margin-bottom:8px">
                <div style="font-family:var(--ff-d);color:rgba(255,255,255,0.9);font-size:0.76rem;line-height:1.4">${b.title}</div>
              </div>
              <div style="font-size:0.78rem;font-weight:500;color:var(--cream)">${b.title}</div>
              <div style="font-size:0.73rem;color:var(--gold)">${b.price} ر.س</div>
            </div>`;
        }).join('')}
      </div>
    </div>
    <div style="display:flex;gap:12px;justify-content:center">
      <button class="btn btn-primary"  onclick="showPage('store')">تصفح المكتبة ←</button>
      <button class="btn btn-outline" onclick="initQuiz()">إعادة الاختبار</button>
    </div>`;
}

// ============================================================
// AUTHORS
// ============================================================

function initAuthors() {
  const grid = document.getElementById('authorsGrid');
  if (!grid) return;
  grid.innerHTML = authors.map((a, i) => {
    const { c1, c2 } = coverColors(i + 1);
    const shortBio   = a.bio.length > 100 ? a.bio.slice(0, 100) + '...' : a.bio;
    return `
      <div onclick="openAuthorDetail(${a.id})"
        style="background:var(--bg-2);border-radius:18px;padding:28px;border:1px solid var(--border);cursor:pointer;transition:all 0.3s"
        onmouseenter="this.style.transform='translateY(-4px)';this.style.boxShadow='0 12px 40px rgba(0,0,0,0.5)';this.style.borderColor='rgba(201,165,90,0.2)'"
        onmouseleave="this.style.transform='translateY(0)';this.style.boxShadow='none';this.style.borderColor='var(--border)'">
        <div style="width:72px;height:72px;border-radius:50%;background:linear-gradient(135deg,${c1},${c2});display:flex;align-items:center;justify-content:center;font-family:var(--ff-d);font-size:1.9rem;color:#fff;margin:0 auto 14px">${a.initial}</div>
        <div style="font-family:var(--ff-d);font-size:1.05rem;margin-bottom:4px;text-align:center;color:var(--cream)">${a.name}</div>
        <div style="font-size:0.76rem;color:var(--ember);text-align:center;margin-bottom:10px">🌍 ${a.nationality} · ${a.born}</div>
        <div style="font-size:0.78rem;color:var(--cream-3);margin-bottom:14px;line-height:1.7;text-align:center">${shortBio}</div>
        <div style="display:flex;justify-content:center;gap:8px;flex-wrap:wrap">
          <span class="tag">${a.books} كتاباً</span>
          ${a.awards?.length ? `<span style="background:var(--gold-pale);color:var(--gold);padding:4px 12px;border-radius:50px;font-size:0.7rem;border:1px solid rgba(201,165,90,0.2)">🏆 ${a.awards.length} جائزة</span>` : ''}
        </div>
      </div>`;
  }).join('');
}

function openAuthorDetail(id) {
  const a = authors.find(x => x.id === id);
  if (!a) return;
  renderAuthorDetailPage(a);
}

function openAuthorByName(name) {
  const a = authors.find(x => x.name === name);
  if (a) { openAuthorDetail(a.id); return; }
  renderAuthorDetailPage({ id:99, name, initial:name[0], nationality:"—", born:"—", died:null, bio:`${name} كاتب عالمي مرموق.`, awards:[], books:5, followers:"—", rating:4.5 });
}

function renderAuthorDetailPage(a) {
  const i = authors.findIndex(x => x.id === a.id);
  const { c1, c2 } = coverColors(Math.max(0, i) + 1);

  document.getElementById('authorAvatar').textContent    = a.initial;
  document.getElementById('authorAvatar').style.background = `linear-gradient(135deg,${c1},${c2})`;
  document.getElementById('authorName').textContent      = a.name;
  document.getElementById('authorBio').textContent       = a.bio;
  document.getElementById('authorQuote').textContent     = authorQuotes[a.id] || `${a.name} — أحد أعظم الأقلام العربية.`;

  document.getElementById('authorExtraInfo').innerHTML = `
    <span class="author-tag">🌍 ${a.nationality}</span>
    <span class="author-tag">📅 ${a.born}${a.died ? ' — ' + a.died : ''}</span>
    ${a.rating ? `<span class="author-tag">⭐ ${a.rating}</span>` : ''}`;

  document.getElementById('authorAwards').innerHTML = a.awards?.length ? `
    <div class="author-awards-section">
      <div class="author-awards-label">الجوائز والتكريمات</div>
      <div class="author-awards-list">
        ${a.awards.map(aw => `<span class="author-award-badge">🏆 ${aw}</span>`).join('')}
      </div>
    </div>` : '';

  document.getElementById('authorStats').innerHTML = `
    <div class="stat-box"><div class="stat-num">${a.books}</div><div class="stat-label">كتاباً</div></div>
    <div class="stat-box"><div class="stat-num">${a.rating || '—'}</div><div class="stat-label">تقييم</div></div>
    <div class="stat-box"><div class="stat-num">${a.followers || '—'}</div><div class="stat-label">متابع</div></div>`;

  const authorBooks = books.filter(b => b.authorId === a.id || b.author === a.name);
  document.getElementById('authorBooksGrid').innerHTML =
    (authorBooks.length ? authorBooks : books.slice(0, 4)).map(b => createBookCard(b)).join('');

  showPage('author-detail');
}

function filterAuthorBooks(btn, cat) {
  document.querySelectorAll('#page-author-detail .cat-pill').forEach(p => p.classList.remove('active'));
  btn.classList.add('active');
  const name        = document.getElementById('authorName').textContent;
  const currentAuthor = authors.find(a => a.name === name);
  const base = currentAuthor
    ? books.filter(b => b.authorId === currentAuthor.id || b.author === currentAuthor.name)
    : books.slice(0, 4);
  const filtered = cat === 'all' ? base : base.filter(b => b.category === cat);
  document.getElementById('authorBooksGrid').innerHTML = (filtered.length ? filtered : base).map(b => createBookCard(b)).join('');
}

// ============================================================
// CATEGORIES
// ============================================================

function initCategoryPage() { renderCatBooks('all'); }

function renderCatBooks(cat) {
  const list = cat === 'all' ? books : books.filter(b => b.category === cat);
  document.getElementById('catBooksGrid').innerHTML = list.map(b => createBookCard(b)).join('');
}

function filterCat(btn, cat) {
  document.querySelectorAll('#catFilterPills .cat-pill').forEach(p => p.classList.remove('active'));
  btn.classList.add('active');
  renderCatBooks(cat);
}

function filterCategory(cat) {
  document.querySelectorAll('#catFilterPills .cat-pill').forEach(p => {
    p.classList.toggle('active', p.textContent === cat || cat === 'all');
  });
  renderCatBooks(cat);
}

// ============================================================
// PROFILE
// ============================================================

function initProfilePage() { showProfileTab('library'); }

function switchProfileTab(el, tab) {
  document.querySelectorAll('.profile-tab').forEach(t => t.classList.remove('active'));
  el.classList.add('active');
  showProfileTab(tab);
}

function showProfileTab(tab) {
  const content = document.getElementById('profileTabContent');

  if (tab === 'library') {
    content.innerHTML = `<div class="library-grid">${books.slice(0, 8).map(b => {
      const { c1, c2 } = coverColors(b.id);
      return `
        <div onclick="openBookModal(${b.id})" style="cursor:pointer">
          <div style="background:linear-gradient(160deg,${c1},${c2});border-radius:10px;height:130px;display:flex;align-items:center;justify-content:center;padding:12px;text-align:center;position:relative;margin-bottom:8px;border:1px solid rgba(237,224,200,0.06)">
            <div class="book-spine" style="width:4px"></div>
            <div style="font-family:var(--ff-d);color:rgba(255,255,255,0.9);font-size:0.76rem;line-height:1.4">${b.title}</div>
          </div>
          <div style="font-size:0.8rem;font-weight:500;color:var(--cream);line-height:1.3">${b.title}</div>
          <div style="font-size:0.73rem;color:var(--cream-3)">${b.author}</div>
        </div>`;
    }).join('')}</div>`;

  } else if (tab === 'reading') {
    content.innerHTML = books.slice(0, 3).map(b => {
      const pct = Math.floor(Math.random() * 80 + 10);
      const { c1, c2 } = coverColors(b.id);
      return `
        <div class="reading-item">
          <div class="cart-item-img" style="background:linear-gradient(160deg,${c1},${c2})">
            <div style="font-family:var(--ff-d);color:rgba(255,255,255,0.9);font-size:0.7rem;text-align:center;padding:8px;line-height:1.4">${b.title}</div>
          </div>
          <div style="flex:1">
            <div class="reading-item-title">${b.title}</div>
            <div class="reading-item-author">${b.author}</div>
            <div class="reading-progress-bar"><div class="reading-progress-fill" style="width:${pct}%"></div></div>
            <div class="reading-pct">${pct}% مكتمل</div>
          </div>
          <button class="btn btn-outline btn-sm" onclick="showToast('📖 جارٍ فتح الكتاب...')">متابعة</button>
        </div>`;
    }).join('');

  } else if (tab === 'favorites') {
    content.innerHTML = `<div class="grid-2">${books.slice(0, 6).map(b => createBookCard(b)).join('')}</div>`;

  } else if (tab === 'reviews') {
    content.innerHTML = books.slice(0, 4).map(b => `
      <div style="background:var(--bg-2);border-radius:14px;padding:20px;border:1px solid var(--border);margin-bottom:12px;display:flex;gap:16px;align-items:flex-start">
        <div style="flex:1">
          <div style="font-weight:500;margin-bottom:4px;color:var(--cream)">${b.title}</div>
          <div class="stars" style="margin-bottom:8px">★★★★★</div>
          <div style="font-size:0.88rem;color:var(--cream-2);line-height:1.7">"كتاب رائع يستحق القراءة أكثر من مرة."</div>
          <div style="font-size:0.76rem;color:var(--cream-3);margin-top:8px">قبل 3 أيام</div>
        </div>
        <button class="btn btn-outline btn-sm" onclick="showToast('تعديل المراجعة')">تعديل</button>
      </div>`).join('');
  }
}

// ============================================================
// SEARCH
// ============================================================

function initSearch() {
  document.getElementById('searchResults').innerHTML = `
    <div class="empty-state">
      <div class="empty-state-icon">🔍</div>
      <p>ابدأ البحث للعثور على كتابك</p>
    </div>`;
}

function performSearch() {
  const q   = document.getElementById('searchInput').value.toLowerCase();
  const cat = document.getElementById('searchCat').value;
  if (!q && !cat) { initSearch(); return; }

  const results = books.filter(b => {
    const matchQ   = !q   || b.title.toLowerCase().includes(q) || b.author.toLowerCase().includes(q) || b.category.includes(q);
    const matchCat = !cat || b.category === cat;
    return matchQ && matchCat;
  });

  const container = document.getElementById('searchResults');
  if (!results.length) {
    container.innerHTML = `<div class="empty-state"><div class="empty-state-icon">😔</div><p>لم نجد نتائج مطابقة. جرّب كلمات مختلفة.</p></div>`;
    return;
  }
  container.innerHTML = `
    <p style="color:var(--cream-3);font-size:0.88rem;margin-bottom:20px">تم العثور على ${results.length} نتيجة</p>
    <div class="grid-2">${results.map(b => createBookCard(b)).join('')}</div>`;
}

// ============================================================
// REVIEWS
// ============================================================

function initReviewsPage() {
  const colors  = ['var(--ember)', 'var(--sage)', 'var(--gold)'];
  const reviews = [
    { name:"محمد العمري",   initial:"م", rating:5, text:"من أروع ما قرأت في حياتي. نجيب محفوظ عبقري حقيقي، الشخصيات حية جداً وكأنك تعيشها.",     date:"منذ أسبوع"   },
    { name:"فاطمة الزهراء", initial:"ف", rating:5, text:"الرواية تأخذك في رحلة عبر الزمن. أكلت أيامي الأسبوع كله وأنا أقرأها.",                  date:"منذ أسبوعين" },
    { name:"خالد الرشيد",   initial:"خ", rating:4, text:"أسلوب ماتع وقصة رائعة. ربما أطول قليلاً مما يلزم لكن المضمون يستحق كل صفحة.",            date:"منذ شهر"      },
  ];
  document.getElementById('reviewsList').innerHTML = reviews.map((r, i) => `
    <div style="background:var(--bg-2);border-radius:14px;padding:20px;border:1px solid var(--border);margin-bottom:12px">
      <div style="display:flex;align-items:center;gap:12px;margin-bottom:12px">
        <div style="width:40px;height:40px;border-radius:50%;background:${colors[i]};display:flex;align-items:center;justify-content:center;color:${i===2?'var(--bg)':'#fff'};font-weight:600">${r.initial}</div>
        <div>
          <div style="font-size:0.88rem;font-weight:500;color:var(--cream)">${r.name}</div>
          <div class="stars" style="font-size:0.83rem">${'★'.repeat(r.rating)}${'☆'.repeat(5 - r.rating)}</div>
        </div>
        <div style="margin-right:auto;font-size:0.76rem;color:var(--cream-3)">${r.date}</div>
      </div>
      <p style="font-size:0.88rem;line-height:1.85;color:var(--cream-2)">${r.text}</p>
      <div style="margin-top:12px">
        <button class="btn btn-sm" style="background:var(--bg-3);border:1px solid var(--border);color:var(--cream-2)" onclick="showToast('👍 تم')">👍 مفيد (12)</button>
      </div>
    </div>`).join('');
}

// ============================================================
// SUBSCRIPTIONS
// ============================================================

function initSubscriptions() {
  renderPlans();
  renderComparisonTable();
  renderFAQ();
}

function toggleBilling(mode) {
  billingMode = mode || (billingMode === 'monthly' ? 'yearly' : 'monthly');
  const dot = document.getElementById('billingDot');
  document.getElementById('toggleMonthly').style.opacity    = billingMode === 'monthly' ? '1' : '0.5';
  document.getElementById('toggleYearly').style.opacity     = billingMode === 'yearly'  ? '1' : '0.5';
  document.getElementById('toggleMonthly').style.fontWeight = billingMode === 'monthly' ? '600' : '400';
  document.getElementById('toggleYearly').style.fontWeight  = billingMode === 'yearly'  ? '600' : '400';
  if (dot) { dot.style.right = billingMode === 'monthly' ? '3px' : 'auto'; dot.style.left = billingMode === 'monthly' ? 'auto' : '3px'; }
  renderPlans();
}

function renderPlans() {
  const grid = document.getElementById('plansGrid');
  if (!grid) return;
  grid.innerHTML = plans.map(p => {
    const price      = billingMode === 'yearly' ? p.yearlyPrice : p.monthlyPrice;
    const saving     = (p.monthlyPrice - p.yearlyPrice) * 12;
    const yearlyTotal = p.yearlyPrice * 12;
    return `
      <div style="background:var(--bg-2);border-radius:20px;border:${p.featured ? '2px solid var(--ember)' : '1px solid var(--border)'};padding:30px 24px;position:relative;transition:transform 0.3s,box-shadow 0.3s;display:flex;flex-direction:column"
        onmouseenter="this.style.transform='translateY(-6px)';this.style.boxShadow='0 16px 50px rgba(0,0,0,0.6)'"
        onmouseleave="this.style.transform='translateY(0)';this.style.boxShadow='none'">
        ${p.badge ? `<div style="position:absolute;top:-14px;right:22px;background:${p.featured ? 'var(--ember)' : 'var(--gold)'};color:${p.featured ? '#fff' : 'var(--bg)'};font-size:0.73rem;padding:5px 14px;border-radius:50px;font-weight:600">${p.badge}</div>` : ''}
        <div style="font-size:1.9rem;margin-bottom:12px">${p.icon}</div>
        <div style="font-family:var(--ff-d);font-size:1.3rem;color:var(--cream);margin-bottom:8px">${p.name}</div>
        <p style="font-size:0.83rem;color:var(--cream-3);line-height:1.75;margin-bottom:20px">${p.desc}</p>
        <div style="margin-bottom:20px">
          <span style="font-size:2.3rem;font-weight:700;color:${p.color};font-family:var(--ff-d)">${price}</span>
          <span style="font-size:0.83rem;color:var(--cream-3)"> ر.س / شهر</span>
          ${billingMode === 'yearly' && saving > 0 ? `<div style="font-size:0.76rem;color:var(--sage);margin-top:4px">توفر ${saving} ر.س سنوياً</div>` : ''}
          ${billingMode === 'yearly' ? `<div style="font-size:0.76rem;color:var(--cream-3);margin-top:2px">يُفوتَر ${yearlyTotal} ر.س سنوياً</div>` : ''}
        </div>
        <ul style="list-style:none;display:flex;flex-direction:column;gap:10px;margin-bottom:26px;flex:1">
          ${p.features.map(f => `<li style="display:flex;gap:10px;align-items:center;font-size:0.85rem;color:var(--cream-2)"><span style="color:${p.color}">✓</span>${f}</li>`).join('')}
        </ul>
        <button onclick="showToast('🎉 جارٍ تفعيل باقة ${p.name}!'); setTimeout(()=>showPage('login'),1200)"
          style="width:100%;padding:13px;border-radius:50px;border:${p.featured ? 'none' : '2px solid ' + p.color};cursor:pointer;font-family:var(--ff-b);font-size:0.92rem;font-weight:500;transition:all 0.25s;background:${p.featured ? 'var(--ember)' : 'transparent'};color:${p.featured ? '#fff' : p.color}">
          ابدأ مجاناً لمدة 7 أيام →
        </button>
      </div>`;
  }).join('');
}

function renderComparisonTable() {
  const tbody = document.getElementById('comparisonTable');
  if (!tbody) return;
  tbody.innerHTML = comparisonFeatures.map((row, i) => `
    <tr style="background:${i % 2 === 0 ? 'var(--bg-3)' : 'var(--bg-2)'}">
      <td style="padding:14px 20px;font-size:0.88rem;font-weight:500;color:var(--cream-2)">${row[0]}</td>
      <td style="padding:14px 20px;text-align:center;font-size:0.85rem;color:${row[1]==='—'?'var(--cream-3)':row[1]==='✓'?'var(--sage)':'var(--cream-2)'}">${row[1]}</td>
      <td style="padding:14px 20px;text-align:center;font-size:0.85rem;background:rgba(196,96,46,0.06);color:${row[2]==='—'?'var(--cream-3)':row[2]==='✓'?'var(--ember)':'var(--cream-2)'};font-weight:${row[2]==='✓'?'600':'400'}">${row[2]}</td>
      <td style="padding:14px 20px;text-align:center;font-size:0.85rem;color:${row[3]==='—'?'var(--cream-3)':row[3]==='✓'?'var(--sage)':'var(--cream-2)'}">${row[3]}</td>
      <td style="padding:14px 20px;text-align:center;font-size:0.85rem;background:rgba(201,165,90,0.06);color:${row[4]==='—'?'var(--cream-3)':row[4]==='✓'?'var(--gold)':'var(--cream-2)'};font-weight:${row[4]==='✓'?'600':'400'}">${row[4]}</td>
    </tr>`).join('');
}

function renderFAQ() {
  const el = document.getElementById('faqList');
  if (!el) return;
  el.innerHTML = faqs.map((f, i) => `
    <div style="border-bottom:1px solid var(--border)" id="faq-${i}">
      <button onclick="toggleFAQ(${i})" style="width:100%;padding:18px 0;background:none;border:none;cursor:pointer;display:flex;justify-content:space-between;align-items:center;font-family:var(--ff-b);font-size:0.92rem;font-weight:500;color:var(--cream);text-align:right">
        <span>${f.q}</span>
        <span id="faqIcon-${i}" style="color:var(--gold);font-size:1.2rem;flex-shrink:0;margin-right:12px;transition:transform 0.25s">+</span>
      </button>
      <div id="faqBody-${i}" style="max-height:0;overflow:hidden;transition:max-height 0.3s ease">
        <p style="padding:0 0 18px;color:var(--cream-3);line-height:1.9;font-size:0.88rem">${f.a}</p>
      </div>
    </div>`).join('');
}

function toggleFAQ(i) {
  const body = document.getElementById(`faqBody-${i}`);
  const icon = document.getElementById(`faqIcon-${i}`);
  const isOpen = body.style.maxHeight !== '0px' && body.style.maxHeight !== '';
  document.querySelectorAll('[id^="faqBody-"]').forEach(b => b.style.maxHeight = '0px');
  document.querySelectorAll('[id^="faqIcon-"]').forEach(ic => { ic.textContent = '+'; });
  if (!isOpen) { body.style.maxHeight = '200px'; icon.textContent = '−'; }
}

// ============================================================
// INIT
// ============================================================

initHome();