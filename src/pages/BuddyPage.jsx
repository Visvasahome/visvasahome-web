import React, { useState, useEffect } from 'react';
import SEO from '../components/SEO.jsx';
import { Link, useSearchParams } from 'react-router-dom';
import {
  ChevronDown, ArrowRight, Wallet, Share2,
  Clock, ShieldCheck, CheckCircle2, Star
} from 'lucide-react';
import {
  PartnerHeaderBar,
  PartnerFooter,
} from '../components/PartnerNavFooter.jsx';
import { VALID_PB_LANGS } from '../data/partnerLanguages.js';
import { buddyContentByLang } from '../data/buddyTranslations.js';

const sectionTagsByLang = {
  en: {
    tagHero: 'Visvasa Referral Partner Program',
    tagSteps: 'Simple 3-Step Process',
    tagBenefits: 'Why Become a Buddy',
    tagFaq: 'Got Questions?',
    howAnchor: 'See 3-step guide',
    calcEyebrow: 'Earnings Estimator',
    calcTitle: 'Calculate your monthly Buddy bonus',
    calcReferralsLabel: 'Successful referrals per month',
    calcPerRef: 'up to ₹3,000 per Pro joined',
    calcChecks: [
      'Zero service shifts required — refer from anywhere',
      'Automatic link & code tracking inside the app',
      'Direct payout to your bank account via PAN',
    ],
    switchToPro: 'Looking to join as a service Pro instead?',
    switchToProBtn: 'Switch to Professional',
    stats: [
      { value: '₹3,000', label: 'Per Referral' },
      { value: '₹0', label: 'Joining Fee' },
      { value: '45 Days', label: 'Lead Validity' },
    ],
    perks: [
      { title: 'Zero Service Shifts', desc: 'Buddy is 100% referral-only — you do not take cleaning or home shifts.' },
      { title: 'Unlimited Referrals', desc: 'Refer 1 or 50+ verified Pros every month with zero earnings cap.' },
      { title: '1-Tap WhatsApp Share', desc: 'Send your unique referral code straight from the app on WhatsApp.' },
      { title: 'Direct Bank Payouts', desc: 'Rewards land automatically in your registered bank account after onboarding.' },
    ],
  },
  hi: {
    tagHero: 'Visvasa रेफरल पार्टनर प्रोग्राम',
    tagSteps: 'सरल 3-स्टेप प्रोसेस',
    tagBenefits: 'Buddy क्यों बनें',
    tagFaq: 'अक्सर पूछे जाने वाले सवाल',
    howAnchor: '3-स्टेप गाइड देखें',
    calcEyebrow: 'कमाई कैलकुलेटर',
    calcTitle: 'अपनी मासिक Buddy कमाई का अनुमान लगाएं',
    calcReferralsLabel: 'हर महीने सफल रेफरल',
    calcPerRef: 'प्रति Pro जुड़ने पर ₹3,000 तक',
    calcChecks: [
      'कोई सर्विस शिफ्ट नहीं — कहीं से भी रेफर करें',
      'ऐप के अंदर ऑटोमैटिक रेफरल कोड ट्रैकिंग',
      'PAN वेरिफिकेशन के साथ सीधे बैंक खाते में पेआउट',
    ],
    switchToPro: 'क्या आप खुद सर्विस प्रोफेशनल के रूप में जुड़ना चाहते हैं?',
    switchToProBtn: 'प्रोफेशनल पेज देखें',
    stats: [
      { value: '₹3,000', label: 'प्रति रेफरल' },
      { value: '₹0', label: 'जॉइनिंग शुल्क' },
      { value: '45 दिन', label: 'रेफरल वैधता' },
    ],
    perks: [
      { title: 'कोई सर्विस शिफ्ट नहीं', desc: 'Buddy पूरी तरह रेफरल प्रोग्राम है — आपको घर जाकर काम नहीं करना।' },
      { title: 'असीमित रेफरल', desc: 'हर महीने जितने चाहें उतने लोगों को रेफर करें — कमाई की कोई सीमा नहीं।' },
      { title: 'WhatsApp पर आसान शेयर', desc: 'ऐप से 1-टैप में अपना रेफरल कोड WhatsApp पर साझा करें।' },
      { title: 'सीधे बैंक में भुगतान', desc: 'प्रोफेशनल के जुड़ने पर इनाम सीधे आपके बैंक खाते में आता है।' },
    ],
  },
  bn: {
    tagHero: 'Visvasa রেফারেল পার্টনার প্রোগ্রাম',
    tagSteps: 'সহজ ৩টি ধাপ',
    tagBenefits: 'কেন Buddy হবেন',
    tagFaq: 'প্রশ্ন আছে?',
    howAnchor: '৩টি ধাপ দেখুন',
    calcEyebrow: 'আয় ক্যালকুলেটর',
    calcTitle: 'আপনার মাসিক Buddy বোনাস হিসাব করুন',
    calcReferralsLabel: 'প্রতি মাসে সফল রেফারেল',
    calcPerRef: 'প্রতি Pro যোগদানে ₹3,000 পর্যন্ত',
    calcChecks: [
      'কোনো সার্ভিস শিফট লাগবে না — যেকোনো জায়গা থেকে রেফার করুন',
      'অ্যাপের ভেতরেই স্বয়ংক্রিয় রেফারেল ট্র্যাকিং',
      'PAN সহ সরাসরি ব্যাংক অ্যাকাউন্টে পেমেন্ট',
    ],
    switchToPro: 'আপনি কি নিজেই সার্ভিস প্রফেশনাল হিসেবে যোগ দিতে চান?',
    switchToProBtn: 'প্রফেশনাল পেজ দেখুন',
    stats: [
      { value: '₹3,000', label: 'প্রতি রেফারেল' },
      { value: '₹0', label: 'যোগদান ফি' },
      { value: '45 দিন', label: 'রেফারেল মেয়াদ' },
    ],
    perks: [
      { title: 'কোনো শিফট নেই', desc: 'Buddy শুধু রেফারেলের জন্য — আপনাকে সার্ভিস শিফট করতে হবে না।' },
      { title: 'সীমাহীন রেফারেল', desc: 'মাসে যত খুশি যোগ্য Pro রেফার করুন, কোনো আয়ের সীমা নেই।' },
      { title: '১-ট্যাপ WhatsApp শেয়ার', desc: 'অ্যাপ থেকে সরাসরি WhatsApp-এ আপনার ইউনিক কোড পাঠান।' },
      { title: 'সরাসরি ব্যাংক পেআউট', desc: 'রেফার করা প্রো যুক্ত হলেই টাকা সরাসরি ব্যাংকে চলে আসে।' },
    ],
  },
  te: {
    tagHero: 'Visvasa రిఫరల్ పార్టనర్ ప్రోగ్రామ్',
    tagSteps: 'సులభమైన 3 దశలు',
    tagBenefits: 'Buddy ఎందుకు కావాలి',
    tagFaq: 'ప్రశ్నలు ఉన్నాయా?',
    howAnchor: '3 దశలు చూడండి',
    calcEyebrow: 'ఆదాయ అంచనా',
    calcTitle: 'మీ నెలవారీ Buddy బోనస్‌ను లెక్కించండి',
    calcReferralsLabel: 'నెలకు విజయవంతమైన రిఫరల్స్',
    calcPerRef: 'ఒక్కో Pro చేరికకు ₹3,000 వరకు',
    calcChecks: [
      'ఎలాంటి సర్వీస్ షిఫ్టులు అవసరం లేదు',
      'యాప్‌లో ఆటోమేటిక్ కోడ్ ట్రాకింగ్',
      'PAN ద్వారా నేరుగా బ్యాంక్ ఖాతాలోకి పేఅవుట్',
    ],
    switchToPro: 'మీరు స్వయంగా సర్వీస్ ప్రొఫెషనల్‌గా చేరాలనుకుంటున్నారా?',
    switchToProBtn: 'ప్రొఫెషనల్ పేజీకి వెళ్లండి',
    stats: [
      { value: '₹3,000', label: 'ప్రతి రిఫరల్' },
      { value: '₹0', label: 'జాయినింగ్ ఫీజు' },
      { value: '45 రోజులు', label: 'వాలిడిటీ' },
    ],
    perks: [
      { title: 'సర్వీస్ షిఫ్టులు లేవు', desc: 'Buddy కేవలం రిఫరల్ మాత్రమే — మీరు ఎక్కడికీ వెళ్లి పని చేయాల్సిన పని లేదు.' },
      { title: 'అపరిమిత రిఫరల్స్', desc: 'నెలకు ఎంతమంది నైనా రిఫర్ చేయండి — ఆదాయంపై పరిమితి లేదు.' },
      { title: 'WhatsApp షేర్', desc: 'యాప్ నుండి నేరుగా WhatsApp ద్వారా మీ కోడ్ షేర్ చేయండి.' },
      { title: 'నేరుగా బ్యాంక్ ఖాతాలో చెల్లింపు', desc: 'ఆన్‌బోర్డింగ్ పూర్తయిన తర్వాత బోనస్ నేరుగా బ్యాంక్ ఖాతాకు చేరుతుంది.' },
    ],
  },
  kn: {
    tagHero: 'Visvasa ರೆಫರಲ್ ಪಾರ್ಟ್ನರ್ ಪ್ರೋಗ್ರಾಂ',
    tagSteps: 'ಸುಲಭ 3 ಹಂತಗಳು',
    tagBenefits: 'Buddy ಏಕೆ ಆಗಬೇಕು',
    tagFaq: 'ಪ್ರಶ್ನೆಗಳಿವೆಯೇ?',
    howAnchor: '3 ಹಂತಗಳನ್ನು ನೋಡಿ',
    calcEyebrow: 'ಆದಾಯ ಅಂದಾಜು',
    calcTitle: 'ನಿಮ್ಮ ಮಾಸಿಕ Buddy ಬೋನಸ್ ಲೆಕ್ಕ ಹಾಕಿ',
    calcReferralsLabel: 'ತಿಂಗಳಿಗೆ ಯಶಸ್ವಿ ರೆಫರಲ್‌ಗಳು',
    calcPerRef: 'ಪ್ರತಿ Pro ಸೇರ್ಪಡೆಗೆ ₹3,000 ವರೆಗೆ',
    calcChecks: [
      'ಯಾವುದೇ ಸೇವಾ ಶಿಫ್ಟ್ ಅಗತ್ಯವಿಲ್ಲ',
      'ಆ್ಯಪ್‌ನಲ್ಲಿ ಸ್ವಯಂಚಾಲಿತ ರೆಫರಲ್ ಟ್ರ್ಯಾಕಿಂಗ್',
      'PAN ಮೂಲಕ ನೇರ ಬ್ಯಾಂಕ್ ಖಾತೆಗೆ ಪಾವತಿ',
    ],
    switchToPro: 'ನೀವೇ ಸರ್ವಿಸ್ ಪ್ರೊಫೆಷನಲ್ ಆಗಿ ಸೇರಲು ಬಯಸುವಿರಾ?',
    switchToProBtn: 'ಪ್ರೊಫೆಷನಲ್ ಪುಟಕ್ಕೆ ಹೋಗಿ',
    stats: [
      { value: '₹3,000', label: 'ಪ್ರತಿ ರೆಫರಲ್' },
      { value: '₹0', label: 'ಸೇರ್ಪಡೆ ಶುಲ್ಕ' },
      { value: '45 ದಿನಗಳು', label: 'ಅವಧಿ' },
    ],
    perks: [
      { title: 'ಶಿಫ್ಟ್‌ಗಳಿಲ್ಲ', desc: 'Buddy ಕೇವಲ ರೆಫರಲ್ ಪಾತ್ರವಾಗಿದೆ — ನೀವು ಸೇವಾ ಶಿಫ್ಟ್ ಮಾಡಬೇಕಾಗಿಲ್ಲ.' },
      { title: 'ಅನಿಯಮಿತ ರೆಫರಲ್‌ಗಳು', desc: 'ತಿಂಗಳಿಗೆ ಎಷ್ಟು ಮಂದಿಯನ್ನಾದರೂ ರೆಫರ್ ಮಾಡಿ — ಗಳಿಕೆಗೆ ಮಿತಿ ಇಲ್ಲ.' },
      { title: 'WhatsApp ಶೇರ್', desc: 'ಆ್ಯಪ್‌ನಿಂದ ನೇರವಾಗಿ WhatsApp ಮೂಲಕ ನಿಮ್ಮ ಕೋಡ್ ಹಂಚಿಕೊಳ್ಳಿ.' },
      { title: 'ನೇರ ಬ್ಯಾಂಕ್ ಪಾವತಿ', desc: 'ಪ್ರೊಫೆಷನಲ್ ಸೇರಿದ ನಂತರ ಬೋನಸ್ ನೇರವಾಗಿ ನಿಮ್ಮ ಬ್ಯಾಂಕ್ ಖಾತೆಗೆ ಬರುತ್ತದೆ.' },
    ],
  },
  ta: {
    tagHero: 'Visvasa ரெஃபரல் பார்ட்னர் திட்டம்',
    tagSteps: 'எளிய 3 படிகள்',
    tagBenefits: 'ஏன் Buddy ஆக வேண்டும்',
    tagFaq: 'கேள்விகள் உள்ளனவா?',
    howAnchor: '3 படிகளைப் பார்க்கவும்',
    calcEyebrow: 'வருமான மதிப்பீட்டாளர்',
    calcTitle: 'உங்கள் மாதாந்திர Buddy போனஸைக் கணக்கிடுங்கள்',
    calcReferralsLabel: 'மாதத்திற்கு வெற்றிகரமான பரிந்துரைகள்',
    calcPerRef: 'ஒவ்வொரு Pro சேர்க்கைக்கும் ₹3,000 வரை',
    calcChecks: [
      'சேவை ஷிப்டுகள் தேவையில்லை — எங்கிருந்தும் பரிந்துரைக்கலாம்',
      'ஆப்பில் தானியங்கி பரிந்துரை கண்காணிப்பு',
      'PAN மூலம் நேரடியாக வங்கிக் கணக்கில் பணம்',
    ],
    switchToPro: 'நீங்கள் சேவை நிபுணராக (Pro) சேர விரும்புகிறீர்களா?',
    switchToProBtn: 'Professional பக்கத்திற்கு செல்லவும்',
    stats: [
      { value: '₹3,000', label: 'ஒரு பரிந்துரைக்கு' },
      { value: '₹0', label: 'சேர்க்கை கட்டணம்' },
      { value: '45 நாட்கள்', label: 'செல்லுபடியாகும் காலம்' },
    ],
    perks: [
      { title: 'ஷிப்டுகள் இல்லை', desc: 'Buddy என்பது பரிந்துரை மட்டுமே — நீங்கள் வீட்டு வேலை ஷிப்ட் எடுக்கத் தேவையில்லை.' },
      { title: 'வரம்பற்ற பரிந்துரைகள்', desc: 'ஒவ்வொரு மாதமும் எத்தனை பேரை வேண்டுமானாலும் பரிந்துரைக்கலாம்.' },
      { title: 'WhatsApp பகிர்வு', desc: 'ஆப்பில் இருந்து ஒரே தட்டில் WhatsApp மூலம் கோடைப் பகிரலாம்.' },
      { title: 'நேரடி வங்கிப் பணம்', desc: 'பரிந்துரைத்தவர் சேர்ந்தவுடன் பணம் நேரடியாக வங்கியில் வரும்.' },
    ],
  },
  mr: {
    tagHero: 'Visvasa रेफरल पार्टनर प्रोग्राम',
    tagSteps: 'सोपी 3-स्टेप प्रक्रिया',
    tagBenefits: 'Buddy का बनावे',
    tagFaq: 'काही प्रश्न आहेत?',
    howAnchor: '3-स्टेप गाइड पहा',
    calcEyebrow: 'कमाई कॅल्क्युलेटर',
    calcTitle: 'तुमचा मासिक Buddy बोनस मोजा',
    calcReferralsLabel: 'दरमहा यशस्वी रेफरल्स',
    calcPerRef: 'प्रत्येक Pro जॉइनिंगवर ₹3,000 पर्यंत',
    calcChecks: [
      'कोणत्याही सर्व्हिस शिफ्टची गरज नाही',
      'अॅपमध्ये ऑटोमॅटिक कोड ट्रॅकिंग',
      'PAN सह थेट बँक खात्यात पेमेंट',
    ],
    switchToPro: 'तुम्हाला स्वतः सर्व्हिस प्रोफेशनल म्हणून जोडायचे आहे का?',
    switchToProBtn: 'प्रोफेशनल पेज पहा',
    stats: [
      { value: '₹3,000', label: 'प्रति रेफरल' },
      { value: '₹0', label: 'जॉइनिंग फी' },
      { value: '45 दिवस', label: 'वैधता कालावधी' },
    ],
    perks: [
      { title: 'शिफ्ट नाही', desc: 'Buddy पूर्णपणे रेफरल रोल आहे — तुम्हाला कोणतीही सर्व्हिस शिफ्ट करावी लागत नाही.' },
      { title: 'अमर्यादित रेफरल्स', desc: 'दरमहा हवे तितके योग्य Pros रेफर करा, कमाईची मर्यादा नाही.' },
      { title: 'WhatsApp शेअर', desc: 'अॅपमधून एका क्लिकवर तुमचा कोड WhatsApp वर शेअर करा.' },
      { title: 'थेट बँक पेआउट', desc: 'रेफर केलेला Pro रुजू होताच बोनस थेट बँकेत जमा होतो.' },
    ],
  },
  gu: {
    tagHero: 'Visvasa રેફરલ પાર્ટનર પ્રોગ્રામ',
    tagSteps: 'સરળ 3-સ્ટેપ પ્રક્રિયા',
    tagBenefits: 'Buddy કેમ બનવું',
    tagFaq: 'પ્રશ્નો છે?',
    howAnchor: '3-સ્ટેપ ગાઈડ જુઓ',
    calcEyebrow: 'કમાણી કેલ્ક્યુલેટર',
    calcTitle: 'તમારું માસિક Buddy બોનસ ગણો',
    calcReferralsLabel: 'દર મહિને સફળ રેફરલ્સ',
    calcPerRef: 'દરેક Pro જોડાવા પર ₹3,000 સુધી',
    calcChecks: [
      'કોઈ સર્વિસ શિફ્ટની જરૂર નથી',
      'એપની અંદર ઓટોમેટિક કોડ ટ્રેકિંગ',
      'PAN સાથે સીધા બેંક ખાતામાં પેઆઉટ',
    ],
    switchToPro: 'શું તમે જાતે સર્વિસ પ્રોફेशनल તરીકે જોડાવા માંગો છો?',
    switchToProBtn: 'પ્રોફેશનલ પેજ જુઓ',
    stats: [
      { value: '₹3,000', label: 'પ્રતિ રેફરલ' },
      { value: '₹0', label: 'જોડાવાની ફી' },
      { value: '45 દિવસ', label: 'માન્યતા અવધિ' },
    ],
    perks: [
      { title: 'કોઈ શિફ્ટ નહીં', desc: 'Buddy ફક્ત રેફરલ માટે છે — તમારે કોઈ સર્વિસ શિફ્ટ લેવાની જરૂર નથી.' },
      { title: 'અમર્યાદિત રેફરલ્સ', desc: 'દર મહિને ગમે તેટલા યોગ્ય Pros રેફર કરો — કમાણીની કોઈ મર્યાદા નથી.' },
      { title: 'WhatsApp શેર', desc: 'એપમાંથી જ તમારો યુનિક કોડ WhatsApp પર તરત શેર કરો.' },
      { title: 'સીધું બેંક પેઆઉટ', desc: 'રેફર કરેલ Pro જોડાતા જ બોનસ સીધું બેંક ખાતામાં આવે છે.' },
    ],
  },
};

const perkIcons = [Clock, Wallet, Share2, ShieldCheck];
const REFERRAL_PRESETS = [1, 3, 5, 10, 15];

function PlayStoreBadgeIcon() {
  return (
    <svg width="20" height="22" viewBox="0 0 512 512" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
      <path d="M37.8 6.6C25.9 13.3 18.5 26.6 18.5 41.3V470.7c0 14.7 7.4 28 19.3 34.7L290 256 37.8 6.6z" fill="#2196F3" />
      <path d="M379.1 166.4 290 256l89.1 89.6 109.3-60.8c17.7-9.8 17.7-35.1 0-45L379.1 166.4z" fill="#0E1DC7" />
      <path d="M379.1 166.4 290 256 37.8 6.6c3.6-2.1 7.7-3.3 12-3.5 7.7-0.4 15.6 1.7 22.3 5.7l307.0 157.6z" fill="#E53935" />
      <path d="M290 256 37.8 505.4c3.6 2.1 7.7 3.3 12 3.5 7.7 0.4 15.6-1.7 22.3-5.7l307.0-157.6L290 256z" fill="#FFC107" />
    </svg>
  );
}

export default function BuddyPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [storedLang, setStoredLang] = useState(() => {
    try {
      const saved = window.localStorage.getItem('visvasa_lang');
      if (saved && VALID_PB_LANGS.includes(saved)) return saved;
    } catch {
      // Ignore storage access failures in private browsing
    }
    return 'en';
  });

  const paramLang = searchParams.get('language');
  const activeLang = (paramLang && VALID_PB_LANGS.includes(paramLang)) ? paramLang : storedLang;
  const [openFaq, setOpenFaq] = useState(0);
  const [referralCount, setReferralCount] = useState(5);

  useEffect(() => {
    document.documentElement.lang = activeLang;
    return () => {
      document.documentElement.lang = 'en';
    };
  }, [activeLang]);

  const handleLanguageChange = (langId) => {
    setStoredLang(langId);
    try {
      window.localStorage.setItem('visvasa_lang', langId);
    } catch {
      // Ignore storage failures
    }
    const next = new URLSearchParams(searchParams);
    next.set('language', langId);
    setSearchParams(next, { replace: true });
  };

  const langData = buddyContentByLang[activeLang] || buddyContentByLang.en;
  const tags = sectionTagsByLang[activeLang] || sectionTagsByLang.en;
  const estimatedPayout = `₹${(referralCount * 3000).toLocaleString('en-IN')}`;

  return (
    <div style={{
      background: '#F7F7F8',
      minHeight: '100vh',
      color: '#1B212C',
      fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, system-ui, sans-serif",
    }}>
      <SEO
        title="Visvasa Buddy Program | Refer Partners & Earn"
        description="Join the Visvasa Buddy Program. Onboard and refer verified service professionals in Jaipur and earn up to ₹3,000 per referral."
        canonical="/buddy"
        keywords="visvasa buddy, partner referral Jaipur, earn commissions Jaipur"
      />

      {/* ── 1 & 2. Shared Sticky Header + 8-Language Selector ─────────── */}
      <PartnerHeaderBar
        activeRole="buddy"
        activeLang={activeLang}
        onLanguageChange={handleLanguageChange}
        proLabel={langData.proLabel || 'Professional'}
        buddyLabel={langData.buddyLabel || 'Buddy'}
      />

      <main>
        {/* ── 3. Split Hero + Interactive Earnings Estimator ────────────── */}
        <section style={{ padding: 'clamp(36px, 5vw, 68px) 20px' }}>
          <div style={{ maxWidth: 1200, margin: '0 auto' }}>
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 360px), 1fr))',
              gap: 'clamp(28px, 5vw, 56px)',
              alignItems: 'center',
            }}>
              {/* Left Column: Eyebrow, H1, Subhead, Stat Pills, CTAs */}
              <div>
                <div style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                  background: '#EEF0FF',
                  color: '#0E1DC7',
                  borderRadius: 9999,
                  padding: '6px 14px',
                  fontSize: '0.75rem',
                  fontWeight: 800,
                  letterSpacing: '0.06em',
                  marginBottom: 16,
                  textTransform: 'uppercase',
                }}>
                  <Star size={12} fill="currentColor" /> {tags.tagHero}
                </div>

                <h1 style={{
                  fontSize: 'clamp(1.9rem, 4.2vw, 2.95rem)',
                  fontWeight: 900,
                  color: '#1B212C',
                  lineHeight: 1.12,
                  letterSpacing: '-0.028em',
                  marginBottom: 16,
                }}>
                  {langData.heroTitle}
                </h1>

                <p style={{
                  fontSize: 'clamp(0.98rem, 1.7vw, 1.12rem)',
                  color: '#5E6879',
                  lineHeight: 1.65,
                  marginBottom: 24,
                  maxWidth: 520,
                }}>
                  {langData.heroSub}
                </p>

                {/* Matching Stat Pills */}
                <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 26 }}>
                  {tags.stats.map((st) => (
                    <div key={st.label} style={{
                      background: '#FFFFFF',
                      border: '1px solid #E2E8F0',
                      borderRadius: 16,
                      padding: '8px 14px',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 8,
                      boxShadow: '0 2px 8px rgba(15, 23, 42, 0.04)',
                    }}>
                      <span style={{ fontSize: '0.98rem', fontWeight: 800, color: '#0E1DC7' }}>{st.value}</span>
                      <span style={{ fontSize: '0.76rem', color: '#475569', fontWeight: 600 }}>{st.label}</span>
                    </div>
                  ))}
                </div>

                {/* Primary + Secondary CTAs */}
                <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center' }}>
                  <a
                    href="https://play.google.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 10,
                      padding: '13px 24px',
                      borderRadius: 12,
                      background: '#1B212C',
                      color: '#FFFFFF',
                      fontWeight: 700,
                      fontSize: '0.94rem',
                      textDecoration: 'none',
                      boxShadow: '0 8px 20px rgba(27, 33, 44, 0.2)',
                    }}
                  >
                    <PlayStoreBadgeIcon />
                    <span>{langData.downloadBtn}</span>
                  </a>

                  <a
                    href="#buddy-steps"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 6,
                      padding: '12px 18px',
                      borderRadius: 12,
                      background: '#FFFFFF',
                      border: '1px solid #E2E8F0',
                      color: '#334155',
                      fontWeight: 700,
                      fontSize: '0.88rem',
                      textDecoration: 'none',
                    }}
                  >
                    {tags.howAnchor} ↓
                  </a>
                </div>
              </div>

              {/* Right Column: Elevated Earnings & Onboarding Card (mirrors PartnerPage FormCard) */}
              <div style={{
                background: '#FFFFFF',
                borderRadius: 20,
                padding: 'clamp(22px, 3vw, 32px)',
                border: '1px solid #E2E8F0',
                boxShadow: '0 20px 44px -12px rgba(15, 23, 42, 0.12), 0 4px 12px -2px rgba(14, 29, 199, 0.06)',
              }}>
                <p style={{
                  fontSize: '0.72rem',
                  fontWeight: 800,
                  textTransform: 'uppercase',
                  letterSpacing: '0.08em',
                  color: '#0E1DC7',
                  marginBottom: 4,
                }}>
                  {tags.calcEyebrow}
                </p>
                <h2 style={{
                  fontSize: '1.28rem',
                  fontWeight: 800,
                  color: '#1B212C',
                  letterSpacing: '-0.02em',
                  marginBottom: 18,
                }}>
                  {tags.calcTitle}
                </h2>

                {/* Payout Readout */}
                <div style={{
                  background: '#F8FAFC',
                  border: '1px solid #E2E8F0',
                  borderRadius: 16,
                  padding: '18px 20px',
                  marginBottom: 16,
                  textAlign: 'center',
                }}>
                  <div style={{ fontSize: '0.78rem', fontWeight: 700, color: '#64748B', marginBottom: 4 }}>
                    {tags.calcReferralsLabel}: <span style={{ color: '#0E1DC7' }}>{referralCount}</span>
                  </div>
                  <div style={{ fontSize: 'clamp(2rem, 4vw, 2.75rem)', fontWeight: 900, color: '#0E1DC7', letterSpacing: '-0.03em', lineHeight: 1.1 }}>
                    {estimatedPayout}
                  </div>
                  <div style={{ fontSize: '0.78rem', color: '#64748B', marginTop: 4 }}>
                    {tags.calcPerRef}
                  </div>
                </div>

                {/* Preset Pills */}
                <div style={{ display: 'flex', gap: 8, marginBottom: 18, flexWrap: 'wrap' }}>
                  {REFERRAL_PRESETS.map((n) => {
                    const active = referralCount === n;
                    return (
                      <button
                        key={n}
                        type="button"
                        onClick={() => setReferralCount(n)}
                        style={{
                          flex: '1 1 48px',
                          padding: '9px 8px',
                          borderRadius: 10,
                          border: active ? '1.5px solid #0E1DC7' : '1px solid #E2E8F0',
                          background: active ? '#EEF0FF' : '#FFFFFF',
                          color: active ? '#0E1DC7' : '#334155',
                          fontWeight: 800,
                          fontSize: '0.88rem',
                          cursor: 'pointer',
                          transition: 'all 0.16s ease',
                        }}
                      >
                        {n}
                      </button>
                    );
                  })}
                </div>

                {/* Quick Checklist */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 20 }}>
                  {tags.calcChecks.map((line, i) => (
                    <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: '0.86rem', color: '#334155', fontWeight: 500 }}>
                      <CheckCircle2 size={17} color="#0E1DC7" style={{ flexShrink: 0 }} />
                      <span>{line}</span>
                    </div>
                  ))}
                </div>

                <a
                  href="https://play.google.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    width: '100%',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 8,
                    padding: '13px 16px',
                    borderRadius: 10,
                    background: '#0E1DC7',
                    color: '#FFFFFF',
                    fontWeight: 700,
                    fontSize: '0.94rem',
                    textDecoration: 'none',
                    boxShadow: '0 6px 18px rgba(14, 29, 199, 0.28)',
                  }}
                >
                  <span>{langData.downloadBtn}</span>
                  <ArrowRight size={17} />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ── 4. How to become a Buddy (3 Phone Walkthrough Steps) ─────── */}
        <section id="buddy-steps" style={{ padding: 'clamp(48px, 6vw, 80px) 20px', background: '#FFFFFF', borderTop: '1px solid #E5E7EB' }}>
          <div style={{ maxWidth: 1200, margin: '0 auto' }}>
            <div style={{ textAlign: 'center', maxWidth: 680, margin: '0 auto clamp(28px, 4vw, 48px)' }}>
              <span style={{
                display: 'inline-block',
                color: '#0E1DC7',
                fontWeight: 800,
                fontSize: '0.76rem',
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                marginBottom: 8,
              }}>
                {tags.tagSteps}
              </span>
              <h2 style={{
                fontSize: 'clamp(1.5rem, 3.4vw, 2.25rem)',
                fontWeight: 900,
                color: '#1B212C',
                letterSpacing: '-0.025em',
                marginBottom: 10,
              }}>
                {langData.howTitle}
              </h2>
              <p style={{ fontSize: '0.98rem', color: '#5E6879', lineHeight: 1.6 }}>
                {langData.howSub}
              </p>
            </div>

            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 290px), 1fr))',
              gap: 22,
            }}>
              {langData.steps.map((st) => (
                <div
                  key={st.num}
                  style={{
                    background: '#F8FAFC',
                    border: '1px solid #E2E8F0',
                    borderRadius: 20,
                    padding: 'clamp(20px, 2.5vw, 28px)',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    textAlign: 'center',
                    boxShadow: '0 4px 16px rgba(15, 23, 42, 0.04)',
                    transition: 'transform 0.2s ease, box-shadow 0.2s ease',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateY(-4px)';
                    e.currentTarget.style.boxShadow = '0 16px 32px -8px rgba(15, 23, 42, 0.1)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'none';
                    e.currentTarget.style.boxShadow = '0 4px 16px rgba(15, 23, 42, 0.04)';
                  }}
                >
                  <div style={{
                    width: '100%',
                    maxWidth: 230,
                    aspectRatio: '820 / 1680',
                    background: '#FFFFFF',
                    borderRadius: 26,
                    overflow: 'hidden',
                    border: '4px solid #1B212C',
                    boxShadow: '0 14px 30px rgba(15, 23, 42, 0.14)',
                    marginBottom: 20,
                  }}>
                    <img
                      src={st.img}
                      alt={st.title}
                      style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                    />
                  </div>

                  <div style={{
                    width: 34,
                    height: 34,
                    borderRadius: '50%',
                    background: '#0E1DC7',
                    color: '#FFFFFF',
                    fontSize: '0.9rem',
                    fontWeight: 800,
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: 10,
                    boxShadow: '0 4px 12px rgba(14, 29, 199, 0.28)',
                  }}>
                    {st.num}
                  </div>
                  <h3 style={{ fontSize: '1.04rem', fontWeight: 800, color: '#1B212C', lineHeight: 1.35, marginBottom: 8 }}>
                    {st.title}
                  </h3>
                  <p style={{ fontSize: '0.88rem', color: '#5E6879', lineHeight: 1.6 }}>
                    {st.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── 5. Why Become a Buddy (4 Benefits Bento) ──────────────────── */}
        <section style={{ padding: 'clamp(48px, 6vw, 72px) 20px', background: '#F7F7F8', borderTop: '1px solid #E5E7EB' }}>
          <div style={{ maxWidth: 1200, margin: '0 auto' }}>
            <div style={{ textAlign: 'center', marginBottom: 'clamp(24px, 3vw, 36px)' }}>
              <p style={{ fontSize: '0.74rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.1em', color: '#0E1DC7', marginBottom: 8 }}>
                {tags.tagBenefits}
              </p>
              <h2 style={{ fontSize: 'clamp(1.45rem, 3vw, 2.1rem)', fontWeight: 900, color: '#1B212C', letterSpacing: '-0.025em' }}>
                {tags.tagHero}
              </h2>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 245px), 1fr))', gap: 16 }}>
              {tags.perks.map((perk, idx) => {
                const Icon = perkIcons[idx % perkIcons.length];
                return (
                  <div
                    key={idx}
                    style={{
                      background: '#FFFFFF',
                      border: '1px solid #E2E8F0',
                      borderRadius: 18,
                      padding: 22,
                      boxShadow: '0 2px 10px rgba(15, 23, 42, 0.04)',
                    }}
                  >
                    <div style={{
                      width: 44,
                      height: 44,
                      borderRadius: 12,
                      background: '#EEF0FF',
                      color: '#0E1DC7',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      marginBottom: 14,
                    }}>
                      <Icon size={21} strokeWidth={1.9} />
                    </div>
                    <h3 style={{ fontSize: '0.98rem', fontWeight: 800, color: '#1B212C', marginBottom: 6 }}>
                      {perk.title}
                    </h3>
                    <p style={{ fontSize: '0.86rem', color: '#5E6879', lineHeight: 1.6 }}>
                      {perk.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ── 6. FAQs Accordion ─────────────────────────────────────────── */}
        <section style={{ padding: 'clamp(48px, 6vw, 76px) 20px', background: '#FFFFFF', borderTop: '1px solid #E5E7EB' }}>
          <div style={{ maxWidth: 820, margin: '0 auto' }}>
            <div style={{ textAlign: 'center', marginBottom: 32 }}>
              <span style={{
                display: 'inline-block',
                color: '#0E1DC7',
                fontWeight: 800,
                fontSize: '0.74rem',
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                marginBottom: 8,
              }}>
                {tags.tagFaq}
              </span>
              <h2 style={{
                fontSize: 'clamp(1.5rem, 3.2vw, 2.2rem)',
                fontWeight: 900,
                color: '#1B212C',
                letterSpacing: '-0.025em',
              }}>
                {langData.faqTitle}
              </h2>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {langData.faqs.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={idx}
                    style={{
                      background: '#FFFFFF',
                      borderRadius: 16,
                      border: isOpen ? '1.5px solid #0E1DC7' : '1px solid #E2E8F0',
                      boxShadow: isOpen ? '0 8px 22px rgba(14, 29, 199, 0.08)' : '0 1px 4px rgba(15, 23, 42, 0.03)',
                      overflow: 'hidden',
                      transition: 'all 0.2s ease',
                    }}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      style={{
                        width: '100%',
                        padding: '18px 22px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: 16,
                        textAlign: 'left',
                        background: 'transparent',
                        border: 'none',
                        cursor: 'pointer',
                      }}
                    >
                      <span style={{ fontWeight: 700, fontSize: '0.96rem', color: '#1B212C' }}>
                        {faq.q}
                      </span>
                      <ChevronDown
                        size={19}
                        color={isOpen ? '#0E1DC7' : '#64748B'}
                        style={{
                          transform: isOpen ? 'rotate(180deg)' : 'none',
                          transition: 'transform 0.2s ease',
                          flexShrink: 0,
                        }}
                      />
                    </button>

                    {isOpen && (
                      <div style={{
                        padding: '14px 22px 20px',
                        color: '#475569',
                        fontSize: '0.92rem',
                        lineHeight: 1.65,
                        borderTop: '1px solid #F1F5F9',
                      }}>
                        {faq.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ── 7. Closing CTA Banner ─────────────────────────────────────── */}
        <section id="download" style={{ padding: 'clamp(48px, 6vw, 72px) 20px', background: '#F7F7F8', borderTop: '1px solid #E5E7EB' }}>
          <div style={{ maxWidth: 1040, margin: '0 auto' }}>
            <div style={{
              background: '#0E1DC7',
              borderRadius: 24,
              padding: 'clamp(28px, 5vw, 48px)',
              textAlign: 'center',
              color: '#FFFFFF',
              boxShadow: '0 20px 44px -12px rgba(14, 29, 199, 0.35)',
            }}>
              <h2 style={{ fontSize: 'clamp(1.6rem, 3.5vw, 2.3rem)', fontWeight: 900, letterSpacing: '-0.02em', marginBottom: 10 }}>
                {langData.bottomTitle}
              </h2>
              <p style={{ fontSize: '1.02rem', color: 'rgba(255,255,255,0.88)', lineHeight: 1.6, marginBottom: 26, maxWidth: 540, marginLeft: 'auto', marginRight: 'auto' }}>
                {langData.bottomSub}
              </p>

              <div style={{ display: 'flex', justifyContent: 'center', gap: 12, flexWrap: 'wrap' }}>
                <a
                  href="https://play.google.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 10,
                    padding: '13px 26px',
                    borderRadius: 9999,
                    background: '#1B212C',
                    color: '#FFFFFF',
                    fontWeight: 700,
                    fontSize: '0.94rem',
                    textDecoration: 'none',
                  }}
                >
                  <PlayStoreBadgeIcon />
                  <span>{langData.downloadBtn}</span>
                </a>

                <Link
                  to={`/partner?language=${activeLang}`}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 8,
                    padding: '13px 22px',
                    borderRadius: 9999,
                    background: 'rgba(255,255,255,0.16)',
                    border: '1px solid rgba(255,255,255,0.35)',
                    color: '#FFFFFF',
                    fontWeight: 700,
                    fontSize: '0.9rem',
                    textDecoration: 'none',
                  }}
                >
                  {tags.switchToProBtn} <ArrowRight size={16} />
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* ── 8. Shared Unified Footer ──────────────────────────────────── */}
      <PartnerFooter activeLang={activeLang} email="help@visvasahome.com" />
    </div>
  );
}
