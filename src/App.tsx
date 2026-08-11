import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import {
  Search,
  ShieldCheck,
  Boxes,
  Ship,
  Video,
  Package,
  MessageCircle,
  MapPin,
  CheckCircle2,
  ArrowRight,
  Clock,
  BadgeDollarSign,
  VideoIcon,
  FileText,
  Camera,
  HandCoins,
  Languages,
  Building2,
  Facebook,
  Instagram,
  Menu,
  X,
  Calculator,
} from 'lucide-react'

const WHATSAPP_NUMBER = '971585146139'

type Lang = 'en' | 'ar'

const t = {
  en: {
    brand: 'SourceToGulf',
    nav: { services: 'Services', how: 'How It Works', cases: 'Cases', trust: 'Trust', about: 'About', faq: 'FAQ' },
    cta: 'WhatsApp Us',
    heroTag: 'Ready-to-sell products from China 🇨🇳 → 🇦🇪 🇸🇦 🇰🇼 🇶🇦 🇧🇭 🇴🇲',
    heroTitle1: 'We stock it. ',
    heroTitle2: 'You sell it.',
    heroSub:
      "Ready-to-sell products from China's wholesale markets — sourced, inspected, and delivered to your door in the Gulf at one clear price. Built for livestream sellers and online shops in the UAE, Saudi, Kuwait, Qatar, Bahrain and Oman. 14 years in Dubai. On the ground in Guangzhou & Yiwu. We know what sells in the Gulf — and we prove it before you pay.",
    heroCta1: 'Send us a photo on WhatsApp →',
    heroCta2: 'See how it works',
    trustBar: [
      '14 years in Dubai — we know the Gulf market',
      'On the ground in Guangzhou & Yiwu',
      '6,000+ orders fulfilled for livestream clients',
    ],
    servicesTitle: 'What you get',
    servicesSub:
      'Everything between "this will sell" and "money in your account".',
    services: [
      { title: 'A ready product catalog, Gulf-tested', desc: "Women's shoes, jewelry, accessories and more — lines already proven with livestream buyers. Ask for this week's catalog on WhatsApp." },
      { title: 'One landed price. That\'s it.', desc: 'Product + inspection + packing + shipping + customs — one number, in your currency. No 5% here, no fee there. You know your margin before you pay.' },
      { title: 'Every piece inspected, on camera', desc: 'Photos and videos of YOUR actual goods before anything ships. We don\'t ship until you say "approved".' },
      { title: 'Consolidation from any market', desc: 'Buying shoes from Guangzhou, jewelry from Panyu, packaging from Yiwu? We combine it all into one shipment.' },
      { title: 'Content before your goods arrive', desc: 'We shoot product videos in China, so you can start selling the day your shipment lands.' },
      { title: 'Trial orders welcome', desc: 'Start with one carton. Test us small — scale when you\'re ready.' },
    ],
    howTitle: 'How it works',
    steps: [
      { title: 'Pick from our catalog — or send us a photo', desc: 'Browse proven lines, or show us anything you want to sell.' },
      { title: 'Get one landed price in 48h', desc: 'Product, QC, shipping, customs — one number. Your margin is your business; our price is our word.' },
      { title: 'Approve your actual goods on video', desc: 'Nothing ships until you\'ve seen it and said yes.' },
      { title: 'Receive, sell, reorder', desc: 'Air 7–10 days, sea 25–35 days. Most of our clients reorder before the first box sells out.' },
    ],
    pricing:
      'How we charge: one price, no commission. We quote you a single landed price per piece — that\'s how you know exactly what you earn on every sale. No service fees, no percentage games, no invoice surprises. Our margin is built into the price, and our repeat clients keep ordering because the math works. Your first sourcing request is free: send a photo, get a real landed price within 48 hours.',
    casesTitle: 'Proven with livestream buyers',
    cases: [
      { stat: '2,000+ pairs', title: "Women's shoes", desc: 'Sold through via livestream. Zero returns.' },
      { stat: '1,000+ orders', title: 'Fashion jewelry', desc: 'Sourced in Panyu, the world\'s jewelry wholesale hub.' },
      { stat: '3,000+ orders', title: 'Lingerie & basics', desc: 'Consolidated from multiple suppliers, shipped with clear product descriptions.' },
    ],
    casesNote: 'Our clients sell on Instagram, TikTok, Salla and Zid. We stay invisible behind their brands.',
    trustTitle: 'How We Earn Your Trust',
    trustSub:
      "We're a registered company in Guangzhou (广州爬爬虾科技有限公司), a team of four who answer our own WhatsApp. Small enough that the founder reads every message — serious enough that every order comes with a stamped Proforma Invoice. We know the biggest fear when buying from China is: \"What if they take my money and disappear?\" Here is exactly how we protect you — before, during, and after every order.",
    trustItems: [
      { title: 'Video Call Before You Pay Anything', desc: 'See our faces, our office, our warehouse — live. Scammers hide; we don\'t. Book a video call any time.' },
      { title: 'Formal Invoice for Every Order', desc: 'Every order comes with a Proforma Invoice (PI) stamped by our registered company in Guangzhou. A real paper trail, every time.' },
      { title: 'Photos & Videos of YOUR Actual Goods', desc: 'Before anything ships, you receive photos and videos of your exact items. We do not ship until you say "approved".' },
      { title: 'Start Small — Trial Orders Welcome', desc: 'Your first order can be as small as you want. Test us with $500 before you trust us with $50,000.' },
      { title: 'Payment Options You Choose', desc: 'Bank transfer, USDT, or Payoneer. You pick what you\'re comfortable with — we provide full receipts.' },
      { title: 'Real-Time Updates on WhatsApp', desc: 'From sourcing to packing to customs to delivery — you get updates at every step. No silence, no chasing us.' },
    ],
    aboutTitle1: "Why Trust a Team in China? ",
    aboutTitle2: "Because We're Not Just in China.",
    aboutP1:
      "Our founder spent 14 years in Dubai. We've walked Deira's wholesale streets, we know what sells in Riyadh — and what sits on shelves in Kuwait.",
    aboutP2:
      "Now we're based in Guangzhou — the heart of China's wholesale markets — so Gulf sellers have a partner on both sides: one who understands your market, and one who can touch the goods.",
    aboutPoints: [
      'Real office & team in Guangzhou — video call us anytime',
      'We inspect, photograph and pack every order ourselves',
      'We know Gulf customs: SABER, labeling, restricted items',
    ],
    faqTitle: 'Questions Gulf Sellers Ask Us',
    faqs: [
      { q: 'How do I know you are a real company?', a: 'Call us on video right now — you will see our office, our team, and our warehouse live. We also share our Chinese business license and issue a formal Proforma Invoice for every order. And you are welcome to visit us in Guangzhou any time.' },
      { q: 'What if the goods are bad quality?', a: 'Nothing ships without your approval. We inspect every item and send you photos and videos of your actual goods first. If something is wrong, we return or exchange it with the supplier before shipping — that is our job.' },
      { q: 'What is the minimum order?', a: 'There is no minimum. Many of our clients started with a $500–$1,000 trial order to test us. We would rather earn your trust slowly than lose it fast.' },
      { q: 'How do I pay?', a: 'Bank transfer, USDT, or Payoneer — your choice. You pay after we send you a formal invoice with the exact product cost and shipping cost. No hidden charges, ever.' },
      { q: 'How long does shipping take?', a: 'Air freight: 7–10 days to UAE and Saudi Arabia. Sea freight: 25–35 days. We handle all customs paperwork, including SABER certification for Saudi Arabia.' },
      { q: 'Can you help me find products for Ramadan / seasonal sales?', a: 'Yes — this is exactly where our 14 years in Dubai matter. We know the Gulf calendar and what sells when. Tell us your category, and we will suggest what to order and when to order it.' },
      { q: 'Are the products compliant for the Gulf? (halal, materials, labels)', a: 'We check before you buy. We flag anything with alcohol-based or pork-derived ingredients, verify materials and labeling requirements, and handle SABER certification for Saudi Arabia. If a product will get stuck at Gulf customs, we tell you before you pay — not after.' },
    ],
    finalTitle: 'Selling to the Gulf, or want to start?',
    finalSub: "Send us one photo of a product — we'll come back with a real landed price in 48 hours. Free, no commitment.",
    finalCta1: 'Chat on WhatsApp',
    email: 'Robin@papaclaw.cn',
    location: 'Guangzhou, China · Dubai, UAE',
    copyright: 'China sourcing, built for the Gulf.',
    photoPlaceholders: ['Founder photo (Dubai years)', 'Team photo (Guangzhou office)', 'Warehouse / inspection photos'],
  },
  ar: {
    brand: 'SourceToGulf',
    nav: { services: 'خدماتنا', how: 'كيف نعمل', cases: 'قصص نجاح', trust: 'الثقة', about: 'من نحن', faq: 'الأسئلة الشائعة' },
    cta: 'تواصل واتساب',
    heroTag: 'منتجات جاهزة للبيع من الصين 🇨🇳 ← 🇦🇪 🇸🇦 🇰🇼 🇶🇦 🇧🇭 🇴🇲',
    heroTitle1: 'نوفّر البضاعة… ',
    heroTitle2: 'وأنت تبيع.',
    heroSub:
      'منتجات جاهزة للبيع من أسواق الجملة في الصين — نختارها، نفحصها قطعة قطعة، ونوصّلها لبابك في الخليج بسعر واحد واضح، بدون عمولات خفية. صُمم لخدمة أصحاب البث المباشر والمتاجر الإلكترونية في الإمارات والسعودية والكويت وقطر والبحرين وعُمان. ١٤ سنة في دبي. وفريقنا على الأرض في قوانغتشو وييوو. نعرف شنو اللي ينبيع في الخليج — ونثبت لك الجودة قبل ما تدفع.',
    heroCta1: 'أرسل صورة المنتج على واتساب ←',
    heroCta2: 'شوف كيف نشتغل',
    trustBar: [
      '١٤ سنة في دبي — نعرف السوق الخليجي عن قرب',
      'فريقنا على الأرض في قوانغتشو وييوو',
      'أكثر من ٦٠٠٠ طلب نفّذناها لعملاء البث المباشر',
    ],
    servicesTitle: 'شنو تحصل',
    servicesSub: 'كل شي بين "هالمنتج بينبيع" و"الفلوس في حسابك".',
    services: [
      { title: 'كتالوج جاهز، مجرَّب في الخليج', desc: 'أحذية نسائية، مجوهرات، إكسسوارات وأكثر — خطوط مثبتة مع جمهور البث المباشر. اطلب كتالوج هالأسبوع على واتساب.' },
      { title: 'سعر واحد شامل. وبس.', desc: 'المنتج + الفحص + التغليف + الشحن + الجمارك — رقم واحد، بعملتك. بلا نسبة هنا ورسوم هناك. تعرف ربحك قبل ما تدفع.' },
      { title: 'كل قطعة تنفحص قدام الكاميرا', desc: 'صور وفيديو لبضاعتك أنت بالذات قبل الشحن. ما نشحن إلا لما تقول "تمام".' },
      { title: 'تجميع من أي سوق', desc: 'أحذية من قوانغتشو، مجوهرات من بانيو، تغليف من ييوو؟ نجمعها كلها في شحنة واحدة.' },
      { title: 'محتوى قبل ما توصل بضاعتك', desc: 'نصوّر لك فيديوهات المنتج في الصين، تبدأ تبيع من يوم وصول الشحنة.' },
      { title: 'نرحّب بالطلبات التجريبية', desc: 'ابدأ بكرتون واحد. جرّبنا بمبلغ صغير — وكبّر لما ترتاح.' },
    ],
    howTitle: 'كيف نشتغل',
    steps: [
      { title: 'اختار من الكتالوج — أو أرسل لنا صورة', desc: 'تصفّح الخطوط المجرّبة، أو ورّينا أي منتج تبي تبيعه.' },
      { title: 'استلم السعر الشامل خلال ٤٨ ساعة', desc: 'المنتج، الفحص، الشحن، الجمارك — رقم واحد. ربحك شغلك، وسعرنا كلمتنا.' },
      { title: 'اعتمد بضاعتك بالفيديو', desc: 'ما يتحرك شي قبل ما تشوفها وتوافق عليها.' },
      { title: 'استلم، بيع، وأعد الطلب', desc: 'جوي ٧–١٠ أيام، بحري ٢٥–٣٥ يوم. أغلب عملائنا يعيدون الطلب قبل ما تخلص أول شحنة.' },
    ],
    pricing: 'كيف نحاسب: سعر واحد، بلا عمولة. نعطيك سعر القطعة الواحدة شامل التوصيل — عشان تعرف بالضبط كم تكسب من كل عملية بيع. بلا رسوم خدمة، بلا نسب، بلا مفاجآت بالفاتورة. ربحنا داخل السعر، وعملائنا الدائمين يعيدون الطلب لأن الحسبة تمشي. أول طلب بحث لك مجاني: أرسل صورة، واستلم سعراً حقيقياً شاملاً خلال ٤٨ ساعة.',
    casesTitle: 'مجرَّب مع جمهور البث المباشر',
    cases: [
      { stat: '+٢٠٠٠ زوج', title: 'أحذية نسائية', desc: 'اتباع عبر البث المباشر. بدون أي إرجاع.' },
      { stat: '+١٠٠٠ طلب', title: 'مجوهرات', desc: 'من بانيو، عاصمة الجملة العالمية للمجوهرات.' },
      { stat: '+٣٠٠٠ طلب', title: 'ملابس داخلية وأساسيات', desc: 'مجمّعة من عدة مورّدين مع وصف واضح للمنتج.' },
    ],
    casesNote: 'عملاؤنا يبيعون على إنستغرام وتيك توك وسلة وزد. نبقى خلف الكواليس — علامتك أنت اللي تظهر.',
    trustTitle: 'كيف نكسب ثقتك',
    trustSub: 'شركة مسجّلة في قوانغتشو (广州爬爬虾科技有限公司)، فريق من أربعة يردون على الواتساب بأنفسهم. صغار بالقدر اللي يخلي المؤسس يقرأ كل رسالة — وجدّيين بالقدر اللي يخلي كل طلب يجي مع فاتورة أولية رسمية مختومة. نعرف أن أكبر خوف عند الشراء من الصين هو: "ماذا لو أخذوا أموالي واختفوا؟" إليك بالضبط كيف نحميك — قبل كل طلب، وأثناءه، وبعده.',
    trustItems: [
      { title: 'مكالمة فيديو قبل أن تدفع أي شيء', desc: 'شاهد وجوهنا ومكتبنا ومستودعنا — مباشرة. المحتالون يختبئون؛ نحن لا. احجز مكالمة فيديو في أي وقت.' },
      { title: 'فاتورة رسمية لكل طلب', desc: 'كل طلب يأتي مع فاتورة أولية (PI) مختومة من شركتنا المسجلة في قوانغتشو. مستند رسمي، في كل مرة.' },
      { title: 'صور وفيديوهات لبضاعتك أنت', desc: 'قبل أي شحن، تستلم صوراً وفيديوهات لبضاعتك الفعلية. لا نشحن إلا بعد موافقتك.' },
      { title: 'ابدأ صغيراً — الطلبات التجريبية مرحب بها', desc: 'طلبك الأول يمكن أن يكون بأي مبلغ. جرّبنا بـ ٥٠٠ دولار قبل أن تثق بنا بـ ٥٠ ألفاً.' },
      { title: 'طرق دفع تختارها أنت', desc: 'تحويل بنكي، USDT، أو Payoneer. أنت تختار ما يريحك — ونوفر إيصالات كاملة.' },
      { title: 'تحديثات مباشرة على واتساب', desc: 'من البحث إلى التغليف إلى الجمارك إلى التوصيل — تستلم تحديثاً في كل خطوة. بلا صمت، وبلا ملاحقة.' },
    ],
    aboutTitle1: 'لماذا تثق بفريق في الصين؟ ',
    aboutTitle2: 'لأننا لسنا في الصين فقط.',
    aboutP1: 'مؤسسنا عاش ١٤ سنة في دبي. مشينا في أسواق ديرة للجملة، ونعرف ما يُباع في الرياض — وما يبقى على الرفوف في الكويت.',
    aboutP2: 'واليوم مقرّنا في قوانغتشو — قلب أسواق الجملة في الصين — ليكون للتجار الخليجيين شريك على الجانبين: يفهم سوقكم، ويلمس البضاعة بيده.',
    aboutPoints: [
      'مكتب وفريق حقيقي في قوانغتشو — اتصل بنا فيديو في أي وقت',
      'نفحص ونصوّر ونغلّف كل طلب بأنفسنا',
      'نعرف جمارك الخليج: سابر، الملصقات، والمواد الممنوعة',
    ],
    faqTitle: 'أسئلة يسألنا إياها التجار الخليجيون',
    faqs: [
      { q: 'كيف أعرف أنكم شركة حقيقية؟', a: 'اتصل بنا فيديو الآن — سترى مكتبنا وفريقنا ومستودعنا مباشرة. كما نشارك رخصتنا التجارية الصينية ونصدر فاتورة أولية رسمية لكل طلب. ومرحب بك لزيارتنا في قوانغتشو في أي وقت.' },
      { q: 'ماذا لو كانت البضاعة رديئة الجودة؟', a: 'لا يُشحن أي شيء بدون موافقتك. نفحص كل قطعة ونرسل لك صوراً وفيديوهات لبضاعتك الفعلية أولاً. وإذا كان هناك خطأ، نعيده أو نستبدله مع المورد قبل الشحن — هذه وظيفتنا.' },
      { q: 'ما هو الحد الأدنى للطلب؟', a: 'لا يوجد حد أدنى. كثير من عملائنا بدأوا بطلب تجريبي بـ ٥٠٠–١٠٠٠ دولار لاختبارنا. نفضل أن نكسب ثقتك ببطء على أن نخسرها بسرعة.' },
      { q: 'كيف أدفع؟', a: 'تحويل بنكي، USDT، أو Payoneer — الخيار لك. تدفع بعد أن نرسل لك فاتورة رسمية فيها سعر البضاعة بالضبط وتكلفة الشحن. بلا رسوم خفية، أبداً.' },
      { q: 'كم يستغرق الشحن؟', a: 'الشحن الجوي: ٧–١٠ أيام إلى الإمارات والسعودية. الشحن البحري: ٢٥–٣٥ يوماً. نتولى كل أوراق الجمارك، بما فيها شهادة سابر للسعودية.' },
      { q: 'هل تساعدوني في اختيار بضاعة رمضان والمواسم؟', a: 'نعم — وهنا بالضبط تكمن قيمة سنواتنا الـ ١٤ في دبي. نعرف التقويم الخليجي وما يُباع ومتى. أخبرنا بمجالك، وسنقترح عليك ماذا تطلب ومتى تطلبه.' },
      { q: 'هل المنتجات مطابقة للمواصفات الخليجية؟ (حلال، خامات، ملصقات)', a: 'نتحقق قبل أن تشتري. ننبّهك لأي منتج يحتوي على كحول أو مشتقات خنزير، ونراجع الخامات ومتطلبات الملصقات، ونتولى شهادة سابر للسعودية. إذا كانت البضاعة ستتعطل في جمارك الخليج، نخبرك قبل أن تدفع — لا بعده.' },
    ],
    finalTitle: 'تبيع في الخليج، أو تبي تبدأ؟',
    finalSub: 'أرسل لنا صورة منتج واحد — ونرجع لك بسعر شامل حقيقي خلال ٤٨ ساعة. مجاناً وبلا التزام.',
    finalCta1: 'تواصل عبر واتساب',
    email: 'Robin@papaclaw.cn',
    location: 'قوانغتشو، الصين · دبي، الإمارات',
    copyright: 'الاستيراد من الصين — مُصمَّم خصيصاً للخليج.',
    photoPlaceholders: ['صورة المؤسس (سنوات دبي)', 'صورة الفريق (مكتب قوانغتشو)', 'صور المستودع والفحص'],
  },
}

const serviceIcons = [Search, ShieldCheck, Boxes, Ship, Video, Package]
const trustIcons = [VideoIcon, FileText, Camera, HandCoins, BadgeDollarSign, MessageCircle]
const trustBarIcons = [Clock, MapPin, CheckCircle2]
const caseEmojis = ['👠', '💎', '👙']

type Page = 'home' | 'markets' | 'about' | 'terms'

const CURRENCIES: Record<string, { rate: number; flag: string }> = {
  SAR: { rate: 3.75, flag: '🇸🇦' },
  AED: { rate: 3.67, flag: '🇦🇪' },
  KWD: { rate: 0.31, flag: '🇰🇼' },
  QAR: { rate: 3.64, flag: '🇶🇦' },
  BHD: { rate: 0.376, flag: '🇧🇭' },
  OMR: { rate: 0.385, flag: '🇴🇲' },
}

// GCC VAT rates (customs duty typically 5% across the GCC)
const GCC_VAT: Record<string, { en: string; ar: string; vat: number }> = {
  SA: { en: 'Saudi Arabia', ar: 'السعودية', vat: 15 },
  AE: { en: 'UAE', ar: 'الإمارات', vat: 5 },
  KW: { en: 'Kuwait', ar: 'الكويت', vat: 0 },
  QA: { en: 'Qatar', ar: 'قطر', vat: 0 },
  BH: { en: 'Bahrain', ar: 'البحرين', vat: 10 },
  OM: { en: 'Oman', ar: 'عُمان', vat: 5 },
}

export default function App() {
  const [lang, setLang] = useState<Lang>('en')
  const [page, setPage] = useState<Page>('home')
  const [currency, setCurrency] = useState('SAR')
  const [menuOpen, setMenuOpen] = useState(false)
  const [calcUnit, setCalcUnit] = useState(4.2)
  const [calcQty, setCalcQty] = useState(100)
  const [calcShip, setCalcShip] = useState(180)
  const [calcCountry, setCalcCountry] = useState('SA')
  const c = t[lang]
  const rtl = lang === 'ar'
  const money = (usd: number) => {
    const { rate } = CURRENCIES[currency]
    const v = usd * rate
    const str = rate < 1 ? v.toFixed(2) : Math.round(v).toLocaleString()
    return `${str} ${currency}`
  }
  const go = (p: Page, anchor?: string) => {
    setPage(p)
    setMenuOpen(false)
    window.setTimeout(() => {
      if (anchor) {
        document.getElementById(anchor)?.scrollIntoView({ behavior: 'smooth' })
      } else {
        window.scrollTo({ top: 0 })
      }
    }, 80)
  }
  const wa = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    lang === 'ar' ? 'مرحباً! أريد الاستيراد من الصين.' : 'Hi! I want to source a product from China.'
  )}`

  return (
    <div dir={rtl ? 'rtl' : 'ltr'} className="min-h-screen bg-white font-sans antialiased">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <div className="flex cursor-pointer items-center gap-2" onClick={() => go('home')}>
            <img src="/images/logo.png" alt="SourceToGulf logo" className="h-9 w-9 object-contain" />
            <span className="text-lg font-bold tracking-tight text-slate-900">
              Source<span className="text-emerald-700">To</span>Gulf
            </span>
          </div>
          <nav className="hidden items-center gap-2 text-sm font-medium lg:flex">
            {(
              [
                { id: 'home', en: 'Home', ar: 'الرئيسية' },
                { id: 'markets', en: 'Markets & Trends', ar: 'الأسواق والاختيار' },
                { id: 'about', en: 'About Us', ar: 'من نحن' },
              ] as { id: Page; en: string; ar: string }[]
            ).map((item) => (
              <button
                key={item.id}
                onClick={() => go(item.id)}
                className={`rounded-full px-4 py-2 transition-colors ${
                  page === item.id
                    ? 'bg-emerald-700 text-white'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-emerald-700'
                }`}
              >
                {lang === 'ar' ? item.ar : item.en}
              </button>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setLang(rtl ? 'en' : 'ar')}
              className="gap-1"
            >
              <Languages className="h-4 w-4" />
              {rtl ? 'English' : 'العربية'}
            </Button>
            <a href={wa} target="_blank" rel="noreferrer" className="hidden sm:block">
              <Button className="bg-emerald-600 hover:bg-emerald-700">
                <MessageCircle className="me-2 h-4 w-4" /> {c.cta}
              </Button>
            </a>
            <Button
              variant="outline"
              size="icon"
              className="lg:hidden"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Menu"
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <nav className="border-t bg-white lg:hidden">
            <div className="mx-auto max-w-6xl px-4 py-4">
              <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
                {lang === 'ar' ? 'الصفحات' : 'Pages'}
              </p>
              {(
                [
                  { p: 'home' as Page, en: 'Home', ar: 'الرئيسية' },
                  { p: 'markets' as Page, en: 'Markets & Trends', ar: 'الأسواق والاختيار' },
                  { p: 'about' as Page, en: 'About Us', ar: 'من نحن' },
                ]
              ).map((item) => (
                <button
                  key={item.p}
                  onClick={() => go(item.p)}
                  className={`block w-full rounded-lg px-3 py-2.5 text-start font-medium ${
                    page === item.p ? 'bg-emerald-50 text-emerald-700' : 'text-slate-700'
                  }`}
                >
                  {lang === 'ar' ? item.ar : item.en}
                </button>
              ))}
              <p className="mb-2 mt-4 text-xs font-semibold uppercase tracking-wider text-slate-400">
                {lang === 'ar' ? 'روابط سريعة' : 'Quick Links'}
              </p>
              <div className="grid grid-cols-2 gap-1">
                {(
                  [
                    { p: 'home' as Page, a: 'services', en: 'Our Services', ar: 'خدماتنا' },
                    { p: 'home' as Page, a: 'how', en: 'How It Works', ar: 'كيف نعمل' },
                    { p: 'home' as Page, a: 'trust', en: 'Why Trust Us', ar: 'لماذا تثق بنا' },
                    { p: 'markets' as Page, a: 'sourcing-markets', en: 'Wholesale Markets', ar: 'أسواق الجملة' },
                    { p: 'markets' as Page, a: 'trends', en: 'Hot Products', ar: 'منتجات رائجة' },
                    { p: 'markets' as Page, a: 'markets', en: 'GCC Markets', ar: 'أسواق الخليج' },
                    { p: 'about' as Page, a: 'faq', en: 'FAQ', ar: 'الأسئلة الشائعة' },
                    { p: 'terms' as Page, a: undefined, en: 'Terms & Disclaimer', ar: 'الشروط وإخلاء المسؤولية' },
                  ] as { p: Page; a?: string; en: string; ar: string }[]
                ).map((item) => (
                  <button
                    key={item.en}
                    onClick={() => go(item.p, item.a)}
                    className="rounded-lg px-3 py-2 text-start text-sm text-slate-600 hover:bg-slate-50 hover:text-emerald-700"
                  >
                    {lang === 'ar' ? item.ar : item.en}
                  </button>
                ))}
              </div>
              <a href={wa} target="_blank" rel="noreferrer" className="mt-4 block">
                <Button className="w-full bg-emerald-600 hover:bg-emerald-700">
                  <MessageCircle className="me-2 h-4 w-4" /> {c.cta}
                </Button>
              </a>
            </div>
          </nav>
        )}
      </header>

      {page === 'home' && (
        <>
      {/* Hero */}
      <section className="bg-gradient-to-b from-emerald-950 via-emerald-900 to-slate-900 text-white">
        <div className="mx-auto max-w-6xl px-4 py-20 md:py-28">
          <p className="mb-4 inline-block rounded-full border border-emerald-400/40 bg-emerald-400/10 px-4 py-1 text-sm text-emerald-300">
            {c.heroTag}
          </p>
          <h1 className="max-w-3xl text-4xl font-extrabold leading-tight tracking-tight md:text-6xl">
            {c.heroTitle1}
            <span className="text-amber-400">{c.heroTitle2}</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-emerald-100/90 md:text-xl">{c.heroSub}</p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a href={wa} target="_blank" rel="noreferrer">
              <Button size="lg" className="bg-emerald-500 text-base hover:bg-emerald-600">
                <MessageCircle className="me-2 h-5 w-5" /> {c.heroCta1}
              </Button>
            </a>
            <a href="#how">
              <Button
                size="lg"
                variant="outline"
                className="border-emerald-300/50 bg-transparent text-base text-white hover:bg-emerald-800/50 hover:text-white"
              >
                {c.heroCta2} <ArrowRight className={`ms-2 h-5 w-5 ${rtl ? 'rotate-180' : ''}`} />
              </Button>
            </a>
          </div>
          <p className="mt-4 text-sm text-emerald-200/80">
            {lang === 'ar'
              ? '🎙️ الرسائل الصوتية مرحب بها — نرد خلال ساعتين (بتوقيت الخليج)، من الأحد إلى الخميس'
              : '🎙️ Voice notes welcome — we reply within 2 hours (Gulf time), Sunday to Thursday'}
          </p>
          <div className="mt-12 grid gap-4 border-t border-white/10 pt-8 sm:grid-cols-3">
            {c.trustBar.map((txt, i) => {
              const Icon = trustBarIcons[i]
              return (
                <div key={txt} className="flex items-start gap-3">
                  <Icon className="mt-0.5 h-5 w-5 shrink-0 text-amber-400" />
                  <p className="text-sm text-emerald-100/80">{txt}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Stats band */}
      <section className="bg-amber-400 py-10">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-6 px-4 text-center text-emerald-950 md:grid-cols-4">
          {[
            { en: '14 years in Dubai', ar: '١٤ سنة في دبي' },
            { en: '6,000+ orders fulfilled for livestream clients', ar: 'أكثر من ٦٠٠٠ طلب نفّذناها لعملاء البث المباشر' },
            { en: 'Goods verified piece by piece before shipping', ar: 'كل قطعة تنفحص قبل الشحن' },
            { en: 'One landed price — no commissions, no surprises', ar: 'سعر واحد شامل — بلا عمولات، بلا مفاجآت' },
          ].map((s) => (
            <div key={s.en} className="flex items-center justify-center">
              <div className="text-sm font-semibold leading-snug text-emerald-950/90">
                {lang === 'ar' ? s.ar : s.en}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Services */}
      <section id="services" className="bg-white py-20">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 md:text-4xl">{c.servicesTitle}</h2>
          <p className="mt-3 max-w-2xl text-slate-600">{c.servicesSub}</p>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {c.services.map((s, i) => {
              const Icon = serviceIcons[i]
              return (
                <Card key={s.title} className="border-slate-200 transition-shadow hover:shadow-lg">
                  <CardContent className="pt-6">
                    <div className="mb-4 inline-flex rounded-lg bg-emerald-50 p-3">
                      <Icon className="h-6 w-6 text-emerald-700" />
                    </div>
                    <h3 className="text-lg font-semibold text-slate-900">{s.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">{s.desc}</p>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how" className="bg-slate-50 py-20">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 md:text-4xl">{c.howTitle}</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-4">
            {c.steps.map((s, i) => (
              <div key={s.title} className="relative">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-700 text-xl font-bold text-white">
                  {i + 1}
                </div>
                {i < c.steps.length - 1 && (
                  <div className="absolute top-6 hidden h-0.5 w-[calc(100%-3rem)] bg-emerald-200 md:block" style={{ insetInlineStart: '3rem' }} />
                )}
                <h3 className="mt-4 font-semibold text-slate-900">{s.title}</h3>
                <p className="mt-2 text-sm text-slate-600">{s.desc}</p>
              </div>
            ))}
          </div>
          <div className="mt-10 flex items-center gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4">
            <BadgeDollarSign className="h-6 w-6 shrink-0 text-amber-600" />
            <p className="text-sm text-amber-900">{c.pricing}</p>
          </div>

          {/* Landed-cost calculator */}
          <div className="mt-6 overflow-hidden rounded-2xl border border-emerald-200 bg-white">
            <div className="flex flex-wrap items-center justify-between gap-3 bg-emerald-800 px-6 py-3">
              <div className="flex items-center gap-2 text-sm font-semibold text-white">
                <Calculator className="h-4 w-4" />
                {lang === 'ar'
                  ? 'حاسبة التكلفة النهائية — جرّب بضاعتك بنفسك'
                  : 'Landed Cost Calculator — try your own product'}
              </div>
              <div className="flex flex-wrap gap-1.5">
                {Object.entries(CURRENCIES).map(([code, { flag }]) => (
                  <button
                    key={code}
                    onClick={() => setCurrency(code)}
                    className={`rounded-full px-3 py-1 text-xs font-bold transition-colors ${
                      currency === code
                        ? 'bg-amber-400 text-emerald-950'
                        : 'bg-emerald-700 text-emerald-100 hover:bg-emerald-600'
                    }`}
                  >
                    {flag} {code}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid gap-6 p-6 lg:grid-cols-2">
              {/* Inputs */}
              <div className="space-y-4">
                <div>
                  <label className="text-xs font-semibold text-slate-600">
                    {lang === 'ar' ? 'سعر القطعة من المورد (دولار)' : 'Unit price from supplier (USD)'}
                  </label>
                  <input
                    type="number" min="0" step="0.1" value={calcUnit}
                    onChange={(e) => setCalcUnit(Number(e.target.value))}
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-emerald-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-slate-600">
                    {lang === 'ar' ? 'الكمية (قطعة)' : 'Quantity (pcs)'}
                  </label>
                  <input
                    type="number" min="1" step="1" value={calcQty}
                    onChange={(e) => setCalcQty(Number(e.target.value))}
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-emerald-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-slate-600">
                    {lang === 'ar' ? 'تقدير الشحن الإجمالي (دولار)' : 'Estimated total shipping (USD)'}
                  </label>
                  <input
                    type="number" min="0" step="10" value={calcShip}
                    onChange={(e) => setCalcShip(Number(e.target.value))}
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-emerald-500 focus:outline-none"
                  />
                  <p className="mt-1 text-[11px] text-slate-400">
                    {lang === 'ar' ? 'لا تعرف؟ اتركه واسألنا — نقدّر لك الشحن مجاناً.' : "Not sure? Leave it and ask us — we estimate shipping for free."}
                  </p>
                </div>
                <div>
                  <label className="text-xs font-semibold text-slate-600">
                    {lang === 'ar' ? 'بلد الوجهة (للجمارك وضريبة القيمة المضافة)' : 'Destination country (customs & VAT)'}
                  </label>
                  <select
                    value={calcCountry}
                    onChange={(e) => setCalcCountry(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus:border-emerald-500 focus:outline-none"
                  >
                    {Object.entries(GCC_VAT).map(([code, { en, ar, vat }]) => (
                      <option key={code} value={code}>
                        {lang === 'ar' ? ar : en} — VAT {vat}% + 5% duty
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Results */}
              <div className="rounded-xl bg-slate-50 p-5">
                {(() => {
                  const goods = calcUnit * calcQty
                  const fee = goods * 0.05
                  const { vat } = GCC_VAT[calcCountry]
                  const duty = goods * 0.05
                  const vatAmt = (goods + duty) * (vat / 100)
                  const total = goods + fee + calcShip + duty + vatAmt
                  const perPc = calcQty > 0 ? total / calcQty : 0
                  const rows = [
                    { en: 'Goods', ar: 'البضاعة', usd: goods },
                    { en: 'Our service fee (5%)', ar: 'عمولتنا (٥٪)', usd: fee },
                    { en: 'Shipping (your estimate)', ar: 'الشحن (تقديرك)', usd: calcShip },
                    { en: `Customs duty (5%)`, ar: 'الرسوم الجمركية (٥٪)', usd: duty },
                    { en: `VAT (${vat}%)`, ar: `ضريبة القيمة المضافة (${vat}٪)`, usd: vatAmt },
                  ]
                  return (
                    <>
                      <div className="space-y-2">
                        {rows.map((r) => (
                          <div key={r.en} className="flex items-center justify-between text-sm">
                            <span className="text-slate-600">{lang === 'ar' ? r.ar : r.en}</span>
                            <span className="font-semibold text-slate-800">
                              {money(r.usd)} <span className="text-[10px] font-normal text-slate-400">${r.usd.toFixed(0)}</span>
                            </span>
                          </div>
                        ))}
                      </div>
                      <div className="mt-4 border-t pt-4">
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-semibold text-slate-700">
                            {lang === 'ar' ? 'الإجمالي التقريبي' : 'Estimated total'}
                          </span>
                          <span className="text-xl font-extrabold text-emerald-700">{money(total)}</span>
                        </div>
                        <div className="mt-3 rounded-lg bg-emerald-700 p-3 text-center">
                          <div className="text-xs text-emerald-200">
                            {lang === 'ar' ? 'التكلفة النهائية للقطعة' : 'Landed cost per piece'}
                          </div>
                          <div className="text-2xl font-extrabold text-white">{money(perPc)}</div>
                          <div className="text-[10px] text-emerald-300">≈ ${perPc.toFixed(2)} / pc</div>
                        </div>
                      </div>
                    </>
                  )
                })()}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t px-6 py-4">
              <p className="text-xs text-slate-500">
                {lang === 'ar'
                  ? 'أرقام توضيحية بأسعار صرف تقريبية، وليست عرض سعر ملزماً — الرسوم الجمركية الفعلية تعتمد على نوع البضاعة وتصنيفها الجمركي.'
                  : 'Indicative figures at approximate exchange rates, not a binding quote — actual duty depends on your product category and HS code.'}
              </p>
              <a href={wa} target="_blank" rel="noreferrer">
                <Button size="sm" className="bg-emerald-600 hover:bg-emerald-700">
                  <MessageCircle className="me-2 h-4 w-4" />
                  {lang === 'ar' ? 'اطلب عرض سعر دقيق مجاناً' : 'Get an exact quote — free'}
                </Button>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Cases */}
      <section id="cases" className="bg-white py-20">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 md:text-4xl">{c.casesTitle}</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {c.cases.map((cs, i) => (
              <Card key={cs.title} className="border-slate-200 text-center">
                <CardContent className="pt-8">
                  <div className="text-4xl">{caseEmojis[i]}</div>
                  <div className="mt-4 text-2xl font-extrabold text-emerald-700">{cs.stat}</div>
                  <h3 className="mt-1 font-semibold text-slate-900">{cs.title}</h3>
                  <p className="mt-2 text-sm text-slate-600">{cs.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
          <p className="mt-8 text-center text-sm italic text-slate-500">{c.casesNote}</p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            {[
              { name: 'noon', style: 'bg-yellow-100 text-yellow-800 border-yellow-200' },
              { name: 'Salla سلة', style: 'bg-emerald-100 text-emerald-800 border-emerald-200' },
              { name: 'Zid زد', style: 'bg-violet-100 text-violet-800 border-violet-200' },
              { name: 'Instagram', style: 'bg-pink-100 text-pink-800 border-pink-200' },
              { name: 'TikTok', style: 'bg-slate-900 text-white border-slate-900' },
              { name: 'WhatsApp Business', style: 'bg-green-100 text-green-800 border-green-200' },
            ].map((p) => (
              <span key={p.name} className={`rounded-full border px-4 py-2 text-sm font-bold ${p.style}`}>
                {p.name}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Trust */}
      <section id="trust" className="bg-emerald-950 py-20 text-white">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
            {c.trustTitle} <ShieldCheck className="inline h-8 w-8 text-amber-400" />
          </h2>
          <p className="mt-4 max-w-3xl leading-relaxed text-emerald-100/85">{c.trustSub}</p>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {c.trustItems.map((item, i) => {
              const Icon = trustIcons[i]
              return (
                <div key={item.title} className="rounded-2xl bg-emerald-900/50 p-6 ring-1 ring-emerald-800">
                  <div className="mb-4 inline-flex rounded-lg bg-amber-400/15 p-3">
                    <Icon className="h-6 w-6 text-amber-400" />
                  </div>
                  <h3 className="font-semibold">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-emerald-100/75">{item.desc}</p>
                </div>
              )
            })}
          </div>
          <div className="mt-10 text-center">
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                lang === 'ar' ? 'مرحباً! أريد حجز مكالمة فيديو مجانية.' : "Hi! I'd like to book a free video call."
              )}`}
              target="_blank"
              rel="noreferrer"
            >
              <Button size="lg" className="bg-amber-400 text-base font-bold text-emerald-950 hover:bg-amber-300">
                <VideoIcon className="me-2 h-5 w-5" />
                {lang === 'ar' ? 'احجز مكالمة فيديو مجانية الآن' : 'Book a Free Video Call Now'}
              </Button>
            </a>
            <p className="mt-3 text-sm text-emerald-200/70">
              {lang === 'ar' ? '١٥ دقيقة، بلا أي التزام — شاهد مكتبنا وفريقنا مباشرة' : '15 minutes, zero commitment — see our office and team live'}
            </p>
          </div>
        </div>
      </section>

      {/* Carriers & payment channels */}
      <section className="border-y bg-white py-14">
        <div className="mx-auto max-w-6xl px-4">
          <p className="text-center text-sm font-semibold uppercase tracking-wider text-slate-400">
            {lang === 'ar' ? 'الشحن والدفع — قنوات موثوقة نستخدمها كل أسبوع' : 'Shipping & payment — trusted channels we use every week'}
          </p>
          <div className="mt-8 grid gap-8 md:grid-cols-2">
            <div>
              <p className="text-center text-xs font-medium text-slate-500">
                {lang === 'ar' ? '🚚 نشحن عبر' : '🚚 We ship via'}
              </p>
              <div className="mt-4 flex flex-wrap justify-center gap-3">
                {[
                  { name: 'SF Express 顺丰速运', style: 'border-red-200 bg-red-50 text-red-700', signed: true },
                  { name: 'ARAMEX', style: 'border-red-200 bg-red-50 text-red-700', signed: false },
                  { name: 'DHL', style: 'border-yellow-300 bg-yellow-50 text-yellow-700', signed: false },
                  { name: 'China Post 中国邮政', style: 'border-blue-200 bg-blue-50 text-blue-700', signed: false },
                  { name: 'Sea Freight (FCL/LCL)', style: 'border-slate-300 bg-slate-100 text-slate-700', signed: false },
                ].map((c) => (
                  <span key={c.name} className={`relative rounded-xl border px-5 py-3 text-sm font-bold tracking-wide ${c.style}`}>
                    {c.name}
                    {c.signed && (
                      <span className="absolute -top-2.5 end-2 rounded-full bg-emerald-600 px-2 py-0.5 text-[10px] font-semibold text-white">
                        {lang === 'ar' ? 'حساب موقّع ✓' : 'Signed account ✓'}
                      </span>
                    )}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <p className="text-center text-xs font-medium text-slate-500">
                {lang === 'ar' ? '💳 نقبل الدفع عبر' : '💳 We accept payment via'}
              </p>
              <div className="mt-4 flex flex-wrap justify-center gap-3">
                {[
                  { name: 'Bank Transfer', style: 'border-emerald-200 bg-emerald-50 text-emerald-700' },
                  { name: 'Payoneer', style: 'border-orange-200 bg-orange-50 text-orange-700' },
                  { name: 'USDT (Tether)', style: 'border-teal-200 bg-teal-50 text-teal-700' },
                  { name: 'Alipay 支付宝', style: 'border-blue-200 bg-blue-50 text-blue-700' },
                ].map((p) => (
                  <span key={p.name} className={`rounded-xl border px-5 py-3 text-sm font-bold tracking-wide ${p.style}`}>
                    {p.name}
                  </span>
                ))}
              </div>
            </div>
          </div>
          <p className="mt-6 text-center text-xs text-slate-400">
            {lang === 'ar'
              ? 'الأسماء التجارية مذكورة لتوضيح القنوات التي نستخدمها فقط، ولا تدل على شراكة رسمية.'
              : 'Names shown to indicate the channels we use; no official partnership is implied.'}
          </p>
        </div>
      </section>

        </>
      )}

      {page === 'markets' && (
        <>
      {/* Wholesale markets we cover on the ground */}
      <section id="sourcing-markets" className="bg-slate-50 py-20">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 md:text-4xl">
            {lang === 'ar' ? 'أسواق الجملة التي نمشي فيها كل أسبوع' : 'The Wholesale Markets We Walk Every Week'}
          </h2>
          <p className="mt-3 max-w-3xl text-slate-600">
            {lang === 'ar'
              ? 'لسنا وسطاء على الإنترنت — نحن على الأرض في أكبر أسواق الجملة في الصين. هذا يعني أسعاراً حقيقية، وفحصاً بأيدينا، وعينات أسرع.'
              : 'We are not online brokers — we are physically inside China\'s biggest wholesale markets. That means real prices, hands-on inspection, and faster samples for you.'}
          </p>
          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            {[
              {
                img: '/images/market-yiwu.jpg',
                alt: 'Yiwu International Trade City',
                nameEn: 'Yiwu International Trade City', nameAr: 'سوق ييوو الدولي للتجارة',
                badgeEn: '75,000+ booths', badgeAr: '+٧٥ ألف محل',
                descEn: 'The world\'s largest small-commodities market. Accessories, home goods, gifts, toys, stationery — if it exists, it\'s in Yiwu.',
                descAr: 'أكبر سوق للسلع الصغيرة في العالم. إكسسوارات، أدوات منزلية، هدايا، ألعاب — إن وُجدت البضاعة، فهي في ييوو.',
                tags: ['Accessories', 'Home goods', 'Gifts', 'Small commodities'],
              },
              {
                img: '/images/market-guangzhou.jpg',
                alt: 'Guangzhou fashion wholesale markets',
                nameEn: 'Guangzhou Fashion Markets', nameAr: 'أسواق قوانغتشو للأزياء',
                badgeEn: 'Baima · Shahe · Sanyuanli', badgeAr: 'بايمه · شاهه · سانيوانلي',
                descEn: 'China\'s fashion engine. Women\'s clothing, shoes, bags and modest wear — where our 2,000+ pairs of shoes were sourced.',
                descAr: 'محرّك الأزياء في الصين. ملابس نسائية، أحذية، حقائب وملابس محتشمة — من هنا جاءت أحذيتنا الـ ٢٠٠٠+.',
                tags: ["Women's fashion", 'Shoes', 'Bags', 'Modest wear'],
              },
              {
                img: '/images/market-jewelry.jpg',
                alt: 'Panyu jewelry district',
                nameEn: 'Panyu Jewelry District', nameAr: 'حي بانيو للمجوهرات',
                badgeEn: '1,000+ orders sourced here', badgeAr: '+١٠٠٠ طلب من هنا',
                descEn: 'The jewelry capital of China — gemstones, gold-plated and custom pieces. Our jewelry clients\' orders were born here.',
                descAr: 'عاصمة المجوهرات في الصين — أحجار كريمة، مطلي بالذهب، وقطع مخصصة. طلبات عملائنا في المجوهرات وُلدت هنا.',
                tags: ['Gemstones', 'Gold-plated', 'Custom pieces'],
              },
              {
                img: '/images/market-furniture.jpg',
                alt: 'Foshan furniture city',
                nameEn: 'Foshan Furniture City', nameAr: 'مدينة فوشان للأثاث',
                badgeEn: '10+ km of showrooms', badgeAr: '+١٠ كم من المعارض',
                descEn: 'The largest furniture hub on earth. Sofas, beds and full home setups — sea freight consolidation to the Gulf.',
                descAr: 'أكبر مركز أثاث في العالم. كنب، أسرّة، وتجهيزات منزلية كاملة — مع تجميع الشحن البحري إلى الخليج.',
                tags: ['Sofas', 'Beds', 'Full home setups'],
              },
            ].map((m) => (
              <div key={m.nameEn} className="group overflow-hidden rounded-2xl border border-slate-200 bg-white">
                <div className="overflow-hidden">
                  <img
                    src={m.img}
                    alt={m.alt}
                    className="aspect-[3/2] w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-lg font-bold text-slate-900">{lang === 'ar' ? m.nameAr : m.nameEn}</h3>
                    <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-800">
                      {lang === 'ar' ? m.badgeAr : m.badgeEn}
                    </span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{lang === 'ar' ? m.descAr : m.descEn}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {m.tags.map((tag) => (
                      <span key={tag} className="rounded-full border border-slate-200 px-3 py-1 text-xs text-slate-500">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
          {/* Category chips */}
          <div className="mt-10 rounded-2xl bg-emerald-950 p-6">
            <p className="text-sm font-semibold uppercase tracking-wider text-amber-400">
              {lang === 'ar' ? 'ماذا نستورد لعملائنا' : 'What we source for clients'}
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {(lang === 'ar'
                ? ['عبايات وملابس محتشمة', 'أحذية نسائية', 'مجوهرات وأحجار كريمة', 'عطور وبخور', 'أدوات منزلية', 'إكسسوارات شعر', 'أدوات تجميل', 'أثاث', 'إكسسوارات جوالات', 'ديكور رمضان', 'ألعاب أطفال', 'شنط']
                : ['Abayas & modest wear', "Women's shoes", 'Jewelry & gemstones', 'Perfumes & bakhoor', 'Home goods', 'Hair accessories', 'Beauty tools', 'Furniture', 'Phone accessories', 'Ramadan decor', 'Kids toys', 'Bags']
              ).map((chip) => (
                <span key={chip} className="rounded-full bg-emerald-900 px-4 py-2 text-sm text-emerald-100">
                  {chip}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Gulf hot sellers & seasonal calendar */}
      <section id="trends" className="bg-white py-20">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 md:text-4xl">
            {lang === 'ar' ? 'ما الذي يبيع في الخليج الآن؟' : "What's Selling in the Gulf Right Now"}
          </h2>
          <p className="mt-3 max-w-3xl text-slate-600">
            {lang === 'ar'
              ? 'معرفة مجانية من فريق عاش ١٤ سنة في دبي — خذها حتى لو لم تعمل معنا. هذا هو التقويم الشرائي الخليجي، ومن أين نستورد كل فئة.'
              : "Free knowledge from a team that lived 14 years in Dubai — take it even if you never work with us. This is the Gulf buying calendar, and where we source each category."}
          </p>

          {/* Seasonal calendar */}
          <div className="mt-10 grid gap-4 md:grid-cols-4">
            {[
              {
                seasonEn: '🌙 Ramadan & Eid', seasonAr: '🌙 رمضان والعيد',
                orderEn: 'Order by December', orderAr: 'اطلب قبل ديسمبر',
                hotEn: 'Abayas, prayer mats, bakhoor, lights & decor, gift boxes', hotAr: 'عبايات، سجادات صلاة، بخور، إضاءة وديكور، علب هدايا',
              },
              {
                seasonEn: '☀️ Summer', seasonAr: '☀️ الصيف',
                orderEn: 'Order by March', orderAr: 'اطلب قبل مارس',
                hotEn: 'Cooling gadgets, modest swimwear, home fans, car sunshades', hotAr: 'أدوات التبريد، ملابس سباحة محتشمة، مراوح، مظلات سيارات',
              },
              {
                seasonEn: '🎒 Back to School & Saudi National Day (Sep 23)', seasonAr: '🎒 العودة للمدارس واليوم الوطني السعودي (٢٣ سبتمبر)',
                orderEn: 'Order by July', orderAr: 'اطلب قبل يوليو',
                hotEn: 'School supplies, kids items, flags & national-themed products', hotAr: 'أدوات مدرسية، مستلزمات أطفال، أعلام ومنتجات وطنية',
              },
              {
                seasonEn: '🛍️ White Friday (November)', seasonAr: '🛍️ الجمعة البيضاء (نوفمبر)',
                orderEn: 'Order by September', orderAr: 'اطلب قبل سبتمبر',
                hotEn: 'Everything — the Gulf\'s biggest sale season, plan 2 months ahead', hotAr: 'كل شيء — أكبر موسم تخفيضات في الخليج، خطط قبل شهرين',
              },
            ].map((s) => (
              <div key={s.seasonEn} className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
                <h3 className="font-bold text-slate-900">{lang === 'ar' ? s.seasonAr : s.seasonEn}</h3>
                <p className="mt-2 inline-block rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-800">
                  {lang === 'ar' ? s.orderAr : s.orderEn}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">{lang === 'ar' ? s.hotAr : s.hotEn}</p>
              </div>
            ))}
          </div>

          {/* Hot categories */}
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                emoji: '🕌', nameEn: 'Prayer Mats & Tasbih', nameAr: 'سجادات الصلاة والتسبيح',
                whyEn: 'Ramadan essential in every home. Thick padded mats sell best in the Gulf.', whyAr: 'أساسي في كل بيت في رمضان. السجادات السميكة المبطنة الأكثر مبيعاً في الخليج.',
                srcEn: 'Sourced in: Yiwu', srcAr: 'المصدر: ييوو',
              },
              {
                emoji: '🪔', nameEn: 'Bakhoor & Oud Burners', nameAr: 'البخور ومباخر العود',
                whyEn: 'Fragrance is culture in the Gulf — bakhoor spikes 3x before Ramadan.', whyAr: 'العطور ثقافة في الخليج — مبيعات البخور تتضاعف ٣ مرات قبل رمضان.',
                srcEn: 'Sourced in: Yiwu & Guangzhou', srcAr: 'المصدر: ييوو وقوانغتشو',
              },
              {
                emoji: '👗', nameEn: 'Abaya Fabrics & Modest Wear', nameAr: 'أقمشة العبايات والملابس المحتشمة',
                whyEn: 'Nida and crepe fabrics in bulk — tailors and boutiques buy monthly.', whyAr: 'أقمشة الندا والكريب بالجملة — الخياطون والبوتيكات يشترون شهرياً.',
                srcEn: 'Sourced in: Guangzhou & Keqiao', srcAr: 'المصدر: قوانغتشو وكيتشياو',
              },
              {
                emoji: '✨', nameEn: 'Ramadan Lights & Decor', nameAr: 'إضاءة وديكور رمضان',
                whyEn: 'Fanous lanterns, crescent lights, table decor — homes and malls both buy.', whyAr: 'فوانيس، أضواء الهلال، ديكور الطاولات — البيوت والمولات كلاهما يشتري.',
                srcEn: 'Sourced in: Yiwu', srcAr: 'المصدر: ييوو',
              },
              {
                emoji: '☕', nameEn: 'Dallah & Arabic Coffee Sets', nameAr: 'دلال وأطقم القهوة العربية',
                whyEn: 'Hospitality is sacred — gift sets sell year-round, spike on Eid.', whyAr: 'الضيافة مقدسة — أطقم الهدايا تُباع طوال السنة وتقفز في العيد.',
                srcEn: 'Sourced in: Guangzhou', srcAr: 'المصدر: قوانغتشو',
              },
              {
                emoji: '🧕', nameEn: 'Hijabs & Accessories', nameAr: 'الحجاب والإكسسوارات',
                whyEn: 'Jersey and chiffon hijabs by the dozen — repeat-purchase champions.', whyAr: 'حجاب الجيرسي والشيفون بالدزينة — بطل الشراء المتكرر.',
                srcEn: 'Sourced in: Guangzhou & Yiwu', srcAr: 'المصدر: قوانغتشو وييوو',
              },
            ].map((p) => (
              <div key={p.nameEn} className="rounded-2xl border border-slate-200 p-6 transition-shadow hover:shadow-lg">
                <div className="text-3xl">{p.emoji}</div>
                <h3 className="mt-3 font-bold text-slate-900">{lang === 'ar' ? p.nameAr : p.nameEn}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{lang === 'ar' ? p.whyAr : p.whyEn}</p>
                <p className="mt-3 text-xs font-semibold uppercase tracking-wide text-emerald-700">
                  {lang === 'ar' ? p.srcAr : p.srcEn}
                </p>
              </div>
            ))}
          </div>

          {/* Live Google Trends */}
          <div className="mt-12 rounded-2xl border border-slate-200 p-6">
            <h3 className="font-bold text-slate-900">
              {lang === 'ar' ? '📈 مباشر من جوجل: ما يبحث عنه السعوديون هذا العام' : '📈 Live from Google: What Saudi Arabia is searching this year'}
            </h3>
            <p className="mt-2 text-sm text-slate-600">
              {lang === 'ar'
                ? 'بيانات حقيقية ومحدثة تلقائياً من Google Trends — كلمة "abaya" في السعودية، آخر ١٢ شهراً. لاحظ القفزة قبل رمضان.'
                : 'Real, auto-updating data from Google Trends — "abaya" searches in Saudi Arabia, last 12 months. Notice the pre-Ramadan spike.'}
            </p>
            <div className="mt-4 overflow-hidden rounded-xl">
              <iframe
                title="Google Trends — abaya in Saudi Arabia"
                src="https://trends.google.com/trends/embed/explore/TIMESERIES?req=%7B%22comparisonItem%22%3A%5B%7B%22keyword%22%3A%22abaya%22%2C%22geo%22%3A%22SA%22%2C%22time%22%3A%22today%2012-m%22%7D%5D%2C%22category%22%3A0%2C%22property%22%3A%22%22%7D&tz=-480"
                className="h-[340px] w-full border-0"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Markets we serve — SEO keyword section */}
      <section id="markets" className="bg-white py-20">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 md:text-4xl">
            {lang === 'ar' ? 'الأسواق التي نخدمها' : 'Markets We Serve'}
          </h2>
          <p className="mt-3 max-w-3xl text-slate-600">
            {lang === 'ar'
              ? 'نشحن من قوانغتشو وييوو إلى جميع دول مجلس التعاون الخليجي — جواً وبحراً، حتى باب بيتك، مع التخليص الجمركي.'
              : 'We ship from Guangzhou and Yiwu to every GCC country — air and sea, door to door, customs clearance included.'}
          </p>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                flag: '🇦🇪', en: 'United Arab Emirates', ar: 'الإمارات العربية المتحدة',
                textEn: 'Sourcing agent for Dubai, Abu Dhabi & Sharjah. Air freight 7–10 days, door to door. Our founder lived in Dubai 14 years — this is our home market.',
                textAr: 'وكيل استيراد لدبي وأبوظبي والشارقة. شحن جوي ٧–١٠ أيام حتى الباب. مؤسسنا عاش في دبي ١٤ سنة — هذا سوقنا الأم.',
              },
              {
                flag: '🇸🇦', en: 'Saudi Arabia', ar: 'المملكة العربية السعودية',
                textEn: 'China to Saudi Arabia sourcing & shipping, SABER certification handled. Serving Riyadh, Jeddah and Dammam — the Gulf\'s biggest e-commerce market.',
                textAr: 'الاستيراد من الصين إلى السعودية مع إنجاز شهادة سابر. نخدم الرياض وجدة والدمام — أكبر سوق للتجارة الإلكترونية في الخليج.',
              },
              {
                flag: '🇰🇼', en: 'Kuwait', ar: 'الكويت',
                textEn: 'Weekly consolidated shipments from Guangzhou to Kuwait City. Small trial orders welcome for Instagram & TikTok sellers.',
                textAr: 'شحنات مجمعة أسبوعية من قوانغتشو إلى مدينة الكويت. نرحب بالطلبات التجريبية الصغيرة لتجار إنستغرام وتيك توك.',
              },
              {
                flag: '🇶🇦', en: 'Qatar', ar: 'قطر',
                textEn: 'Door-to-door sourcing and shipping to Doha. Product inspection photos before every shipment.',
                textAr: 'استيراد وشحن حتى الباب إلى الدوحة. صور فحص المنتجات قبل كل شحنة.',
              },
              {
                flag: '🇧🇭', en: 'Bahrain', ar: 'البحرين',
                textEn: 'Air & sea freight from China to Manama. Consolidation from multiple suppliers into one shipment.',
                textAr: 'شحن جوي وبحري من الصين إلى المنامة. تجميع من عدة موردين في شحنة واحدة.',
              },
              {
                flag: '🇴🇲', en: 'Oman', ar: 'عُمان',
                textEn: 'Reliable shipping to Muscat & Salalah. Wholesale sourcing from Yiwu, Guangzhou and Foshan markets.',
                textAr: 'شحن موثوق إلى مسقط وصلالة. استيراد بالجملة من أسواق ييوو وقوانغتشو وفوشان.',
              },
            ].map((m) => (
              <div key={m.en} className="rounded-2xl border border-slate-200 p-6">
                <div className="text-3xl">{m.flag}</div>
                <h3 className="mt-3 text-lg font-semibold text-slate-900">
                  {lang === 'ar' ? m.ar : m.en}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {lang === 'ar' ? m.textAr : m.textEn}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

        </>
      )}

      {page === 'about' && (
        <>
      {/* About */}
      <section id="about" className="bg-white py-20">
        <div className="mx-auto max-w-6xl px-4">
          <div className="grid items-center gap-10 md:grid-cols-2">
            <div>
              <h2 className="text-3xl font-bold tracking-tight text-slate-900 md:text-4xl">
                {c.aboutTitle1}
                <span className="text-emerald-700">{c.aboutTitle2}</span>
              </h2>
              <p className="mt-6 leading-relaxed text-slate-600">{c.aboutP1}</p>
              <p className="mt-4 leading-relaxed text-slate-600">{c.aboutP2}</p>
              <div className="mt-8 space-y-3">
                {c.aboutPoints.map((pt) => (
                  <div key={pt} className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                    <p className="text-sm text-slate-600">{pt}</p>
                  </div>
                ))}
              </div>
              <div className="mt-8 flex items-center gap-3 rounded-xl bg-slate-50 p-4">
                <Building2 className="h-6 w-6 shrink-0 text-emerald-700" />
                <p className="text-sm text-slate-600">
                  {lang === 'ar'
                    ? 'شركة مسجلة رسمياً في قوانغتشو، الصين — الرخصة التجارية متاحة عند الطلب.'
                    : 'A registered company in Guangzhou, China — business license available on request.'}
                </p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <img
                src="/images/founder-dubai-office.jpg"
                alt="Founder at our Dubai office"
                className="aspect-[4/5] w-full rounded-2xl object-cover"
              />
              <img
                src="/images/founder-dubai-award.jpg"
                alt="Founder receiving an award in Dubai"
                className="aspect-[4/5] w-full rounded-2xl object-cover"
              />
              <img
                src="/images/founder-dubai-tv.jpg"
                alt="Founder at a Dubai media center"
                className="col-span-2 aspect-video w-full rounded-2xl object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Operations gallery */}
      <section className="bg-slate-50 py-20">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 md:text-4xl">
            {lang === 'ar' ? 'من داخل عملياتنا' : 'Inside Our Operation'}
          </h2>
          <p className="mt-3 max-w-2xl text-slate-600">
            {lang === 'ar'
              ? 'فريق حقيقي، مكتب حقيقي، عمل حقيقي — هذه هي كواليسنا اليومية في قوانغتشو.'
              : 'A real team, a real office, real work — this is our day-to-day in Guangzhou.'}
          </p>
          <div className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {[
              { src: '/images/ops-social-media.jpg', en: 'Social media operations desk', ar: 'قسم تشغيل وسائل التواصل' },
              { src: '/images/ops-phone-wall.jpg', en: 'Our device wall for content ops', ar: 'جدار الأجهزة لإدارة المحتوى' },
              { src: '/images/ops-monitoring.jpg', en: 'Monitoring 100+ accounts live', ar: 'مراقبة أكثر من ١٠٠ حساب مباشرة' },
              { src: '/images/ops-business-meeting.jpg', en: 'Business matching event', ar: 'فعالية تواصل تجاري' },
            ].map((img) => (
              <figure key={img.src}>
                <img
                  src={img.src}
                  alt={img.en}
                  className="aspect-square w-full rounded-2xl object-cover"
                />
                <figcaption className="mt-2 text-center text-xs text-slate-500">
                  {lang === 'ar' ? img.ar : img.en}
                </figcaption>
              </figure>
            ))}
          </div>
          <div className="mt-8 overflow-hidden rounded-2xl">
            <img
              src="/images/team-guangzhou.jpg"
              alt="Our team in Guangzhou"
              className="aspect-[21/9] w-full object-cover"
            />
            <p className="bg-slate-900 py-3 text-center text-sm text-white">
              {lang === 'ar' ? 'فريقنا في قوانغتشو 🇨🇳' : 'Our team in Guangzhou 🇨🇳'}
            </p>
          </div>
        </div>
      </section>

      {/* Team certifications */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 md:text-4xl">
            {lang === 'ar' ? 'شهادات واعتمادات الفريق' : 'Team Certifications'}
          </h2>
          <p className="mt-3 max-w-2xl text-slate-600">
            {lang === 'ar'
              ? 'شهادات حقيقية حصل عليها مؤسسنا وفريقنا — كل شهادة تحمل رقماً يمكن التحقق منه. هذه اعتمادات مهارات فردية وليست شراكات تجارية مع الجهات المصدرة.'
              : 'Real certificates earned by our founder and team — every certificate carries a verifiable ID number. These are individual skill certifications, not commercial partnerships with the issuing organizations.'}
          </p>
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { src: '/images/cert-alibaba-clouder.jpg', en: 'Alibaba Cloud Apsara Clouder — Large Model Agent Certification · ID CLDM02250702415207 · valid to Jul 2027', ar: 'اعتماد Alibaba Cloud Apsara Clouder للنماذج الكبيرة · صالح حتى يوليو ٢٠٢٧' },
              { src: '/images/cert-ai-trainer-advanced.jpg', en: 'Alibaba DAMO Academy — AI Trainer (Advanced) · No. AIT250711175729000143', ar: 'أكاديمية علي بابا DAMO — مدرب ذكاء اصطناعي (متقدم) · برقم يمكن التحقق منه' },
              { src: '/images/cert-ai-trainer-junior.jpg', en: 'Alibaba DAMO Academy — AI Trainer (Junior) · No. AIT250711171229000180', ar: 'أكاديمية علي بابا DAMO — مدرب ذكاء اصطناعي (مبتدئ) · برقم يمكن التحقق منه' },
              { src: '/images/cert-rpa.jpg', en: 'Yingdao Academy — RPA Skills Certificate · No. YD2025068518', ar: 'أكاديمية Yingdao — شهادة مهارات RPA · برقم يمكن التحقق منه' },
            ].map((cert) => (
              <figure key={cert.src} className="rounded-2xl border border-slate-200 bg-slate-50 p-3">
                <img
                  src={cert.src}
                  alt={cert.en}
                  loading="lazy"
                  className="aspect-[3/2] w-full rounded-xl object-cover"
                />
                <figcaption className="mt-3 text-xs leading-relaxed text-slate-500">
                  {lang === 'ar' ? cert.ar : cert.en}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="bg-slate-50 py-20">
        <div className="mx-auto max-w-3xl px-4">
          <h2 className="text-center text-3xl font-bold tracking-tight text-slate-900 md:text-4xl">{c.faqTitle}</h2>
          <Accordion type="single" collapsible className="mt-10">
            {c.faqs.map((f, i) => (
              <AccordionItem key={i} value={`item-${i}`}>
                <AccordionTrigger className="text-start text-base font-semibold">{f.q}</AccordionTrigger>
                <AccordionContent className="leading-relaxed text-slate-600">{f.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

        </>
      )}

      {page === 'terms' && (
        <section className="bg-white py-16">
          <div className="mx-auto max-w-3xl px-4">
            <h1 className="text-3xl font-bold tracking-tight text-slate-900">
              {lang === 'ar' ? 'الشروط وإخلاء المسؤولية' : 'Terms & Disclaimer'}
            </h1>
            <p className="mt-3 text-sm text-slate-500">
              {lang === 'ar'
                ? 'آخر تحديث: أغسطس ٢٠٢٦ — تنطبق هذه الشروط على جميع الخدمات المقدمة من SourceToGulf / Papa Claw Marketing Technology Co., Ltd.'
                : 'Last updated: August 2026 — These terms apply to all services provided by SourceToGulf / Papa Claw Marketing Technology Co., Ltd. (Guangzhou, China).'}
            </p>
            <div className="mt-8 space-y-8">
              {[
                {
                  en: '1. Our Role',
                  ar: '١. دورنا',
                  bodyEn: 'We act as your purchasing agent in China, following your instructions to source, inspect, consolidate and ship goods. We do not manufacture, own, or resell any products. The purchase relationship for the goods themselves exists between you and the supplier.',
                  bodyAr: 'نعمل كوكيل شراء لك في الصين، وننفذ تعليماتك في البحث عن البضاعة وفحصها وتجميعها وشحنها. نحن لا نصنّع ولا نملك ولا نعيد بيع أي منتجات. علاقة الشراء الخاصة بالبضاعة نفسها قائمة بينك وبين المورد.',
                },
                {
                  en: '2. Quotes & Payment',
                  ar: '٢. الأسعار والدفع',
                  bodyEn: 'All orders require 100% advance payment — goods cost, our 5% service fee and estimated shipping — before we purchase anything on your behalf. We do not purchase on credit and do not offer cash on delivery. Shipping is quoted as an estimate; after packing we reconcile the actual cost: any overpayment is refunded, any shortfall is invoiced and must be settled before dispatch. Prices are quoted in USD; local currency figures are indicative and use approximate exchange rates.',
                  bodyAr: 'جميع الطلبات تتطلب دفع ١٠٠٪ مقدماً — تكلفة البضاعة وعمولتنا ٥٪ والشحن التقديري — قبل أن نشتري أي شيء نيابة عنك. لا نشتري بالآجل ولا نوفر الدفع عند الاستلام. الشحن يُسعَّر تقديرياً؛ وبعد التغليف نسوّي التكلفة الفعلية: أي زيادة تُعاد لك، وأي نقص يُفوتر ويُسدد قبل الإرسال. الأسعار بالدولار الأمريكي، والأرقام بالعملات المحلية استرشادية بأسعار صرف تقريبية.',
                },
                {
                  en: '3. Inspection Scope',
                  ar: '٣. نطاق الفحص',
                  bodyEn: 'Our inspection covers visual condition, quantity, and basic functionality. It is not laboratory testing, certification, or a guarantee against hidden or internal defects. When you approve the photos and videos of your goods, the goods are considered accepted for shipment.',
                  bodyAr: 'يغطي فحصنا الحالة الظاهرية والكمية والوظائف الأساسية. وهو ليس اختباراً مخبرياً ولا شهادة ولا ضماناً ضد العيوب الخفية أو الداخلية. عند موافقتك على صور وفيديوهات بضاعتك، تُعتبر البضاعة مقبولة للشحن.',
                },
                {
                  en: '4. Samples',
                  ar: '٤. العينات',
                  bodyEn: 'Samples are provided "as is", for evaluation only, with no warranty of any kind. Minor differences between samples and bulk production (colour, material batch, packaging) are normal in wholesale markets and are not grounds for claims. Any purchase decision made on the basis of a sample is solely the buyer\'s responsibility, and we accept no liability arising from it.',
                  bodyAr: 'تُقدَّم العينات "كما هي"، لغرض التقييم فقط، وبدون أي ضمان من أي نوع. الفروقات البسيطة بين العينة والإنتاج بالجملة (اللون، دفعة الخامة، التغليف) أمر طبيعي في أسواق الجملة ولا تُعد سبباً للمطالبات. أي قرار شراء مبني على العينة هو مسؤولية المشتري وحده، ولا نتحمل أي مسؤولية ناشئة عنه.',
                },
                {
                  en: '5. Intellectual Property & Brand-Related Goods',
                  ar: '٥. الملكية الفكرية والبضاعة المشابهة للعلامات',
                  bodyEn: 'You confirm that the goods you ask us to source do not infringe any trademark, copyright, design or patent. If you request goods that resemble branded designs, you do so entirely at your own risk: you bear full responsibility for any legal claims, customs seizures, fines or losses, and you indemnify us against all related consequences. We reserve the right to refuse any sourcing request at our discretion. Our role is limited to sourcing and logistics services; we accept no intellectual-property liability whatsoever.',
                  bodyAr: 'تقرّ بأن البضاعة التي تطلب منا توفيرها لا تنتهك أي علامة تجارية أو حقوق نشر أو تصميم أو براءة اختراع. وإذا طلبت بضاعة تشبه تصاميم علامات معروفة، فذلك على مسؤوليتك الكاملة وحدك: تتحمل المسؤولية الكاملة عن أي مطالبات قانونية أو مصادرة جمركية أو غرامات أو خسائر، وتعوّضنا عن جميع العواقب المترتبة على ذلك. نحتفظ بحق رفض أي طلب بحث وفق تقديرنا. دورنا يقتصر على خدمات التوريد واللوجستيات، ولا نتحمل أي مسؤولية متعلقة بالملكية الفكرية مهما كانت.',
                },
                {
                  en: '6. Customs, Compliance & Prohibited Items',
                  ar: '٦. الجمارك والامتثال والمواد الممنوعة',
                  bodyEn: 'You are the importer of record and are responsible for import compliance, duties, taxes and certifications (including SABER for Saudi Arabia) unless otherwise agreed in writing. We advise on Gulf compliance in good faith, but we are not liable for customs seizure, delays, fines or destruction of goods. We will inform you before purchase if we identify an obvious compliance risk.',
                  bodyAr: 'أنت المستورد المسجل والمسؤول عن الامتثال الجمركي والرسوم والضرائب والشهادات (بما فيها سابر للسعودية) ما لم يُتفق كتابياً على غير ذلك. ننصحك بحسن نية بشأن الامتثال الخليجي، لكننا لا نتحمل المسؤولية عن مصادرة الجمارك أو التأخير أو الغرامات أو إتلاف البضاعة. سنخبرك قبل الشراء إذا رصدنا مخاطرة امتثال واضحة.',
                },
                {
                  en: '7. Shipping & Delivery',
                  ar: '٧. الشحن والتوصيل',
                  bodyEn: 'All transit times are estimates. We are not liable for delays caused by carriers, weather, holidays (including Ramadan and National Days), or customs inspections. Cargo insurance is available on request at additional cost. Risk transfers to the carrier upon handover unless door-to-door terms are agreed in writing.',
                  bodyAr: 'جميع مدد الشحن تقديرية. لا نتحمل المسؤولية عن التأخير الناتج عن شركات الشحن أو الطقس أو الأعياد (بما فيها رمضان والأيام الوطنية) أو التفتيش الجمركي. تأمين الشحنة متاح عند الطلب بتكلفة إضافية. تنتقل المخاطر إلى شركة الشحن عند التسليم ما لم تُتفق كتابياً شروط التوصيل حتى الباب.',
                },
                {
                  en: '8. Returns & Refunds',
                  ar: '٨. الإرجاع والاسترداد',
                  bodyEn: 'Once goods are purchased from suppliers on your behalf, orders cannot be cancelled or refunded. Defects identified during our inspection are exchanged or returned to the supplier before shipping at no extra cost to you. After you approve the goods and they are dispatched, no returns or refunds are possible.',
                  bodyAr: 'بعد شراء البضاعة من الموردين نيابة عنك، لا يمكن إلغاء الطلب أو استرداد المبلغ. العيوب التي نكتشفها أثناء الفحص تُستبدل أو تُعاد للمورد قبل الشحن دون تكلفة إضافية عليك. بعد موافقتك على البضاعة وإرسالها، لا يكون الإرجاع أو الاسترداد ممكناً.',
                },
                {
                  en: '9. Limitation of Liability',
                  ar: '٩. حدود المسؤولية',
                  bodyEn: 'Our total liability for any order shall not exceed the service fee actually paid to us for that order. We are not liable for indirect losses, lost profits, market changes, or the resale performance of any product.',
                  bodyAr: 'لا تتجاوز مسؤوليتنا الإجمالية عن أي طلب قيمة العمولة المدفوعة لنا فعلياً عن ذلك الطلب. ولا نتحمل المسؤولية عن الخسائر غير المباشرة أو الأرباح الفائتة أو تغيرات السوق أو أداء إعادة بيع أي منتج.',
                },
                {
                  en: '10. Fraud Warning — Protect Yourself',
                  ar: '١٠. تحذير من الاحتيال — احمِ نفسك',
                  bodyEn: 'We communicate and invoice only through this website, the email Robin@papaclaw.cn, and WhatsApp +971 58 514 6139. We will never ask you to pay into a personal bank account. If you receive an invoice or payment request claiming to be from us through any other channel, contact us on the number above before paying.',
                  bodyAr: 'نتواصل ونفوتر فقط عبر هذا الموقع، والبريد Robin@papaclaw.cn، وواتساب +971 58 514 6139. لن نطلب منك أبداً الدفع إلى حساب بنكي شخصي. إذا استلمت فاتورة أو طلب دفع يدّعي أنه منا عبر أي قناة أخرى، تواصل معنا على الرقم أعلاه قبل الدفع.',
                },
                {
                  en: '11. Changes & Contact',
                  ar: '١١. التعديلات والتواصل',
                  bodyEn: 'We may update these terms from time to time; the version published on this page applies to new orders from its date of publication. For any questions about these terms, contact Robin@papaclaw.cn.',
                  bodyAr: 'قد نحدّث هذه الشروط من وقت لآخر؛ وتسري النسخة المنشورة في هذه الصفحة على الطلبات الجديدة من تاريخ نشرها. لأي استفسار حول هذه الشروط، راسلنا على Robin@papaclaw.cn.',
                },
              ].map((s) => (
                <div key={s.en}>
                  <h2 className="text-lg font-bold text-slate-900">{lang === 'ar' ? s.ar : s.en}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{lang === 'ar' ? s.bodyAr : s.bodyEn}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Final CTA */}
      <section className="bg-gradient-to-r from-amber-400 to-amber-500 py-16">
        <div className="mx-auto max-w-4xl px-4 text-center">
          <h2 className="text-3xl font-extrabold tracking-tight text-emerald-950 md:text-4xl">{c.finalTitle}</h2>
          <p className="mx-auto mt-4 max-w-2xl text-emerald-950/80">{c.finalSub}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <a href={wa} target="_blank" rel="noreferrer">
              <Button size="lg" className="bg-emerald-800 text-base hover:bg-emerald-900">
                <MessageCircle className="me-2 h-5 w-5" /> {c.finalCta1}
              </Button>
            </a>
            <a href={`mailto:${c.email}`}>
              <Button
                size="lg"
                variant="outline"
                className="border-emerald-900/40 bg-transparent text-base text-emerald-950 hover:bg-emerald-900/10 hover:text-emerald-950"
              >
                {c.email}
              </Button>
            </a>
          </div>
          <p className="mt-6 text-sm font-medium text-emerald-950/70" dir="ltr">
            WhatsApp: +971 58 514 6139
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-950 py-14 text-slate-400">
        <div className="mx-auto max-w-6xl px-4">
          <div className="grid gap-10 md:grid-cols-4">
            {/* Brand & company */}
            <div>
              <div className="flex items-center gap-2">
                <img src="/images/logo.png" alt="SourceToGulf logo" className="h-8 w-8 object-contain" />
                <span className="font-bold text-white">
                  Source<span className="text-emerald-500">To</span>Gulf
                </span>
              </div>
              <p className="mt-4 text-sm leading-relaxed">
                {lang === 'ar'
                  ? 'وكيل استيراد من الصين للسوق الخليجي — بحث عن البضاعة، فحص، تجميع، وشحن حتى الباب.'
                  : 'China sourcing agent for the Gulf — product sourcing, inspection, consolidation and door-to-door shipping.'}
              </p>
              <p className="mt-4 text-xs leading-relaxed text-slate-500">
                Papa Claw Marketing Technology Co., Ltd.
                <br />
                广州爬爬虾科技有限公司
                <br />
                {lang === 'ar' ? 'قوانغتشو، الصين' : 'Guangzhou, China'}
              </p>
            </div>

            {/* Services */}
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
                {lang === 'ar' ? 'خدماتنا' : 'Services'}
              </h3>
              <ul className="mt-4 space-y-2 text-sm">
                {lang === 'ar'
                  ? ['البحث عن البضاعة', 'فحص الجودة', 'تجميع الشحنات', 'الشحن إلى الخليج', 'تصوير المحتوى', 'إرسال العينات'].map((s) => (
                      <li key={s}><button onClick={() => go('home', 'services')} className="hover:text-white">{s}</button></li>
                    ))
                  : ['Product Sourcing', 'Quality Inspection', 'Consolidation & Packing', 'Shipping to the Gulf', 'Product Content', 'Sample Service'].map((s) => (
                      <li key={s}><button onClick={() => go('home', 'services')} className="hover:text-white">{s}</button></li>
                    ))}
              </ul>
            </div>

            {/* Markets */}
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
                {lang === 'ar' ? 'الأسواق' : 'Markets'}
              </h3>
              <ul className="mt-4 space-y-2 text-sm">
                {(lang === 'ar'
                  ? ['الإمارات (دبي)', 'السعودية (سابر)', 'الكويت', 'قطر', 'البحرين', 'عُمان']
                  : ['UAE (Dubai)', 'Saudi Arabia (SABER)', 'Kuwait', 'Qatar', 'Bahrain', 'Oman']
                ).map((s) => (
                  <li key={s}><button onClick={() => go('markets', 'markets')} className="hover:text-white">{s}</button></li>
                ))}
              </ul>
            </div>

            {/* Contact & social */}
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
                {lang === 'ar' ? 'تواصل معنا' : 'Contact'}
              </h3>
              <ul className="mt-4 space-y-2 text-sm">
                <li>
                  <a href={wa} target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:text-white" dir="ltr">
                    <MessageCircle className="h-4 w-4" /> +971 58 514 6139
                  </a>
                </li>
                <li>
                  <a href="mailto:Robin@papaclaw.cn" className="hover:text-white">Robin@papaclaw.cn</a>
                </li>
                <li className="flex items-center gap-2">
                  <MapPin className="h-4 w-4" /> {c.location}
                </li>
              </ul>
              <div className="mt-5 flex flex-wrap items-center gap-3">
                <a href="https://www.facebook.com/profile.php?id=61591873976787" target="_blank" rel="noreferrer" aria-label="Facebook" className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-800 hover:bg-emerald-600">
                  <Facebook className="h-4 w-4" />
                </a>
                <a href="https://www.tiktok.com/@papaclawsourcetogulf" target="_blank" rel="noreferrer" aria-label="TikTok" className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-800 hover:bg-emerald-600">
                  <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
                    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/>
                  </svg>
                </a>
                <a href="#" aria-label="Instagram" className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-800 hover:bg-emerald-600">
                  <Instagram className="h-4 w-4" />
                </a>
                <a href={wa} target="_blank" rel="noreferrer" aria-label="WhatsApp" className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-800 hover:bg-emerald-600">
                  <MessageCircle className="h-4 w-4" />
                </a>
                <a href="https://www.xiaohongshu.com/user/profile/67826e02000000000803d4a3?xsec_token=AB2bc2ZvndjF7gy3O5dibDQxAr3YHgIIS7UZc2b0mvMpQ%3D&xsec_source=pc_search" target="_blank" rel="noreferrer" aria-label="小红书" className="rounded-full bg-slate-800 px-3 py-2 text-xs hover:bg-emerald-600">小红书</a>
                <span className="rounded-full bg-slate-800 px-3 py-2 text-xs">微信公众号</span>
              </div>
            </div>
          </div>
          {/* Footer trust badges — all factual */}
          <div className="mt-10 flex flex-wrap items-center justify-center gap-3 border-t border-slate-800 pt-8">
            {[
              { icon: ShieldCheck, en: 'SSL Secured Website', ar: 'موقع مؤمّن SSL' },
              { icon: Building2, en: 'Registered Company in Guangzhou — License on Request', ar: 'شركة مسجلة في قوانغتشو — الرخصة عند الطلب' },
              { icon: CheckCircle2, en: 'SF Express Signed Corporate Account', ar: 'حساب شركات موقّع مع SF Express' },
              { icon: MessageCircle, en: 'Verified WhatsApp Business', ar: 'واتساب أعمال موثّق' },
              { icon: FileText, en: 'Formal Invoice for Every Order', ar: 'فاتورة رسمية لكل طلب' },
              { icon: VideoIcon, en: 'Live Video Verification Anytime', ar: 'تحقق بالفيديو المباشر في أي وقت' },
            ].map((b) => (
              <span key={b.en} className="flex items-center gap-2 rounded-full bg-slate-900 px-4 py-2 text-xs text-slate-300 ring-1 ring-slate-800">
                <b.icon className="h-4 w-4 text-emerald-500" />
                {lang === 'ar' ? b.ar : b.en}
              </span>
            ))}
          </div>

          <div className="mt-12 border-t border-slate-800 pt-6 text-center text-xs text-slate-600">
            <p>
              © {new Date().getFullYear()} SourceToGulf.com · Papa Claw Marketing Technology Co., Ltd. — {c.copyright}
            </p>
            <button onClick={() => go('terms')} className="mt-3 text-slate-500 underline underline-offset-2 hover:text-slate-300">
              {lang === 'ar' ? 'الشروط وإخلاء المسؤولية' : 'Terms & Disclaimer'}
            </button>
          </div>
        </div>
      </footer>

      {/* WhatsApp float */}
      <a
        href={wa}
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-6 end-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500 shadow-lg transition-transform hover:scale-110"
        aria-label="WhatsApp"
      >
        <MessageCircle className="h-7 w-7 text-white" />
      </a>
    </div>
  )
}
