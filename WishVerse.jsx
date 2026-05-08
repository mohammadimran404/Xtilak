import { useState, useEffect, useRef, useCallback } from "react";

// ═══════════════════════════════════════════════════════════
//  CONSTANTS & DATA
// ═══════════════════════════════════════════════════════════
const DEFAULT_UPI = "9019123302@fam";
const ADMIN_PASS  = "md imran X 123";

const T = {
  en: {
    appName:"WishVerse",by:"by Imran",tagline:"Create Magical Wish Experiences",
    heroSub:"Design cinematic, emotional wish websites for birthdays, love, anniversaries & beyond",
    createWish:"Create a Wish ✨",exploreTemplates:"Explore Templates",supportUs:"Support WishVerse ❤️",
    wishTitle:"Wish Title",titlePH:"e.g. Happy Birthday Priya! 🎂",
    yourMessage:"Your Message",msgPH:"Write something beautiful from your heart...",
    toName:"Recipient Name",toPH:"Who is this for?",fromName:"Your Name",fromPH:"Your name",
    selectTemplate:"Select Template",selectTheme:"Select Theme",
    uploadPhoto:"Upload Photo",changePhoto:"Change Photo",
    addEmoji:"Add Emoji",emojiPicker:"Emoji Picker",
    countdownLabel:"Add Countdown Timer",countdownDate:"Target Date & Time",
    preview:"Preview Wish ✨",back:"← Back",saveShare:"Save & Share 🚀",
    copyLink:"Copy Link 🔗",generateQR:"Generate QR 📲",
    language:"Language",chooseLanguage:"Choose Your Language",
    supportTitle:"Support WishVerse ❤️",
    supportSub:"If this website made someone smile, please support us 🌸",
    enterAmount:"Enter Amount (₹)",genQRBtn:"Generate QR Code",payNow:"Pay Now ✨",
    thankYou:"Thank You So Much! 💖",thankYouSub:"Your support keeps WishVerse alive and spreading love 🌟",
    adminTitle:"🔐 Admin Panel",adminPassLabel:"Enter Password",loginBtn:"Login",wrongPass:"Wrong password!",
    upiIdLabel:"UPI ID",supportTextLabel:"Support Text",updateBtn:"Update Settings",savedMsg:"Saved! ✓",
    templates:"Templates",birthday:"Birthday 🎂",anniversary:"Anniversary 💍",
    friendship:"Friendship 🤝",love:"Love 💕",festival:"Festival 🎉",apology:"Apology 🙏",surprise:"Surprise 🎁",
    romantic:"Romantic 🌹",cute:"Cute 🌸",luxury:"Luxury 👑",cyberpunk:"Cyberpunk ⚡",
    madeWith:"Made with WishVerse ❤️",reactions:"Send a Reaction",
    openGift:"Open Your Gift 🎁",scrollDown:"Scroll to reveal your surprise...",
    shareOn:"Share on",whatsapp:"WhatsApp",instagram:"Instagram",twitter:"Twitter",
    howItWorks:"How It Works",
    step1:"Choose Template",step1D:"Pick from 7 beautiful emotional templates",
    step2:"Customize",step2D:"Add your message, photo & effects",
    step3:"Share",step3D:"Share via WhatsApp, Instagram or QR code",
    features:"Features",f1:"7 Beautiful Templates",f2:"Animated Effects",f3:"Multi-language",
    f4:"QR Code Sharing",f5:"Photo Upload",f6:"Countdown Timer",
    myWishes:"My Wishes",noWishes:"No wishes yet. Create your first one!",
    wishCreated:"Wish saved! ✓",linkCopied:"Link copied! ✓",
    shareText:"Check out this wish I created for you on WishVerse!",
    enabledTemplates:"Enabled Templates",announcement:"Announcement Banner",announcePH:"Enter announcement text...",
    featuredTemplate:"Featured Template",
  },
  hi: {
    appName:"WishVerse",by:"by Imran",tagline:"जादुई विश अनुभव बनाएं",
    heroSub:"जन्मदिन, प्यार, सालगिरह के लिए सिनेमाई विश वेबसाइट डिज़ाइन करें",
    createWish:"विश बनाएं ✨",exploreTemplates:"टेम्पलेट्स देखें",supportUs:"WishVerse को सपोर्ट करें ❤️",
    wishTitle:"विश का शीर्षक",titlePH:"जैसे: जन्मदिन मुबारक प्रिया! 🎂",
    yourMessage:"आपका संदेश",msgPH:"दिल से कुछ खूबसूरत लिखें...",
    toName:"किसके लिए",toPH:"नाम लिखें",fromName:"आपका नाम",fromPH:"आपका नाम",
    selectTemplate:"टेम्पलेट चुनें",selectTheme:"थीम चुनें",
    uploadPhoto:"फोटो अपलोड करें",changePhoto:"फोटो बदलें",
    addEmoji:"इमोजी जोड़ें",emojiPicker:"इमोजी पिकर",
    countdownLabel:"काउंटडाउन जोड़ें",countdownDate:"तारीख और समय",
    preview:"विश प्रीव्यू ✨",back:"← वापस",saveShare:"सेव और शेयर करें 🚀",
    copyLink:"लिंक कॉपी करें 🔗",generateQR:"QR जनरेट करें 📲",
    language:"भाषा",chooseLanguage:"भाषा चुनें",
    supportTitle:"WishVerse को सपोर्ट करें ❤️",
    supportSub:"अगर इस वेबसाइट ने किसी को मुस्कुराया, तो हमें सपोर्ट करें 🌸",
    enterAmount:"राशि डालें (₹)",genQRBtn:"QR कोड बनाएं",payNow:"पेमेंट करें ✨",
    thankYou:"बहुत धन्यवाद! 💖",thankYouSub:"आपका सपोर्ट WishVerse को चलाता है 🌟",
    adminTitle:"🔐 एडमिन पैनल",adminPassLabel:"पासवर्ड डालें",loginBtn:"लॉगिन",wrongPass:"गलत पासवर्ड!",
    upiIdLabel:"UPI आईडी",supportTextLabel:"सपोर्ट टेक्स्ट",updateBtn:"सेटिंग्स अपडेट करें",savedMsg:"सेव हो गया! ✓",
    templates:"टेम्पलेट्स",birthday:"जन्मदिन 🎂",anniversary:"सालगिरह 💍",
    friendship:"दोस्ती 🤝",love:"प्यार 💕",festival:"त्योहार 🎉",apology:"माफी 🙏",surprise:"सरप्राइज 🎁",
    romantic:"रोमांटिक 🌹",cute:"क्यूट 🌸",luxury:"लग्जरी 👑",cyberpunk:"साइबरपंक ⚡",
    madeWith:"WishVerse ❤️ के साथ बनाया",reactions:"रिएक्शन भेजें",
    openGift:"अपना गिफ्ट खोलें 🎁",scrollDown:"नीचे स्क्रॉल करें...",
    shareOn:"शेयर करें",whatsapp:"व्हाट्सएप",instagram:"इंस्टाग्राम",twitter:"ट्विटर",
    howItWorks:"कैसे काम करता है",
    step1:"टेम्पलेट चुनें",step1D:"7 सुंदर टेम्पलेट्स में से चुनें",
    step2:"कस्टमाइज़ करें",step2D:"संदेश, फोटो, इफेक्ट जोड़ें",
    step3:"शेयर करें",step3D:"WhatsApp या QR से शेयर करें",
    features:"फीचर्स",f1:"7 सुंदर टेम्पलेट्स",f2:"एनिमेटेड इफेक्ट्स",f3:"मल्टी-लैंग्वेज",
    f4:"QR कोड शेयरिंग",f5:"फोटो अपलोड",f6:"काउंटडाउन टाइमर",
    myWishes:"मेरी विशेज़",noWishes:"अभी कोई विश नहीं। पहली विश बनाएं!",
    wishCreated:"विश सेव हो गई! ✓",linkCopied:"लिंक कॉपी हो गया! ✓",
    shareText:"WishVerse पर मेरी विश देखें!",
    enabledTemplates:"एक्टिव टेम्पलेट्स",announcement:"अनाउंसमेंट",announcePH:"अनाउंसमेंट लिखें...",
    featuredTemplate:"फीचर्ड टेम्पलेट",
  },
  kn: {
    appName:"WishVerse",by:"by Imran",tagline:"ಮಾಯಾ ವಿಶ್ ಅನುಭವ ರಚಿಸಿ",
    heroSub:"ಹುಟ್ಟುಹಬ್ಬ, ಪ್ರೀತಿ, ಹಬ್ಬಗಳಿಗಾಗಿ ಸಿನೆಮಾಟಿಕ್ ವಿಶ್ ವೆಬ್‌ಸೈಟ್ ರಚಿಸಿ",
    createWish:"ವಿಶ್ ರಚಿಸಿ ✨",exploreTemplates:"ಟೆಂಪ್ಲೇಟ್‌ಗಳು ನೋಡಿ",supportUs:"WishVerse ಬೆಂಬಲಿಸಿ ❤️",
    wishTitle:"ವಿಶ್ ಶೀರ್ಷಿಕೆ",titlePH:"ಉದಾ: ಹುಟ್ಟುಹಬ್ಬದ ಶುಭಾಶಯ! 🎂",
    yourMessage:"ನಿಮ್ಮ ಸಂದೇಶ",msgPH:"ಹೃದಯದಿಂದ ಸಂದೇಶ ಬರೆಯಿರಿ...",
    toName:"ಯಾರಿಗಾಗಿ",toPH:"ಹೆಸರು",fromName:"ನಿಮ್ಮ ಹೆಸರು",fromPH:"ನಿಮ್ಮ ಹೆಸರು",
    selectTemplate:"ಟೆಂಪ್ಲೇಟ್ ಆಯ್ಕೆ",selectTheme:"ಥೀಮ್ ಆಯ್ಕೆ",
    uploadPhoto:"ಫೋಟೋ ಅಪ್‌ಲೋಡ್",changePhoto:"ಫೋಟೋ ಬದಲಿಸಿ",
    addEmoji:"ಎಮೋಜಿ",emojiPicker:"ಎಮೋಜಿ ಪಿಕರ್",
    countdownLabel:"ಕೌಂಟ್‌ಡೌನ್",countdownDate:"ದಿನಾಂಕ",
    preview:"ಪ್ರಿವ್ಯೂ ✨",back:"← ಹಿಂದೆ",saveShare:"ಉಳಿಸಿ ಮತ್ತು ಶೇರ್ 🚀",
    copyLink:"ಲಿಂಕ್ ಕಾಪಿ 🔗",generateQR:"QR ರಚಿಸಿ 📲",
    language:"ಭಾಷೆ",chooseLanguage:"ಭಾಷೆ ಆಯ್ಕೆ",
    supportTitle:"WishVerse ಬೆಂಬಲಿಸಿ ❤️",
    supportSub:"ಈ ವೆಬ್‌ಸೈಟ್ ನಗಿಸಿದ್ದರೆ, ಬೆಂಬಲಿಸಿ 🌸",
    enterAmount:"ಮೊತ್ತ (₹)",genQRBtn:"QR ರಚಿಸಿ",payNow:"ಪಾವತಿಸಿ ✨",
    thankYou:"ಧನ್ಯವಾದ! 💖",thankYouSub:"ನಿಮ್ಮ ಬೆಂಬಲ WishVerse ಅನ್ನು ಮುಂದುವರಿಸುತ್ತದೆ 🌟",
    adminTitle:"🔐 ಅಡ್ಮಿನ್",adminPassLabel:"ಪಾಸ್‌ವರ್ಡ್",loginBtn:"ಲಾಗಿನ್",wrongPass:"ತಪ್ಪು ಪಾಸ್‌ವರ್ಡ್!",
    upiIdLabel:"UPI ID",supportTextLabel:"ಸಪೋರ್ಟ್ ಟೆಕ್ಸ್ಟ್",updateBtn:"ಅಪ್‌ಡೇಟ್",savedMsg:"ಉಳಿಸಲಾಗಿದೆ! ✓",
    templates:"ಟೆಂಪ್ಲೇಟ್‌ಗಳು",birthday:"ಹುಟ್ಟುಹಬ್ಬ 🎂",anniversary:"ವಾರ್ಷಿಕೋತ್ಸವ 💍",
    friendship:"ಸ್ನೇಹ 🤝",love:"ಪ್ರೀತಿ 💕",festival:"ಹಬ್ಬ 🎉",apology:"ಕ್ಷಮೆ 🙏",surprise:"ಆಶ್ಚರ್ಯ 🎁",
    romantic:"ರೊಮಾಂಟಿಕ್ 🌹",cute:"ಕ್ಯೂಟ್ 🌸",luxury:"ಲಕ್ಸರಿ 👑",cyberpunk:"ಸೈಬರ್‌ಪಂಕ್ ⚡",
    madeWith:"WishVerse ❤️ ನೊಂದಿಗೆ",reactions:"ಪ್ರತಿಕ್ರಿಯೆ",
    openGift:"ಉಡುಗೊರೆ ತೆರೆಯಿರಿ 🎁",scrollDown:"ಕೆಳಗೆ ಸ್ಕ್ರಾಲ್ ಮಾಡಿ...",
    shareOn:"ಶೇರ್ ಮಾಡಿ",whatsapp:"ವಾಟ್ಸ್ಆ್ಯಪ್",instagram:"ಇನ್‌ಸ್ಟಾ",twitter:"ಟ್ವಿಟರ್",
    howItWorks:"ಹೇಗೆ ಕಾರ್ಯ ನಿರ್ವಹಿಸುತ್ತದೆ",
    step1:"ಟೆಂಪ್ಲೇಟ್ ಆಯ್ಕೆ",step1D:"7 ಟೆಂಪ್ಲೇಟ್‌ಗಳಿಂದ",
    step2:"ಕಸ್ಟಮೈಸ್",step2D:"ಸಂದೇಶ, ಫೋಟೋ ಸೇರಿಸಿ",
    step3:"ಶೇರ್",step3D:"WhatsApp ಮೂಲಕ ಶೇರ್",
    features:"ವೈಶಿಷ್ಟ್ಯಗಳು",f1:"7 ಟೆಂಪ್ಲೇಟ್‌ಗಳು",f2:"ಅನಿಮೇಷನ್",f3:"ಬಹು-ಭಾಷೆ",
    f4:"QR ಕೋಡ್",f5:"ಫೋಟೋ",f6:"ಕೌಂಟ್‌ಡೌನ್",
    myWishes:"ನನ್ನ ವಿಶ್‌ಗಳು",noWishes:"ಇನ್ನೂ ವಿಶ್ ಇಲ್ಲ",
    wishCreated:"ವಿಶ್ ಉಳಿಸಲಾಗಿದೆ! ✓",linkCopied:"ಲಿಂಕ್ ಕಾಪಿ! ✓",
    shareText:"WishVerse ನಲ್ಲಿ ನಾನು ರಚಿಸಿದ ವಿಶ್ ನೋಡಿ!",
    enabledTemplates:"ಟೆಂಪ್ಲೇಟ್‌ಗಳು",announcement:"ಅನೌನ್ಸ್‌ಮೆಂಟ್",announcePH:"ಅನೌನ್ಸ್‌ಮೆಂಟ್ ಬರೆಯಿರಿ...",
    featuredTemplate:"ಫೀಚರ್ಡ್",
  },
  hg: {
    appName:"WishVerse",by:"by Imran",tagline:"Magical Wish Banao",
    heroSub:"Birthday, Pyaar, Tyohar ke liye Cinematic Wish Website Banao",
    createWish:"Wish Banao ✨",exploreTemplates:"Templates Dekho",supportUs:"WishVerse Support Karo ❤️",
    wishTitle:"Wish ka Title",titlePH:"jaise: Happy Birthday Priya! 🎂",
    yourMessage:"Apna Message Likho",msgPH:"Dil se kuch khoobsurat likho...",
    toName:"Kiske liye",toPH:"Unka naam",fromName:"Tumhara Naam",fromPH:"Tumhara naam",
    selectTemplate:"Template Chuno",selectTheme:"Theme Chuno",
    uploadPhoto:"Photo Upload Karo",changePhoto:"Photo Badlo",
    addEmoji:"Emoji Lagao",emojiPicker:"Emoji Picker",
    countdownLabel:"Countdown Lagao",countdownDate:"Date aur Time",
    preview:"Preview Dekho ✨",back:"← Wapas Jao",saveShare:"Save aur Share Karo 🚀",
    copyLink:"Link Copy Karo 🔗",generateQR:"QR Banao 📲",
    language:"Bhasha",chooseLanguage:"Apni Bhasha Chuno",
    supportTitle:"WishVerse Support Karo ❤️",
    supportSub:"Agar is website ne kisi ko muskuraya, support karo 🌸",
    enterAmount:"Amount Dalo (₹)",genQRBtn:"QR Code Banao",payNow:"Pay Karo ✨",
    thankYou:"Bohot Shukriya! 💖",thankYouSub:"Tumhara support WishVerse chalata hai 🌟",
    adminTitle:"🔐 Admin Panel",adminPassLabel:"Password Dalo",loginBtn:"Login Karo",wrongPass:"Galat password!",
    upiIdLabel:"UPI ID",supportTextLabel:"Support Text",updateBtn:"Update Karo",savedMsg:"Save Ho Gaya! ✓",
    templates:"Templates",birthday:"Birthday 🎂",anniversary:"Anniversary 💍",
    friendship:"Dosti 🤝",love:"Pyaar 💕",festival:"Tyohar 🎉",apology:"Maafi 🙏",surprise:"Surprise 🎁",
    romantic:"Romantic 🌹",cute:"Cute 🌸",luxury:"Luxury 👑",cyberpunk:"Cyberpunk ⚡",
    madeWith:"WishVerse ❤️ ke saath banaya",reactions:"Reaction Bhejo",
    openGift:"Apna Gift Kholo 🎁",scrollDown:"Neeche scroll karo...",
    shareOn:"Share Karo",whatsapp:"WhatsApp",instagram:"Instagram",twitter:"Twitter",
    howItWorks:"Kaise Kaam Karta Hai",
    step1:"Template Chuno",step1D:"7 sundar templates mein se chuno",
    step2:"Customize Karo",step2D:"Message, photo, effects add karo",
    step3:"Share Karo",step3D:"WhatsApp ya QR se share karo",
    features:"Features",f1:"7 Sundar Templates",f2:"Animated Effects",f3:"Multi-language",
    f4:"QR Code Sharing",f5:"Photo Upload",f6:"Countdown Timer",
    myWishes:"Meri Wishes",noWishes:"Abhi koi wish nahi. Pehli wish banao!",
    wishCreated:"Wish save ho gayi! ✓",linkCopied:"Link copy ho gaya! ✓",
    shareText:"WishVerse pe meri wish dekho!",
    enabledTemplates:"Active Templates",announcement:"Announcement",announcePH:"Announcement likho...",
    featuredTemplate:"Featured",
  }
};

const TEMPLATES_DATA = [
  { id:"birthday",  emoji:"🎂", name:"birthday",  grad:"linear-gradient(135deg,#f472b6,#9333ea)", accent:"#f472b6", dark:"#0d0015", particles:["🎈","🎉","🎊","✨","🎂","🎁","🎵"], defaultMsg:"Wishing you a magical birthday filled with joy, laughter, and beautiful surprises! May every dream of yours come true today and always. 🎂✨" },
  { id:"anniversary",emoji:"💍",name:"anniversary",grad:"linear-gradient(135deg,#fb7185,#be123c)", accent:"#fb7185", dark:"#120004", particles:["💕","💍","🌹","✨","❤️","💫","🥂"], defaultMsg:"Every moment with you is a treasure I cherish forever. You make my world complete. Happy Anniversary, my love! 💍❤️" },
  { id:"friendship",emoji:"🤝",name:"friendship", grad:"linear-gradient(135deg,#38bdf8,#0ea5e9)", accent:"#38bdf8", dark:"#00080f", particles:["🌟","🤝","💙","✨","🎊","🌊","⭐"], defaultMsg:"Friends like you make life worth living. You're my sunshine on cloudy days and my laughter in hard times. Thank you for everything! 🤝💙" },
  { id:"love",      emoji:"💕",name:"love",       grad:"linear-gradient(135deg,#f43f5e,#ec4899)", accent:"#f43f5e", dark:"#100007", particles:["💕","💖","❤️","🌹","✨","💝","🌺"], defaultMsg:"You are the reason my heart smiles every single day. I love you more than words can express. You're my everything! 💕❤️" },
  { id:"festival",  emoji:"🎉",name:"festival",   grad:"linear-gradient(135deg,#f97316,#eab308)", accent:"#f97316", dark:"#0f0800", particles:["🎉","🪔","🎊","✨","🌟","🎆","🎇"], defaultMsg:"May this festival bring light, joy, and endless prosperity to your beautiful life! Wishing you and your family happiness and blessings! 🎉🪔" },
  { id:"apology",   emoji:"🙏",name:"apology",    grad:"linear-gradient(135deg,#818cf8,#7c3aed)", accent:"#818cf8", dark:"#060010", particles:["🙏","💜","✨","💫","🌸","🕊️","💐"], defaultMsg:"I'm truly sorry from the bottom of my heart. You mean everything to me and I never want to hurt you. Please forgive me. 🙏💜" },
  { id:"surprise",  emoji:"🎁",name:"surprise",   grad:"linear-gradient(135deg,#c084fc,#db2777)", accent:"#c084fc", dark:"#0e0015", particles:["🎁","✨","🎊","🌟","💫","🎉","🪄"], defaultMsg:"SURPRISE! This special moment was created just for you. Open your heart and let the magic in! 🎁✨🌟" },
];

const THEMES_DATA = [
  { id:"romantic", name:"romantic", grad:"linear-gradient(135deg,#be185d,#9333ea,#1d4ed8)", glow:"rgba(190,24,93,0.5)" },
  { id:"cute",     name:"cute",     grad:"linear-gradient(135deg,#ec4899,#8b5cf6,#6366f1)", glow:"rgba(236,72,153,0.5)" },
  { id:"luxury",   name:"luxury",   grad:"linear-gradient(135deg,#d97706,#dc2626,#9333ea)", glow:"rgba(217,119,6,0.5)" },
  { id:"cyberpunk",name:"cyberpunk",grad:"linear-gradient(135deg,#06b6d4,#3b82f6,#8b5cf6)", glow:"rgba(6,182,212,0.5)" },
];

const EMOJIS_LIST = ["🎂","💕","🎉","✨","🌟","💫","🎊","🎁","💝","🌸","🌹","💖","🎈","🦋","🌙","⭐","🍰","🥂","🎵","🎶","💐","🌺","🌈","🦄","🔥","💯","🎯","🎨","🌊","🙏","❤️","😍","💜","💙","🤍","🖤","🥺","🤗","😘","🌷"];

const REACTIONS_LIST = ["❤️","😍","🥺","🎉","😭","💖","🔥","✨","🙏","😘","🦋","🌸"];

const LANG_FLAGS = { en:"🇬🇧", hi:"🇮🇳", kn:"🇮🇳", hg:"🎭" };
const LANG_NAMES = { en:"English", hi:"हिंदी", kn:"ಕನ್ನಡ", hg:"Hinglish" };

function uid() { return Math.random().toString(36).slice(2,11); }
function getQR(data) { return `https://api.qrserver.com/v1/create-qr-code/?size=220x220&color=ffffff&bgcolor=000000&data=${encodeURIComponent(data)}`; }
function upiLink(upi, amt) { return `upi://pay?pa=${upi}&pn=WishVerse&am=${amt}&cu=INR`; }

// ═══════════════════════════════════════════════════════════
//  GLOBAL STYLES
// ═══════════════════════════════════════════════════════════
function GlobalStyles() {
  return (
    <style>{`
      @import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=Syne:wght@400;500;600;700;800&family=Plus+Jakarta+Sans:wght@300;400;500;600;700&display=swap');

      *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

      :root {
        --bg: #04040f;
        --glass: rgba(255,255,255,0.04);
        --glass2: rgba(255,255,255,0.08);
        --border: rgba(255,255,255,0.09);
        --border2: rgba(255,255,255,0.15);
        --text: #f0f0ff;
        --muted: rgba(240,240,255,0.5);
        --primary: #8b5cf6;
        --pink: #ec4899;
      }

      body { 
        font-family: 'Plus Jakarta Sans', sans-serif;
        background: var(--bg);
        color: var(--text);
        overflow-x: hidden;
      }

      h1,h2,h3 { font-family: 'DM Serif Display', serif; }

      ::-webkit-scrollbar { width: 3px; }
      ::-webkit-scrollbar-track { background: transparent; }
      ::-webkit-scrollbar-thumb { background: rgba(139,92,246,0.4); border-radius: 10px; }

      @keyframes floatY {
        0%,100% { transform: translateY(0); }
        50% { transform: translateY(-18px); }
      }
      @keyframes floatX {
        0%,100% { transform: translateX(0) rotate(0deg); }
        50% { transform: translateX(12px) rotate(5deg); }
      }
      @keyframes fadeUp {
        from { opacity:0; transform:translateY(28px); }
        to { opacity:1; transform:translateY(0); }
      }
      @keyframes fadeIn {
        from { opacity:0; }
        to { opacity:1; }
      }
      @keyframes scaleIn {
        from { opacity:0; transform:scale(0.85); }
        to { opacity:1; transform:scale(1); }
      }
      @keyframes slideRight {
        from { opacity:0; transform:translateX(-24px); }
        to { opacity:1; transform:translateX(0); }
      }
      @keyframes pulse {
        0%,100% { box-shadow: 0 0 20px rgba(139,92,246,0.3); }
        50% { box-shadow: 0 0 50px rgba(139,92,246,0.7), 0 0 80px rgba(236,72,153,0.3); }
      }
      @keyframes shimmer {
        0% { background-position: -200% center; }
        100% { background-position: 200% center; }
      }
      @keyframes twinkle {
        0%,100% { opacity:0.2; transform:scale(0.8); }
        50% { opacity:1; transform:scale(1.2); }
      }
      @keyframes spin { to { transform:rotate(360deg); } }
      @keyframes bounce {
        0%,100% { transform:translateY(0); }
        50% { transform:translateY(-10px); }
      }
      @keyframes confettiFall {
        0% { transform:translateY(-20px) rotate(0deg); opacity:1; }
        100% { transform:translateY(100vh) rotate(720deg); opacity:0; }
      }
      @keyframes ripple {
        0% { transform:scale(0); opacity:1; }
        100% { transform:scale(4); opacity:0; }
      }
      @keyframes heartbeat {
        0%,100% { transform:scale(1); }
        14% { transform:scale(1.25); }
        28% { transform:scale(1); }
        42% { transform:scale(1.25); }
        70% { transform:scale(1); }
      }
      @keyframes giftWiggle {
        0%,100% { transform:rotate(-3deg); }
        50% { transform:rotate(3deg); }
      }
      @keyframes typewriter {
        from { clip-path: inset(0 100% 0 0); }
        to { clip-path: inset(0 0% 0 0); }
      }
      @keyframes starFloat {
        0% { transform:translateY(0) translateX(0); opacity:0; }
        10% { opacity:1; }
        90% { opacity:0.6; }
        100% { transform:translateY(-120px) translateX(var(--dx,30px)); opacity:0; }
      }
      @keyframes gradientFlow {
        0%,100% { background-position:0% 50%; }
        50% { background-position:100% 50%; }
      }
      @keyframes glow-pulse {
        0%,100% { opacity:0.6; }
        50% { opacity:1; }
      }
      @keyframes slideUp {
        from { opacity:0; transform:translateY(100%); }
        to { opacity:1; transform:translateY(0); }
      }
      @keyframes modalIn {
        from { opacity:0; transform:scale(0.9) translateY(20px); }
        to { opacity:1; transform:scale(1) translateY(0); }
      }

      .font-serif { font-family: 'DM Serif Display', serif; }
      .font-ui { font-family: 'Syne', sans-serif; }

      .grad-text {
        background: linear-gradient(135deg, #a78bfa, #ec4899, #f97316);
        background-size: 200% auto;
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        background-clip: text;
        animation: shimmer 4s linear infinite;
      }

      .glass {
        background: var(--glass);
        backdrop-filter: blur(24px);
        -webkit-backdrop-filter: blur(24px);
        border: 1px solid var(--border);
      }
      .glass2 {
        background: var(--glass2);
        backdrop-filter: blur(20px);
        -webkit-backdrop-filter: blur(20px);
        border: 1px solid var(--border2);
      }

      .btn-glow {
        position: relative;
        overflow: hidden;
        cursor: pointer;
        transition: all 0.3s cubic-bezier(0.4,0,0.2,1);
        border: none;
        font-family: 'Syne', sans-serif;
        font-weight: 700;
        letter-spacing: 0.02em;
      }
      .btn-glow::before {
        content: '';
        position: absolute;
        inset: 0;
        background: linear-gradient(135deg, rgba(255,255,255,0.15), transparent);
        opacity: 0;
        transition: opacity 0.3s;
      }
      .btn-glow:hover::before { opacity: 1; }
      .btn-glow:hover { transform: translateY(-2px); }
      .btn-glow:active { transform: translateY(0) scale(0.98); }

      .btn-primary-g {
        background: linear-gradient(135deg, #7c3aed, #be185d);
        color: white;
        padding: 14px 32px;
        border-radius: 50px;
        font-size: 15px;
        animation: pulse 3s ease infinite;
      }
      .btn-ghost {
        background: rgba(255,255,255,0.06);
        color: var(--text);
        padding: 12px 28px;
        border-radius: 50px;
        border: 1px solid var(--border2) !important;
        font-size: 14px;
        cursor: pointer;
        transition: all 0.3s;
        font-family: 'Syne', sans-serif;
        font-weight: 600;
      }
      .btn-ghost:hover {
        background: rgba(255,255,255,0.1);
        transform: translateY(-1px);
      }

      .input-g {
        width: 100%;
        background: rgba(255,255,255,0.05);
        border: 1px solid rgba(255,255,255,0.1);
        border-radius: 12px;
        padding: 13px 16px;
        color: #f0f0ff;
        font-size: 14px;
        font-family: 'Plus Jakarta Sans', sans-serif;
        transition: all 0.3s;
        outline: none;
        resize: vertical;
      }
      .input-g:focus {
        border-color: rgba(139,92,246,0.6);
        background: rgba(139,92,246,0.07);
        box-shadow: 0 0 0 3px rgba(139,92,246,0.12);
      }
      .input-g::placeholder { color: rgba(240,240,255,0.3); }

      .lbl {
        display: block;
        font-family: 'Syne', sans-serif;
        font-size: 11px;
        font-weight: 700;
        letter-spacing: 0.08em;
        text-transform: uppercase;
        color: rgba(240,240,255,0.5);
        margin-bottom: 8px;
      }

      .card-hover {
        transition: all 0.35s cubic-bezier(0.4,0,0.2,1);
        cursor: pointer;
      }
      .card-hover:hover {
        transform: translateY(-6px) scale(1.02);
        box-shadow: 0 24px 48px rgba(0,0,0,0.4);
      }

      .confetti-g {
        position: fixed;
        width: 8px;
        height: 14px;
        border-radius: 2px;
        animation: confettiFall linear forwards;
        pointer-events: none;
        z-index: 9999;
      }

      /* Wish view typewriter */
      .tw-text {
        animation: typewriter 2.5s steps(60,end) forwards;
        display: inline-block;
      }

      .reaction-float {
        position: fixed;
        font-size: 30px;
        pointer-events: none;
        z-index: 9000;
        animation: starFloat 2s ease-out forwards;
      }

      .template-chip {
        border-radius: 50px;
        padding: 7px 16px;
        font-size: 12px;
        font-family: 'Syne', sans-serif;
        font-weight: 700;
        cursor: pointer;
        transition: all 0.25s;
        border: 2px solid transparent;
        white-space: nowrap;
      }
      .template-chip.active { border-color: white; transform:scale(1.05); }

      /* Star particles */
      .star-dot {
        position: fixed;
        border-radius: 50%;
        animation: twinkle var(--dur, 3s) ease-in-out infinite;
        pointer-events: none;
        z-index: 0;
      }

      .glow-ring {
        position: absolute;
        border-radius: 50%;
        animation: glow-pulse 3s ease-in-out infinite;
        pointer-events: none;
      }
    `}</style>
  );
}

// ═══════════════════════════════════════════════════════════
//  STAR FIELD BACKGROUND
// ═══════════════════════════════════════════════════════════
function StarField() {
  const stars = Array.from({length:50},(_,i) => ({
    id:i,
    left:`${Math.random()*100}%`,
    top:`${Math.random()*100}%`,
    size: Math.random()*3+1,
    dur:`${Math.random()*4+2}s`,
    delay:`${Math.random()*4}s`,
    color: Math.random()>0.7?"#a78bfa":Math.random()>0.5?"#ec4899":"#e0e0ff"
  }));
  return (
    <div style={{position:"fixed",inset:0,overflow:"hidden",pointerEvents:"none",zIndex:0}}>
      {stars.map(s=>(
        <div key={s.id} className="star-dot" style={{
          left:s.left, top:s.top,
          width:s.size, height:s.size,
          background:s.color,
          "--dur":s.dur,
          animationDelay:s.delay,
          boxShadow:`0 0 ${s.size*2}px ${s.color}`
        }}/>
      ))}
      {/* Gradient orbs */}
      <div style={{position:"absolute",width:600,height:600,borderRadius:"50%",background:"radial-gradient(circle,rgba(139,92,246,0.12) 0%,transparent 70%)",top:-200,right:-100,pointerEvents:"none"}}/>
      <div style={{position:"absolute",width:500,height:500,borderRadius:"50%",background:"radial-gradient(circle,rgba(236,72,153,0.1) 0%,transparent 70%)",bottom:-100,left:-100,pointerEvents:"none"}}/>
      <div style={{position:"absolute",width:400,height:400,borderRadius:"50%",background:"radial-gradient(circle,rgba(6,182,212,0.08) 0%,transparent 70%)",top:"40%",left:"30%",pointerEvents:"none"}}/>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════
//  CONFETTI
// ═══════════════════════════════════════════════════════════
function Confetti({ active }) {
  const colors = ["#f472b6","#a78bfa","#34d399","#fbbf24","#60a5fa","#f87171","#c084fc","#fb923c"];
  if(!active) return null;
  const pieces = Array.from({length:60},(_,i)=>({
    id:i,
    left:`${Math.random()*100}%`,
    color: colors[Math.floor(Math.random()*colors.length)],
    dur:`${Math.random()*2+1.5}s`,
    delay:`${Math.random()*1.5}s`,
    rotate: Math.random()*360,
    width: Math.random()*8+4,
    height: Math.random()*12+6,
  }));
  return (
    <>
      {pieces.map(p=>(
        <div key={p.id} className="confetti-g" style={{
          left:p.left, top:"-20px",
          background:p.color,
          width:p.width, height:p.height,
          animationDuration:p.dur,
          animationDelay:p.delay,
          transform:`rotate(${p.rotate}deg)`
        }}/>
      ))}
    </>
  );
}

// ═══════════════════════════════════════════════════════════
//  LANGUAGE POPUP
// ═══════════════════════════════════════════════════════════
function LanguagePopup({ onSelect }) {
  return (
    <div style={{
      position:"fixed",inset:0,
      background:"radial-gradient(ellipse at center, #0d0020 0%, #04040f 100%)",
      display:"flex",alignItems:"center",justifyContent:"center",
      zIndex:9999, padding:"24px"
    }}>
      <StarField/>
      <div className="glass" style={{
        borderRadius:28, padding:"48px 36px", maxWidth:400, width:"100%",
        textAlign:"center", position:"relative",
        animation:"modalIn 0.5s cubic-bezier(0.4,0,0.2,1)",
        boxShadow:"0 0 80px rgba(139,92,246,0.2)"
      }}>
        <div style={{fontSize:56,marginBottom:16,animation:"floatY 3s ease-in-out infinite"}}>🌏</div>
        <h2 style={{
          fontFamily:"'DM Serif Display',serif",
          fontSize:28, color:"#f0f0ff", marginBottom:8
        }}>Welcome to <span className="grad-text">WishVerse</span></h2>
        <p style={{color:"rgba(240,240,255,0.55)",fontSize:14,marginBottom:36,fontFamily:"'Syne',sans-serif"}}>
          by Imran · Choose your language to begin
        </p>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
          {Object.entries(LANG_NAMES).map(([code,name])=>(
            <button key={code} onClick={()=>onSelect(code)}
              style={{
                background:"rgba(255,255,255,0.06)",
                border:"1px solid rgba(255,255,255,0.12)",
                borderRadius:16,padding:"18px 16px",
                cursor:"pointer",transition:"all 0.3s",
                color:"#f0f0ff",textAlign:"center"
              }}
              onMouseEnter={e=>{e.currentTarget.style.background="rgba(139,92,246,0.2)";e.currentTarget.style.borderColor="rgba(139,92,246,0.5)";e.currentTarget.style.transform="translateY(-3px)";}}
              onMouseLeave={e=>{e.currentTarget.style.background="rgba(255,255,255,0.06)";e.currentTarget.style.borderColor="rgba(255,255,255,0.12)";e.currentTarget.style.transform="translateY(0)";}}
            >
              <div style={{fontSize:28,marginBottom:6}}>{LANG_FLAGS[code]}</div>
              <div style={{fontFamily:"'Syne',sans-serif",fontWeight:700,fontSize:13}}>{name}</div>
              {code==="hg"&&<div style={{fontSize:10,color:"rgba(240,240,255,0.4)",marginTop:2}}>Roman Hindi</div>}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════
//  SUPPORT POPUP
// ═══════════════════════════════════════════════════════════
function SupportPopup({ t, onClose, upiId }) {
  const [amount, setAmount] = useState("49");
  const [qrVisible, setQrVisible] = useState(false);
  const [paid, setPaid] = useState(false);
  const [confetti, setConfetti] = useState(false);
  const [amounts] = useState(["21","49","99","199","499"]);

  const link = upiLink(upiId, amount);
  const qr = getQR(link);

  function handleGen() {
    if(!amount||isNaN(amount)||+amount<1) return;
    setQrVisible(true);
  }
  function handlePay() {
    window.open(link,"_blank");
    setTimeout(()=>{setPaid(true);setConfetti(true);},500);
  }

  return (
    <div onClick={e=>{if(e.target===e.currentTarget)onClose();}} style={{
      position:"fixed",inset:0,
      background:"rgba(0,0,0,0.85)",backdropFilter:"blur(12px)",
      display:"flex",alignItems:"center",justifyContent:"center",
      zIndex:8000,padding:"20px",overflowY:"auto"
    }}>
      <Confetti active={confetti}/>
      <div className="glass2" style={{
        borderRadius:28,padding:"36px 28px",maxWidth:420,width:"100%",
        position:"relative",animation:"modalIn 0.4s ease",
        boxShadow:"0 0 100px rgba(139,92,246,0.25), 0 0 40px rgba(236,72,153,0.15)"
      }}>
        <button onClick={onClose} style={{
          position:"absolute",top:16,right:16,
          background:"rgba(255,255,255,0.08)",border:"none",
          borderRadius:"50%",width:36,height:36,
          cursor:"pointer",color:"#f0f0ff",fontSize:18,
          display:"flex",alignItems:"center",justifyContent:"center"
        }}>×</button>

        {!paid ? (
          <>
            <div style={{textAlign:"center",marginBottom:28}}>
              <div style={{fontSize:48,animation:"heartbeat 1.5s ease infinite",display:"inline-block"}}>❤️</div>
              <h3 style={{fontFamily:"'DM Serif Display',serif",fontSize:26,marginTop:8,marginBottom:8}}>
                {t.supportTitle}
              </h3>
              <p style={{color:"rgba(240,240,255,0.55)",fontSize:13,lineHeight:1.6}}>{t.supportSub}</p>
            </div>

            {/* Quick amount chips */}
            <div style={{display:"flex",gap:8,flexWrap:"wrap",justifyContent:"center",marginBottom:20}}>
              {amounts.map(a=>(
                <button key={a} onClick={()=>{setAmount(a);setQrVisible(false);}} style={{
                  padding:"8px 16px",borderRadius:50,border:`1.5px solid ${amount===a?"#a78bfa":"rgba(255,255,255,0.15)"}`,
                  background: amount===a?"rgba(139,92,246,0.25)":"rgba(255,255,255,0.04)",
                  color: amount===a?"#a78bfa":"rgba(240,240,255,0.7)",
                  cursor:"pointer",fontFamily:"'Syne',sans-serif",fontWeight:700,fontSize:13,transition:"all 0.2s"
                }}>₹{a}</button>
              ))}
            </div>

            <div style={{marginBottom:16}}>
              <label className="lbl">{t.enterAmount}</label>
              <input className="input-g" type="number" value={amount}
                onChange={e=>{setAmount(e.target.value);setQrVisible(false);}}
                placeholder="Enter custom amount" style={{textAlign:"center",fontSize:20,fontWeight:700}}
              />
            </div>

            <button onClick={handleGen} className="btn-glow" style={{
              width:"100%",padding:"14px",borderRadius:14,marginBottom:20,
              background:"linear-gradient(135deg,#7c3aed,#be185d)",
              color:"white",fontSize:15,fontFamily:"'Syne',sans-serif",fontWeight:700
            }}>
              {t.genQRBtn}
            </button>

            {qrVisible && (
              <div style={{textAlign:"center",animation:"scaleIn 0.3s ease"}}>
                <div style={{
                  display:"inline-block",background:"#000",
                  borderRadius:20,padding:16,
                  boxShadow:`0 0 40px rgba(139,92,246,0.4)`,
                  border:"2px solid rgba(139,92,246,0.4)",marginBottom:16
                }}>
                  <img src={qr} width={200} height={200} alt="Payment QR"
                    style={{borderRadius:8,display:"block"}}
                    onError={e=>{e.target.style.display="none";}}
                  />
                  <div style={{marginTop:8,fontSize:11,color:"rgba(255,255,255,0.5)",fontFamily:"'Syne',sans-serif"}}>
                    Scan with any UPI app
                  </div>
                </div>
                <div style={{color:"rgba(240,240,255,0.5)",fontSize:12,marginBottom:16}}>
                  ₹{amount} · {upiId}
                </div>
                <button onClick={handlePay} className="btn-glow btn-primary-g" style={{
                  width:"100%",padding:"15px",borderRadius:14,
                  fontSize:16,fontFamily:"'Syne',sans-serif",fontWeight:800,
                  letterSpacing:"0.04em"
                }}>
                  {t.payNow}
                </button>
                <p style={{marginTop:10,fontSize:11,color:"rgba(240,240,255,0.35)"}}>
                  Opens your UPI app automatically
                </p>
              </div>
            )}
          </>
        ) : (
          <div style={{textAlign:"center",padding:"24px 0",animation:"scaleIn 0.5s ease"}}>
            <div style={{fontSize:72,marginBottom:16,animation:"heartbeat 1s ease infinite"}}>💖</div>
            <h3 style={{fontFamily:"'DM Serif Display',serif",fontSize:28,marginBottom:12}}>{t.thankYou}</h3>
            <p style={{color:"rgba(240,240,255,0.6)",lineHeight:1.6}}>{t.thankYouSub}</p>
            <button onClick={onClose} className="btn-glow btn-primary-g" style={{marginTop:28,width:"100%",padding:"14px",borderRadius:14,fontSize:15}}>
              Close ✨
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════
//  ADMIN PANEL
// ═══════════════════════════════════════════════════════════
function AdminPanel({ t, onBack, adminState, setAdminState }) {
  const [pass, setPass] = useState("");
  const [authed, setAuthed] = useState(false);
  const [err, setErr] = useState(false);
  const [saved, setSaved] = useState(false);
  const [local, setLocal] = useState({...adminState});

  function login() {
    if(pass===ADMIN_PASS) { setAuthed(true); setErr(false); }
    else { setErr(true); }
  }
  function save() {
    setAdminState(local);
    setSaved(true);
    setTimeout(()=>setSaved(false),2000);
  }

  const templateIds = TEMPLATES_DATA.map(t=>t.id);

  return (
    <div style={{minHeight:"100vh",padding:"24px",maxWidth:640,margin:"0 auto",position:"relative",zIndex:1}}>
      <button onClick={onBack} className="btn-ghost" style={{marginBottom:28}}>{t.back}</button>

      {!authed ? (
        <div className="glass" style={{borderRadius:24,padding:"40px 32px",maxWidth:400,margin:"0 auto",textAlign:"center"}}>
          <div style={{fontSize:48,marginBottom:16}}>🔐</div>
          <h2 style={{fontFamily:"'DM Serif Display',serif",fontSize:28,marginBottom:24}}>{t.adminTitle}</h2>
          <div style={{marginBottom:16}}>
            <input className="input-g" type="password" value={pass} onChange={e=>setPass(e.target.value)}
              placeholder={t.adminPassLabel} onKeyDown={e=>e.key==="Enter"&&login()}
            />
            {err&&<p style={{color:"#f87171",fontSize:12,marginTop:8,fontFamily:"'Syne',sans-serif"}}>{t.wrongPass}</p>}
          </div>
          <button onClick={login} className="btn-glow btn-primary-g" style={{width:"100%",padding:"14px",borderRadius:14,fontSize:15}}>
            {t.loginBtn}
          </button>
        </div>
      ) : (
        <div>
          <h2 style={{fontFamily:"'DM Serif Display',serif",fontSize:32,marginBottom:8}} className="grad-text">
            {t.adminTitle}
          </h2>
          <p style={{color:"var(--muted)",fontSize:13,marginBottom:32,fontFamily:"'Syne',sans-serif"}}>Manage WishVerse settings</p>

          <div style={{display:"grid",gap:20}}>
            {/* UPI */}
            <div className="glass" style={{borderRadius:20,padding:"24px"}}>
              <h3 style={{fontFamily:"'Syne',sans-serif",fontWeight:700,marginBottom:16,fontSize:14,color:"var(--muted)",textTransform:"uppercase",letterSpacing:"0.08em"}}>
                💳 Payment Settings
              </h3>
              <div style={{marginBottom:16}}>
                <label className="lbl">{t.upiIdLabel}</label>
                <input className="input-g" value={local.upiId}
                  onChange={e=>setLocal({...local,upiId:e.target.value})}
                  placeholder="yourname@upi"
                />
              </div>
            </div>

            {/* Support Text */}
            <div className="glass" style={{borderRadius:20,padding:"24px"}}>
              <h3 style={{fontFamily:"'Syne',sans-serif",fontWeight:700,marginBottom:16,fontSize:14,color:"var(--muted)",textTransform:"uppercase",letterSpacing:"0.08em"}}>
                ❤️ Support Message
              </h3>
              <div>
                <label className="lbl">{t.supportTextLabel}</label>
                <textarea className="input-g" value={local.supportText} rows={3}
                  onChange={e=>setLocal({...local,supportText:e.target.value})}
                  placeholder={t.supportSub}
                />
              </div>
            </div>

            {/* Announcement */}
            <div className="glass" style={{borderRadius:20,padding:"24px"}}>
              <h3 style={{fontFamily:"'Syne',sans-serif",fontWeight:700,marginBottom:16,fontSize:14,color:"var(--muted)",textTransform:"uppercase",letterSpacing:"0.08em"}}>
                📢 {t.announcement}
              </h3>
              <textarea className="input-g" value={local.announcement||""} rows={2}
                onChange={e=>setLocal({...local,announcement:e.target.value})}
                placeholder={t.announcePH}
              />
              <label style={{display:"flex",alignItems:"center",gap:10,marginTop:12,cursor:"pointer"}}>
                <input type="checkbox" checked={!!local.showAnnouncement}
                  onChange={e=>setLocal({...local,showAnnouncement:e.target.checked})}
                  style={{width:18,height:18,accentColor:"#8b5cf6"}}
                />
                <span style={{fontFamily:"'Syne',sans-serif",fontSize:13,color:"var(--muted)"}}>Show announcement banner</span>
              </label>
            </div>

            {/* Enabled Templates */}
            <div className="glass" style={{borderRadius:20,padding:"24px"}}>
              <h3 style={{fontFamily:"'Syne',sans-serif",fontWeight:700,marginBottom:16,fontSize:14,color:"var(--muted)",textTransform:"uppercase",letterSpacing:"0.08em"}}>
                🎨 {t.enabledTemplates}
              </h3>
              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10}}>
                {TEMPLATES_DATA.map(tmpl=>{
                  const enabled = !(local.disabledTemplates||[]).includes(tmpl.id);
                  return (
                    <label key={tmpl.id} style={{
                      display:"flex",alignItems:"center",gap:10,
                      background: enabled?"rgba(139,92,246,0.1)":"rgba(255,255,255,0.03)",
                      borderRadius:12,padding:"12px 14px",cursor:"pointer",
                      border:`1px solid ${enabled?"rgba(139,92,246,0.3)":"rgba(255,255,255,0.06)"}`,
                      transition:"all 0.2s"
                    }}>
                      <input type="checkbox" checked={enabled}
                        onChange={e=>{
                          const dis = local.disabledTemplates||[];
                          if(!e.target.checked) setLocal({...local,disabledTemplates:[...dis,tmpl.id]});
                          else setLocal({...local,disabledTemplates:dis.filter(x=>x!==tmpl.id)});
                        }}
                        style={{accentColor:"#8b5cf6"}}
                      />
                      <span style={{fontSize:16}}>{tmpl.emoji}</span>
                      <span style={{fontFamily:"'Syne',sans-serif",fontSize:12,fontWeight:600}}>{tmpl.id}</span>
                    </label>
                  );
                })}
              </div>
            </div>

            {/* Featured Template */}
            <div className="glass" style={{borderRadius:20,padding:"24px"}}>
              <h3 style={{fontFamily:"'Syne',sans-serif",fontWeight:700,marginBottom:16,fontSize:14,color:"var(--muted)",textTransform:"uppercase",letterSpacing:"0.08em"}}>
                ⭐ {t.featuredTemplate}
              </h3>
              <select className="input-g" value={local.featuredTemplate||"birthday"}
                onChange={e=>setLocal({...local,featuredTemplate:e.target.value})}
                style={{cursor:"pointer"}}
              >
                {TEMPLATES_DATA.map(tmpl=>(
                  <option key={tmpl.id} value={tmpl.id} style={{background:"#1a1a2e"}}>
                    {tmpl.emoji} {tmpl.id}
                  </option>
                ))}
              </select>
            </div>

            <button onClick={save} className="btn-glow btn-primary-g" style={{
              padding:"16px",borderRadius:16,fontSize:16,width:"100%"
            }}>
              {saved ? t.savedMsg : t.updateBtn}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

// ═══════════════════════════════════════════════════════════
//  COUNTDOWN HOOK
// ═══════════════════════════════════════════════════════════
function useCountdown(targetDate) {
  const [time, setTime] = useState({d:0,h:0,m:0,s:0,over:false});
  useEffect(()=>{
    if(!targetDate) return;
    const tick = ()=>{
      const diff = new Date(targetDate).getTime()-Date.now();
      if(diff<=0){setTime({d:0,h:0,m:0,s:0,over:true});return;}
      setTime({
        d:Math.floor(diff/86400000),
        h:Math.floor((diff%86400000)/3600000),
        m:Math.floor((diff%3600000)/60000),
        s:Math.floor((diff%60000)/1000),
        over:false
      });
    };
    tick();
    const id=setInterval(tick,1000);
    return ()=>clearInterval(id);
  },[targetDate]);
  return time;
}

// ═══════════════════════════════════════════════════════════
//  LANDING PAGE
// ═══════════════════════════════════════════════════════════
function LandingPage({ t, lang, setLang, onCreateWish, onOpenSupport, wishes, onViewWish, adminState }) {
  const [animIn, setAnimIn] = useState(false);
  const [notification, setNotification] = useState(null);

  useEffect(()=>{
    setTimeout(()=>setAnimIn(true),100);
  },[]);

  function notify(msg) {
    setNotification(msg);
    setTimeout(()=>setNotification(null),2500);
  }

  const tkeys = {birthday:t.birthday,anniversary:t.anniversary,friendship:t.friendship,love:t.love,festival:t.festival,apology:t.apology,surprise:t.surprise};

  const visibleTemplates = TEMPLATES_DATA.filter(tmpl=>!(adminState?.disabledTemplates||[]).includes(tmpl.id));

  return (
    <div style={{minHeight:"100vh",position:"relative"}}>
      {/* Announcement Banner */}
      {adminState?.showAnnouncement && adminState?.announcement && (
        <div style={{
          background:"linear-gradient(135deg,#7c3aed,#be185d)",
          textAlign:"center",padding:"10px 20px",
          fontFamily:"'Syne',sans-serif",fontSize:13,fontWeight:600,
          position:"relative",zIndex:100
        }}>
          {adminState.announcement}
        </div>
      )}

      {/* Navbar */}
      <nav style={{
        position:"sticky",top:0,zIndex:50,
        borderBottom:"1px solid rgba(255,255,255,0.06)"
      }} className="glass">
        <div style={{maxWidth:1200,margin:"0 auto",padding:"14px 24px",display:"flex",alignItems:"center",justifyContent:"space-between"}}>
          <div style={{display:"flex",alignItems:"center",gap:12}}>
            <div style={{fontSize:26,animation:"floatY 3s ease-in-out infinite"}}>✨</div>
            <div>
              <span style={{fontFamily:"'DM Serif Display',serif",fontSize:22,background:"linear-gradient(135deg,#a78bfa,#ec4899)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",backgroundClip:"text"}}>
                WishVerse
              </span>
              <span style={{fontSize:11,color:"rgba(240,240,255,0.4)",fontFamily:"'Syne',sans-serif",marginLeft:6}}>{t.by}</span>
            </div>
          </div>
          <div style={{display:"flex",alignItems:"center",gap:10}}>
            {/* Language Selector */}
            <select value={lang} onChange={e=>setLang(e.target.value)} style={{
              background:"rgba(255,255,255,0.06)",border:"1px solid rgba(255,255,255,0.12)",
              color:"#f0f0ff",borderRadius:50,padding:"8px 14px",fontSize:12,
              fontFamily:"'Syne',sans-serif",cursor:"pointer",outline:"none",
              appearance:"none",WebkitAppearance:"none"
            }}>
              {Object.entries(LANG_NAMES).map(([c,n])=><option key={c} value={c} style={{background:"#1a1a2e"}}>{LANG_FLAGS[c]} {n}</option>)}
            </select>
            <button onClick={onOpenSupport} className="btn-ghost" style={{display:"flex",alignItems:"center",gap:6,fontSize:13}}>
              ❤️ <span style={{display:"none",fontFamily:"'Syne',sans-serif"}}>Support</span>
            </button>
          </div>
        </div>
      </nav>

      {/* Notification */}
      {notification && (
        <div style={{
          position:"fixed",top:80,right:20,zIndex:9000,
          background:"linear-gradient(135deg,#7c3aed,#be185d)",
          padding:"12px 20px",borderRadius:12,
          fontFamily:"'Syne',sans-serif",fontSize:13,fontWeight:700,
          animation:"slideRight 0.3s ease",
          boxShadow:"0 8px 32px rgba(139,92,246,0.4)"
        }}>
          {notification}
        </div>
      )}

      {/* Hero Section */}
      <section style={{
        minHeight:"92vh",display:"flex",flexDirection:"column",
        alignItems:"center",justifyContent:"center",
        textAlign:"center",padding:"60px 24px 40px",
        position:"relative",zIndex:1
      }}>
        {/* Floating emojis */}
        {["🎂","💕","🎉","✨","💍","🎁"].map((e,i)=>(
          <div key={i} style={{
            position:"absolute",fontSize:28,opacity:0.12,
            animation:`floatY ${3+i*0.5}s ease-in-out infinite`,
            animationDelay:`${i*0.7}s`,
            left:`${8+i*15}%`,top:`${20+Math.sin(i)*30}%`,
            filter:"blur(1px)"
          }}>{e}</div>
        ))}

        <div style={{
          display:"inline-flex",alignItems:"center",gap:8,
          background:"rgba(139,92,246,0.12)",border:"1px solid rgba(139,92,246,0.3)",
          borderRadius:50,padding:"8px 18px",marginBottom:32,
          animation:"fadeUp 0.6s ease",
          fontFamily:"'Syne',sans-serif",fontSize:12,fontWeight:700,
          color:"#a78bfa",letterSpacing:"0.06em",textTransform:"uppercase"
        }}>
          <span>✨</span> The viral wish platform
        </div>

        <h1 style={{
          fontSize:"clamp(42px,8vw,84px)",
          fontFamily:"'DM Serif Display',serif",
          lineHeight:1.1,marginBottom:24,
          opacity: animIn?1:0,
          transform: animIn?"translateY(0)":"translateY(30px)",
          transition:"all 0.8s cubic-bezier(0.4,0,0.2,1) 0.1s"
        }}>
          <span className="grad-text">{t.tagline}</span>
        </h1>

        <p style={{
          fontSize:"clamp(15px,2.5vw,19px)",
          color:"rgba(240,240,255,0.55)",
          maxWidth:600,lineHeight:1.7,marginBottom:44,
          opacity: animIn?1:0,
          transform: animIn?"translateY(0)":"translateY(20px)",
          transition:"all 0.8s ease 0.25s",
          fontFamily:"'Plus Jakarta Sans',sans-serif"
        }}>
          {t.heroSub}
        </p>

        <div style={{
          display:"flex",flexWrap:"wrap",gap:14,justifyContent:"center",
          opacity: animIn?1:0,transition:"all 0.8s ease 0.4s"
        }}>
          <button onClick={onCreateWish} className="btn-glow btn-primary-g" style={{
            padding:"17px 38px",fontSize:17,borderRadius:50,
            boxShadow:"0 8px 40px rgba(139,92,246,0.5)"
          }}>
            {t.createWish}
          </button>
          <button onClick={()=>document.getElementById("templates-section")?.scrollIntoView({behavior:"smooth"})}
            className="btn-ghost" style={{padding:"17px 32px",fontSize:15}}>
            {t.exploreTemplates}
          </button>
        </div>

        {/* Hero preview cards */}
        <div style={{
          display:"flex",gap:16,marginTop:64,overflowX:"auto",
          paddingBottom:16,justifyContent:"center",
          opacity: animIn?1:0,transition:"all 1s ease 0.6s",
          maxWidth:"100%",padding:"0 8px"
        }}>
          {TEMPLATES_DATA.slice(0,4).map((tmpl,i)=>(
            <div key={tmpl.id} className="glass card-hover" onClick={()=>{/* preview */}} style={{
              minWidth:160,borderRadius:20,padding:"20px 16px",textAlign:"center",
              background:"rgba(255,255,255,0.03)",flexShrink:0,
              animation:`floatY ${4+i*0.5}s ease-in-out infinite`,
              animationDelay:`${i*0.3}s`,
              borderTop:`2px solid transparent`,
              borderImage:`linear-gradient(135deg,transparent,${tmpl.accent}44,transparent) 1`
            }}>
              <div style={{fontSize:36,marginBottom:10}}>{tmpl.emoji}</div>
              <div style={{
                fontSize:11,fontFamily:"'Syne',sans-serif",fontWeight:700,
                color:"rgba(240,240,255,0.5)",letterSpacing:"0.06em",textTransform:"uppercase"
              }}>{tkeys[tmpl.id]}</div>
            </div>
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section style={{padding:"80px 24px",position:"relative",zIndex:1}}>
        <div style={{maxWidth:900,margin:"0 auto"}}>
          <div style={{textAlign:"center",marginBottom:60}}>
            <h2 style={{fontFamily:"'DM Serif Display',serif",fontSize:"clamp(32px,5vw,52px)",marginBottom:12}}>
              {t.howItWorks}
            </h2>
            <div style={{width:60,height:3,background:"linear-gradient(90deg,#7c3aed,#ec4899)",margin:"0 auto",borderRadius:2}}/>
          </div>
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(240px,1fr))",gap:24}}>
            {[{emoji:"🎨",title:t.step1,desc:t.step1D},{emoji:"✏️",title:t.step2,desc:t.step2D},{emoji:"🚀",title:t.step3,desc:t.step3D}].map((s,i)=>(
              <div key={i} className="glass card-hover" style={{borderRadius:24,padding:"32px 24px",textAlign:"center"}}>
                <div style={{
                  width:64,height:64,borderRadius:"50%",
                  background:"linear-gradient(135deg,rgba(139,92,246,0.2),rgba(236,72,153,0.2))",
                  display:"flex",alignItems:"center",justifyContent:"center",
                  fontSize:28,margin:"0 auto 20px",
                  boxShadow:"0 8px 24px rgba(139,92,246,0.2)"
                }}>{s.emoji}</div>
                <div style={{
                  width:28,height:28,borderRadius:"50%",
                  background:"linear-gradient(135deg,#7c3aed,#be185d)",
                  display:"flex",alignItems:"center",justifyContent:"center",
                  fontSize:13,fontWeight:800,margin:"0 auto 16px",
                  fontFamily:"'Syne',sans-serif",position:"relative",top:0
                }}>
                  {i+1}
                </div>
                <h3 style={{fontFamily:"'DM Serif Display',serif",fontSize:22,marginBottom:10}}>{s.title}</h3>
                <p style={{color:"rgba(240,240,255,0.5)",fontSize:14,lineHeight:1.6}}>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Templates Section */}
      <section id="templates-section" style={{padding:"80px 24px",position:"relative",zIndex:1}}>
        <div style={{maxWidth:1100,margin:"0 auto"}}>
          <div style={{textAlign:"center",marginBottom:60}}>
            <h2 style={{fontFamily:"'DM Serif Display',serif",fontSize:"clamp(32px,5vw,52px)",marginBottom:12}}>
              {t.templates}
            </h2>
            <p style={{color:"rgba(240,240,255,0.45)",fontSize:15,maxWidth:500,margin:"16px auto 0"}}>
              {lang==="hg"?"Har occasion ke liye ek perfect template":
               lang==="hi"?"हर अवसर के लिए एक परफेक्ट टेम्पलेट":
               lang==="kn"?"ಪ್ರತಿ ಸಂದರ್ಭಕ್ಕೂ ಒಂದು ಸಂದೇಶ":
               "A perfect template for every occasion"}
            </p>
            <div style={{width:60,height:3,background:"linear-gradient(90deg,#7c3aed,#ec4899)",margin:"16px auto 0",borderRadius:2}}/>
          </div>
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(280px,1fr))",gap:20}}>
            {visibleTemplates.map((tmpl,i)=>(
              <div key={tmpl.id} className="card-hover" onClick={onCreateWish}
                style={{
                  borderRadius:24,overflow:"hidden",position:"relative",
                  animation:`fadeUp 0.5s ease ${i*0.1}s both`,cursor:"pointer"
                }}>
                <div style={{
                  background:`linear-gradient(160deg,${tmpl.dark} 0%,#04040f 100%)`,
                  padding:"32px 24px",position:"relative",minHeight:180
                }}>
                  {/* Glow */}
                  <div style={{
                    position:"absolute",top:-40,right:-40,
                    width:160,height:160,borderRadius:"50%",
                    background:`radial-gradient(circle,${tmpl.accent}30 0%,transparent 70%)`,
                    pointerEvents:"none"
                  }}/>
                  {/* Border gradient */}
                  <div style={{
                    position:"absolute",inset:0,borderRadius:24,
                    border:"1px solid transparent",
                    backgroundImage:`linear-gradient(#04040f,#04040f),${tmpl.grad}`,
                    backgroundOrigin:"border-box",
                    backgroundClip:"padding-box,border-box",
                    pointerEvents:"none"
                  }}/>
                  <div style={{display:"flex",alignItems:"flex-start",justifyContent:"space-between",position:"relative"}}>
                    <div>
                      <div style={{fontSize:48,marginBottom:12}}>{tmpl.emoji}</div>
                      <h3 style={{fontFamily:"'DM Serif Display',serif",fontSize:22,marginBottom:8}}>
                        {tkeys[tmpl.id]}
                      </h3>
                      <p style={{fontSize:12,color:"rgba(240,240,255,0.4)",lineHeight:1.5,maxWidth:180}}>
                        {tmpl.defaultMsg.slice(0,70)}...
                      </p>
                    </div>
                    <div style={{
                      fontSize:13,padding:"6px 14px",borderRadius:50,
                      background:"rgba(255,255,255,0.07)",
                      fontFamily:"'Syne',sans-serif",fontWeight:700,
                      color:"rgba(240,240,255,0.5)",whiteSpace:"nowrap",
                      flexShrink:0
                    }}>Use →</div>
                  </div>
                  <div style={{display:"flex",gap:4,marginTop:16,position:"relative"}}>
                    {tmpl.particles.slice(0,5).map((p,j)=>(
                      <span key={j} style={{fontSize:16,opacity:0.7}}>{p}</span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div style={{textAlign:"center",marginTop:40}}>
            <button onClick={onCreateWish} className="btn-glow btn-primary-g" style={{
              padding:"17px 42px",fontSize:17,borderRadius:50
            }}>
              {t.createWish}
            </button>
          </div>
        </div>
      </section>

      {/* Features */}
      <section style={{padding:"80px 24px",position:"relative",zIndex:1}}>
        <div style={{maxWidth:900,margin:"0 auto"}}>
          <div style={{textAlign:"center",marginBottom:60}}>
            <h2 style={{fontFamily:"'DM Serif Display',serif",fontSize:"clamp(32px,5vw,52px)",marginBottom:12}}>
              {t.features}
            </h2>
            <div style={{width:60,height:3,background:"linear-gradient(90deg,#7c3aed,#ec4899)",margin:"0 auto",borderRadius:2}}/>
          </div>
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(200px,1fr))",gap:16}}>
            {[
              {icon:"🎨",text:t.f1},{icon:"✨",text:t.f2},{icon:"🌏",text:t.f3},
              {icon:"📲",text:t.f4},{icon:"📸",text:t.f5},{icon:"⏰",text:t.f6}
            ].map((f,i)=>(
              <div key={i} className="glass card-hover" style={{borderRadius:20,padding:"24px 20px",textAlign:"center"}}>
                <div style={{fontSize:32,marginBottom:12}}>{f.icon}</div>
                <div style={{fontFamily:"'Syne',sans-serif",fontWeight:700,fontSize:13,color:"rgba(240,240,255,0.75)"}}>{f.text}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Saved Wishes */}
      {wishes.length>0 && (
        <section style={{padding:"60px 24px 80px",position:"relative",zIndex:1}}>
          <div style={{maxWidth:900,margin:"0 auto"}}>
            <h2 style={{fontFamily:"'DM Serif Display',serif",fontSize:36,marginBottom:28,textAlign:"center"}}>
              {t.myWishes}
            </h2>
            <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(260px,1fr))",gap:16}}>
              {wishes.map(w=>{
                const tmpl = TEMPLATES_DATA.find(x=>x.id===w.template)||TEMPLATES_DATA[0];
                return (
                  <div key={w.id} className="glass card-hover" onClick={()=>onViewWish(w)} style={{
                    borderRadius:20,padding:"20px",cursor:"pointer"
                  }}>
                    <div style={{display:"flex",alignItems:"center",gap:12,marginBottom:12}}>
                      <span style={{fontSize:28}}>{tmpl.emoji}</span>
                      <div>
                        <div style={{fontFamily:"'DM Serif Display',serif",fontSize:17}}>{w.title||"Untitled Wish"}</div>
                        <div style={{fontSize:11,color:"var(--muted)",fontFamily:"'Syne',sans-serif"}}>To: {w.to||"—"}</div>
                      </div>
                    </div>
                    <p style={{fontSize:12,color:"var(--muted)",lineHeight:1.5,
                      overflow:"hidden",display:"-webkit-box",WebkitLineClamp:2,WebkitBoxOrient:"vertical"
                    }}>{w.message||tmpl.defaultMsg}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* Support CTA */}
      <section style={{padding:"80px 24px",position:"relative",zIndex:1}}>
        <div style={{
          maxWidth:700,margin:"0 auto",textAlign:"center",
          padding:"56px 40px",borderRadius:32,
          background:"linear-gradient(135deg,rgba(124,58,237,0.15),rgba(190,24,93,0.15))",
          border:"1px solid rgba(255,255,255,0.1)"
        }}>
          <div style={{fontSize:52,marginBottom:16,animation:"heartbeat 1.5s ease infinite",display:"inline-block"}}>❤️</div>
          <h2 style={{fontFamily:"'DM Serif Display',serif",fontSize:"clamp(28px,5vw,44px)",marginBottom:14}}>
            {t.supportTitle}
          </h2>
          <p style={{color:"rgba(240,240,255,0.55)",fontSize:15,lineHeight:1.7,marginBottom:32}}>
            {t.supportSub}
          </p>
          <button onClick={onOpenSupport} className="btn-glow btn-primary-g" style={{padding:"17px 42px",fontSize:17,borderRadius:50}}>
            {t.supportUs}
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer style={{
        borderTop:"1px solid rgba(255,255,255,0.06)",
        padding:"32px 24px",textAlign:"center",position:"relative",zIndex:1
      }}>
        <p style={{
          fontFamily:"'Syne',sans-serif",fontSize:13,
          color:"rgba(240,240,255,0.3)",letterSpacing:"0.04em"
        }}>
          Made with <span style={{color:"#f43f5e",animation:"heartbeat 1s ease infinite",display:"inline-block"}}>❤️</span> by Imran · WishVerse ✨
        </p>
      </footer>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════
//  BUILDER PAGE
// ═══════════════════════════════════════════════════════════
function BuilderPage({ t, onBack, onSave }) {
  const [form, setForm] = useState({
    title:"", message:"", to:"", from:"",
    template:"birthday", theme:"romantic",
    photo:null, emojis:[], countdown:false, countdownDate:"",
  });
  const [showEmoji, setShowEmoji] = useState(false);
  const [notification, setNotification] = useState(null);
  const [showQR, setShowQR] = useState(false);
  const fileRef = useRef();

  const tkeys = {birthday:t.birthday,anniversary:t.anniversary,friendship:t.friendship,love:t.love,festival:t.festival,apology:t.apology,surprise:t.surprise};
  const themeKeys = {romantic:t.romantic,cute:t.cute,luxury:t.luxury,cyberpunk:t.cyberpunk};

  const selectedTmpl = TEMPLATES_DATA.find(x=>x.id===form.template)||TEMPLATES_DATA[0];
  const selectedTheme = THEMES_DATA.find(x=>x.id===form.theme)||THEMES_DATA[0];

  function set(k,v){ setForm(f=>({...f,[k]:v})); }

  function handlePhoto(e){
    const file=e.target.files?.[0];
    if(!file)return;
    const reader=new FileReader();
    reader.onload=ev=>set("photo",ev.target.result);
    reader.readAsDataURL(file);
  }

  function addEmoji(e){
    set("emojis",[...form.emojis,e]);
    set("message",form.message+e);
  }

  function handleSave(){
    const wish={
      id:uid(),
      title:form.title||`${selectedTmpl.emoji} Wish for ${form.to||"Someone Special"}`,
      message:form.message||selectedTmpl.defaultMsg,
      to:form.to, from:form.from,
      template:form.template, theme:form.theme,
      photo:form.photo,
      countdown:form.countdown, countdownDate:form.countdownDate,
      createdAt:Date.now()
    };
    onSave(wish);
    setNotification(t.wishCreated);
    setTimeout(()=>setNotification(null),2000);
    setTimeout(()=>onBack(),1500);
  }

  function handlePreview(){
    const wish={
      id:"preview",
      title:form.title||`${selectedTmpl.emoji} Wish for ${form.to||"Someone Special"}`,
      message:form.message||selectedTmpl.defaultMsg,
      to:form.to, from:form.from,
      template:form.template, theme:form.theme,
      photo:form.photo,
      countdown:form.countdown, countdownDate:form.countdownDate,
    };
    onSave(wish, true); // true = preview mode
  }

  const wishLink = `${window.location.href}#wish-preview`;
  const qrUrl = getQR(wishLink);

  return (
    <div style={{minHeight:"100vh",position:"relative",zIndex:1}}>
      {/* Notification */}
      {notification&&(
        <div style={{
          position:"fixed",top:20,right:20,zIndex:9000,
          background:"linear-gradient(135deg,#7c3aed,#be185d)",
          padding:"12px 24px",borderRadius:14,animation:"slideRight 0.3s ease",
          fontFamily:"'Syne',sans-serif",fontWeight:700,fontSize:14,
          boxShadow:"0 8px 32px rgba(139,92,246,0.5)"
        }}>{notification}</div>
      )}

      <div style={{maxWidth:860,margin:"0 auto",padding:"24px"}}>
        <button onClick={onBack} className="btn-ghost" style={{marginBottom:28}}>{t.back}</button>

        <div style={{marginBottom:36}}>
          <h1 style={{fontFamily:"'DM Serif Display',serif",fontSize:"clamp(28px,5vw,44px)",marginBottom:8}}>
            <span className="grad-text">{t.createWish}</span>
          </h1>
          <p style={{color:"var(--muted)",fontFamily:"'Syne',sans-serif",fontSize:13}}>
            Craft something beautiful and emotional
          </p>
        </div>

        <div style={{display:"grid",gridTemplateColumns:"1fr",gap:20}}>

          {/* Template Selector */}
          <div className="glass" style={{borderRadius:24,padding:"24px"}}>
            <label className="lbl">{t.selectTemplate}</label>
            <div style={{display:"flex",gap:10,flexWrap:"wrap",marginTop:4}}>
              {TEMPLATES_DATA.map(tmpl=>(
                <button key={tmpl.id} onClick={()=>set("template",tmpl.id)}
                  className="template-chip"
                  style={{
                    background: form.template===tmpl.id?tmpl.grad:"rgba(255,255,255,0.06)",
                    color:"white",
                    boxShadow: form.template===tmpl.id?`0 4px 20px ${tmpl.accent}44`:""
                  }}>
                  {tmpl.emoji} {tkeys[tmpl.id]}
                </button>
              ))}
            </div>
          </div>

          {/* Theme Selector */}
          <div className="glass" style={{borderRadius:24,padding:"24px"}}>
            <label className="lbl">{t.selectTheme}</label>
            <div style={{display:"flex",gap:10,flexWrap:"wrap",marginTop:4}}>
              {THEMES_DATA.map(th=>(
                <button key={th.id} onClick={()=>set("theme",th.id)}
                  className="template-chip"
                  style={{
                    background:th.grad,
                    color:"white",
                    boxShadow: form.theme===th.id?`0 4px 20px ${th.glow}`:""
                  }}>
                  {themeKeys[th.id]}
                </button>
              ))}
            </div>
          </div>

          {/* Main Form */}
          <div className="glass" style={{borderRadius:24,padding:"24px"}}>
            <div style={{display:"grid",gap:20}}>
              <div>
                <label className="lbl">{t.wishTitle}</label>
                <input className="input-g" value={form.title} onChange={e=>set("title",e.target.value)}
                  placeholder={t.titlePH}
                />
              </div>
              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16}}>
                <div>
                  <label className="lbl">{t.toName}</label>
                  <input className="input-g" value={form.to} onChange={e=>set("to",e.target.value)} placeholder={t.toPH}/>
                </div>
                <div>
                  <label className="lbl">{t.fromName}</label>
                  <input className="input-g" value={form.from} onChange={e=>set("from",e.target.value)} placeholder={t.fromPH}/>
                </div>
              </div>
              <div>
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:8}}>
                  <label className="lbl" style={{margin:0}}>{t.yourMessage}</label>
                  <button onClick={()=>setShowEmoji(!showEmoji)} style={{
                    background:"rgba(255,255,255,0.07)",border:"1px solid rgba(255,255,255,0.12)",
                    color:"#f0f0ff",borderRadius:8,padding:"5px 12px",fontSize:12,
                    cursor:"pointer",fontFamily:"'Syne',sans-serif",fontWeight:600
                  }}>😊 {t.addEmoji}</button>
                </div>
                {showEmoji && (
                  <div className="glass2" style={{
                    borderRadius:16,padding:16,marginBottom:12,
                    display:"flex",flexWrap:"wrap",gap:6,animation:"scaleIn 0.2s ease"
                  }}>
                    {EMOJIS_LIST.map(e=>(
                      <button key={e} onClick={()=>{addEmoji(e);setShowEmoji(false);}} style={{
                        fontSize:22,padding:"6px 8px",background:"rgba(255,255,255,0.04)",
                        border:"1px solid rgba(255,255,255,0.08)",borderRadius:8,
                        cursor:"pointer",transition:"transform 0.2s"
                      }}
                      onMouseEnter={e2=>{e2.currentTarget.style.transform="scale(1.25)";e2.currentTarget.style.background="rgba(255,255,255,0.1)";}}
                      onMouseLeave={e2=>{e2.currentTarget.style.transform="scale(1)";e2.currentTarget.style.background="rgba(255,255,255,0.04)";}}
                      >{e}</button>
                    ))}
                  </div>
                )}
                <textarea className="input-g" rows={5} value={form.message}
                  onChange={e=>set("message",e.target.value)}
                  placeholder={t.msgPH}
                />
              </div>
            </div>
          </div>

          {/* Photo Upload */}
          <div className="glass" style={{borderRadius:24,padding:"24px"}}>
            <label className="lbl">{t.uploadPhoto}</label>
            <input ref={fileRef} type="file" accept="image/*" onChange={handlePhoto} style={{display:"none"}}/>
            {form.photo ? (
              <div style={{position:"relative",display:"inline-block"}}>
                <img src={form.photo} alt="Uploaded" style={{width:"100%",maxWidth:320,borderRadius:16,display:"block"}}/>
                <button onClick={()=>set("photo",null)} style={{
                  position:"absolute",top:8,right:8,
                  background:"rgba(0,0,0,0.7)",border:"none",borderRadius:"50%",
                  width:32,height:32,cursor:"pointer",color:"white",fontSize:16
                }}>×</button>
              </div>
            ) : (
              <button onClick={()=>fileRef.current?.click()} style={{
                width:"100%",padding:"40px 24px",
                border:"2px dashed rgba(139,92,246,0.3)",borderRadius:16,
                background:"rgba(139,92,246,0.05)",cursor:"pointer",
                transition:"all 0.3s",display:"flex",flexDirection:"column",
                alignItems:"center",gap:10,color:"rgba(240,240,255,0.5)"
              }}
              onMouseEnter={e=>{e.currentTarget.style.borderColor="rgba(139,92,246,0.6)";e.currentTarget.style.background="rgba(139,92,246,0.1)";}}
              onMouseLeave={e=>{e.currentTarget.style.borderColor="rgba(139,92,246,0.3)";e.currentTarget.style.background="rgba(139,92,246,0.05)";}}>
                <span style={{fontSize:36}}>📸</span>
                <span style={{fontFamily:"'Syne',sans-serif",fontSize:13,fontWeight:600}}>
                  {t.uploadPhoto}
                </span>
                <span style={{fontSize:11,opacity:0.6}}>JPG, PNG, GIF supported</span>
              </button>
            )}
          </div>

          {/* Countdown Timer */}
          <div className="glass" style={{borderRadius:24,padding:"24px"}}>
            <label style={{
              display:"flex",alignItems:"center",gap:12,cursor:"pointer",marginBottom:form.countdown?20:0
            }}>
              <div onClick={()=>set("countdown",!form.countdown)} style={{
                width:48,height:26,borderRadius:50,
                background: form.countdown?"linear-gradient(135deg,#7c3aed,#be185d)":"rgba(255,255,255,0.1)",
                position:"relative",cursor:"pointer",transition:"all 0.3s",flexShrink:0
              }}>
                <div style={{
                  position:"absolute",top:3,left: form.countdown?"22px":"3px",
                  width:20,height:20,borderRadius:"50%",background:"white",
                  transition:"left 0.3s",boxShadow:"0 2px 6px rgba(0,0,0,0.3)"
                }}/>
              </div>
              <span style={{fontFamily:"'Syne',sans-serif",fontWeight:700,fontSize:13,color:"rgba(240,240,255,0.7)"}}>
                ⏰ {t.countdownLabel}
              </span>
            </label>
            {form.countdown && (
              <div style={{animation:"fadeUp 0.3s ease"}}>
                <label className="lbl">{t.countdownDate}</label>
                <input className="input-g" type="datetime-local" value={form.countdownDate}
                  onChange={e=>set("countdownDate",e.target.value)}
                  style={{colorScheme:"dark"}}
                />
              </div>
            )}
          </div>

          {/* Action Buttons */}
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:14}}>
            <button onClick={handlePreview} className="btn-ghost" style={{
              padding:"16px",borderRadius:16,fontSize:15,
              fontFamily:"'Syne',sans-serif",fontWeight:700
            }}>
              {t.preview}
            </button>
            <button onClick={handleSave} className="btn-glow btn-primary-g" style={{
              padding:"16px",borderRadius:16,fontSize:15,
            }}>
              {t.saveShare}
            </button>
          </div>

          {/* QR & Share */}
          <div className="glass" style={{borderRadius:24,padding:"24px"}}>
            <div style={{fontFamily:"'Syne',sans-serif",fontWeight:700,fontSize:13,color:"var(--muted)",marginBottom:16,textTransform:"uppercase",letterSpacing:"0.06em"}}>
              📤 Share Options
            </div>
            <div style={{display:"flex",gap:10,flexWrap:"wrap"}}>
              <button onClick={()=>{
                navigator.clipboard?.writeText(wishLink).then(()=>{
                  setNotification(t.linkCopied);
                  setTimeout(()=>setNotification(null),2000);
                });
              }} className="btn-ghost" style={{fontSize:13,padding:"10px 18px"}}>
                {t.copyLink}
              </button>
              <button onClick={()=>setShowQR(!showQR)} className="btn-ghost" style={{fontSize:13,padding:"10px 18px"}}>
                {t.generateQR}
              </button>
              <button onClick={()=>window.open(`https://wa.me/?text=${encodeURIComponent("✨ "+t.shareText+" "+wishLink)}`,"_blank")}
                className="btn-ghost" style={{fontSize:13,padding:"10px 18px",color:"#22c55e",borderColor:"rgba(34,197,94,0.3)"}}>
                📱 {t.whatsapp}
              </button>
              <button onClick={()=>window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(t.shareText+" "+wishLink)}`,"_blank")}
                className="btn-ghost" style={{fontSize:13,padding:"10px 18px",color:"#60a5fa",borderColor:"rgba(96,165,250,0.3)"}}>
                🐦 {t.twitter}
              </button>
            </div>
            {showQR && (
              <div style={{marginTop:20,animation:"fadeIn 0.3s ease",textAlign:"center"}}>
                <div style={{
                  display:"inline-block",background:"#000",borderRadius:20,padding:16,
                  boxShadow:"0 0 40px rgba(139,92,246,0.4)",
                  border:"2px solid rgba(139,92,246,0.3)"
                }}>
                  <img src={qrUrl} width={180} height={180} alt="Share QR"
                    style={{borderRadius:8,display:"block"}}
                    onError={e=>{e.target.parentElement.innerHTML="<div style='width:180px;height:180px;display:flex;align-items:center;justify-content:center;color:rgba(255,255,255,0.4);font-size:12px'>QR unavailable</div>";}}
                  />
                  <div style={{fontSize:11,color:"rgba(255,255,255,0.4)",fontFamily:"'Syne',sans-serif",marginTop:8}}>Scan to open wish</div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════
//  WISH VIEW PAGE (Cinematic)
// ═══════════════════════════════════════════════════════════
function WishViewPage({ wish, t, onBack, onOpenSupport }) {
  const [stage, setStage] = useState("intro"); // intro → gift → reveal → full
  const [reactions, setReactions] = useState({});
  const [floatingReactions, setFloatingReactions] = useState([]);
  const [confetti, setConfetti] = useState(false);
  const [msgVisible, setMsgVisible] = useState(false);
  const [notification, setNotification] = useState(null);

  const tmpl = TEMPLATES_DATA.find(x=>x.id===wish?.template)||TEMPLATES_DATA[0];
  const theme = THEMES_DATA.find(x=>x.id===wish?.theme)||THEMES_DATA[0];
  const countdown = useCountdown(wish?.countdown&&wish?.countdownDate?wish.countdownDate:null);

  useEffect(()=>{
    if(stage==="reveal"){
      setConfetti(true);
      setTimeout(()=>setConfetti(false),4000);
      setTimeout(()=>setMsgVisible(true),300);
    }
  },[stage]);

  // Auto-advance intro
  useEffect(()=>{
    const t=setTimeout(()=>setStage("gift"),2200);
    return ()=>clearTimeout(t);
  },[]);

  function sendReaction(r){
    setReactions(prev=>({...prev,[r]:(prev[r]||0)+1}));
    const id=uid();
    setFloatingReactions(prev=>[...prev,{id,emoji:r,x:Math.random()*60+20,y:Math.random()*30+60}]);
    setTimeout(()=>setFloatingReactions(prev=>prev.filter(x=>x.id!==id)),2100);
  }

  function notify(msg){
    setNotification(msg);
    setTimeout(()=>setNotification(null),2500);
  }

  const wishLink = window.location.href;

  const bgStyle = {
    minHeight:"100vh",position:"relative",overflow:"hidden",
    background:`radial-gradient(ellipse at 20% 20%, ${tmpl.accent}18 0%, transparent 60%), radial-gradient(ellipse at 80% 80%, ${tmpl.accent}12 0%, transparent 50%), ${tmpl.dark}`
  };

  if(stage==="intro") {
    return (
      <div style={{...bgStyle,display:"flex",alignItems:"center",justifyContent:"center"}}>
        <StarField/>
        <div style={{textAlign:"center",animation:"fadeIn 0.5s ease",zIndex:1,position:"relative"}}>
          <div style={{fontSize:80,animation:"heartbeat 1s ease infinite",marginBottom:24}}>{tmpl.emoji}</div>
          <div style={{
            fontFamily:"'DM Serif Display',serif",fontSize:"clamp(24px,6vw,48px)",
            background:`linear-gradient(135deg,${tmpl.accent},white)`,
            WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",backgroundClip:"text"
          }}>
            {wish?.to ? `For ${wish.to}` : "A Special Wish"}
          </div>
          <div style={{
            marginTop:12,fontFamily:"'Syne',sans-serif",fontSize:14,
            color:"rgba(240,240,255,0.45)",letterSpacing:"0.1em"
          }}>Opening your wish...</div>
          <div style={{marginTop:24,display:"flex",gap:6,justifyContent:"center"}}>
            {[0,1,2].map(i=>(
              <div key={i} style={{
                width:8,height:8,borderRadius:"50%",
                background:tmpl.accent,opacity:0.6,
                animation:`bounce 1s ease-in-out infinite`,
                animationDelay:`${i*0.2}s`
              }}/>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if(stage==="gift") {
    return (
      <div style={{...bgStyle,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",padding:"24px"}}>
        <StarField/>
        <Confetti active={false}/>
        <div style={{textAlign:"center",zIndex:1,position:"relative",animation:"fadeIn 0.6s ease"}}>
          {/* Particle emojis floating */}
          {tmpl.particles.map((p,i)=>(
            <div key={i} style={{
              position:"absolute",fontSize:20,opacity:0.3,
              left:`${10+i*15}%`,top:`${20+Math.sin(i*1.5)*20}%`,
              animation:`floatY ${3+i*0.4}s ease-in-out infinite`,
              animationDelay:`${i*0.5}s`
            }}>{p}</div>
          ))}

          <div style={{marginBottom:16,fontFamily:"'Syne',sans-serif",fontSize:13,color:"rgba(240,240,255,0.45)",letterSpacing:"0.1em"}}>
            {t.openGift}
          </div>

          {/* Giant gift box */}
          <div onClick={()=>setStage("reveal")} style={{
            fontSize:120,cursor:"pointer",display:"inline-block",
            animation:"giftWiggle 1.5s ease-in-out infinite",
            filter:`drop-shadow(0 0 30px ${tmpl.accent}88)`,
            userSelect:"none"
          }}>
            🎁
          </div>

          <div style={{marginTop:24,fontFamily:"'Plus Jakarta Sans',sans-serif",color:"rgba(240,240,255,0.5)",fontSize:14}}>
            {t.scrollDown}
          </div>

          <div style={{marginTop:8,animation:"bounce 2s ease infinite",fontSize:20}}>👇</div>
        </div>
      </div>
    );
  }

  // Full reveal
  return (
    <div style={bgStyle}>
      <StarField/>
      <Confetti active={confetti}/>

      {/* Floating reactions */}
      {floatingReactions.map(fr=>(
        <div key={fr.id} className="reaction-float" style={{
          left:`${fr.x}%`,top:"auto",bottom:`${fr.y}%`,
          "--tx":`${(Math.random()-0.5)*120}px`,
          "--ty":"-180px"
        }}>{fr.emoji}</div>
      ))}

      {/* Notification */}
      {notification&&(
        <div style={{
          position:"fixed",top:20,right:20,zIndex:9000,
          background:"linear-gradient(135deg,#7c3aed,#be185d)",
          padding:"12px 24px",borderRadius:14,animation:"slideRight 0.3s ease",
          fontFamily:"'Syne',sans-serif",fontWeight:700,fontSize:14,
          boxShadow:"0 8px 32px rgba(139,92,246,0.5)"
        }}>{notification}</div>
      )}

      {/* Back button */}
      <div style={{position:"fixed",top:16,left:16,zIndex:100}}>
        <button onClick={onBack} className="btn-ghost" style={{fontSize:13,padding:"10px 18px",backdropFilter:"blur(10px)"}}>
          {t.back}
        </button>
      </div>

      <div style={{maxWidth:700,margin:"0 auto",padding:"80px 24px 120px",position:"relative",zIndex:1}}>

        {/* Header */}
        <div style={{textAlign:"center",marginBottom:56,animation:"fadeUp 0.8s ease"}}>
          <div style={{fontSize:72,marginBottom:16,filter:`drop-shadow(0 0 24px ${tmpl.accent}88)`}}>
            {tmpl.emoji}
          </div>
          {wish?.to && (
            <div style={{
              fontFamily:"'Syne',sans-serif",fontSize:13,letterSpacing:"0.12em",
              textTransform:"uppercase",color:"rgba(240,240,255,0.4)",marginBottom:10
            }}>
              For
            </div>
          )}
          <h1 style={{
            fontFamily:"'DM Serif Display',serif",
            fontSize:"clamp(32px,7vw,60px)",lineHeight:1.15,
            marginBottom:16
          }}>
            <span style={{
              background:`linear-gradient(135deg,${tmpl.accent},white,${tmpl.accent})`,
              backgroundSize:"200% auto",
              WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",
              backgroundClip:"text",animation:"shimmer 3s linear infinite"
            }}>
              {wish?.title||`${tmpl.emoji} A Special Wish`}
            </span>
          </h1>
          {wish?.to && (
            <div style={{
              display:"inline-block",
              padding:"8px 24px",borderRadius:50,
              background:`linear-gradient(135deg,${tmpl.accent}22,${tmpl.accent}44)`,
              border:`1px solid ${tmpl.accent}44`,
              fontFamily:"'DM Serif Display',serif",fontSize:22,
              color:tmpl.accent
            }}>
              {wish.to} 💝
            </div>
          )}
        </div>

        {/* Photo */}
        {wish?.photo && (
          <div style={{
            textAlign:"center",marginBottom:48,
            animation:"scaleIn 0.8s cubic-bezier(0.4,0,0.2,1) 0.2s both"
          }}>
            <img src={wish.photo} alt="Special moment" style={{
              maxWidth:"100%",width:420,borderRadius:28,display:"inline-block",
              boxShadow:`0 24px 80px ${tmpl.accent}44, 0 8px 32px rgba(0,0,0,0.6)`,
              border:`2px solid ${tmpl.accent}33`
            }}/>
          </div>
        )}

        {/* Message Card */}
        <div style={{
          borderRadius:28,padding:"40px 36px",marginBottom:48,
          background:`linear-gradient(135deg,rgba(255,255,255,0.05),rgba(255,255,255,0.02))`,
          backdropFilter:"blur(20px)",
          border:`1px solid ${tmpl.accent}33`,
          boxShadow:`0 0 60px ${tmpl.accent}22`,
          animation:"fadeUp 0.8s ease 0.3s both"
        }}>
          {/* Opening quotes */}
          <div style={{
            fontSize:80,lineHeight:0.8,color:tmpl.accent,opacity:0.3,
            fontFamily:"'DM Serif Display',serif",marginBottom:8
          }}>"</div>
          <p style={{
            fontFamily:"'DM Serif Display',serif",
            fontSize:"clamp(18px,3vw,24px)",
            lineHeight:1.8,color:"rgba(240,240,255,0.9)",
            whiteSpace:"pre-wrap",
            animation: msgVisible?"typewriter 3s steps(60,end) forwards":"none"
          }}>
            {wish?.message||TEMPLATES_DATA.find(x=>x.id===wish?.template)?.defaultMsg||""}
          </p>
          {wish?.from && (
            <div style={{
              marginTop:28,textAlign:"right",
              fontFamily:"'DM Serif Display',serif",fontSize:20,
              color:tmpl.accent,fontStyle:"italic"
            }}>
              — {wish.from} 💕
            </div>
          )}
        </div>

        {/* Countdown Timer */}
        {wish?.countdown && wish?.countdownDate && !countdown.over && (
          <div style={{
            borderRadius:24,padding:"32px 24px",marginBottom:48,textAlign:"center",
            background:"rgba(255,255,255,0.03)",border:`1px solid ${tmpl.accent}22`,
            animation:"fadeUp 0.8s ease 0.5s both"
          }}>
            <div style={{fontFamily:"'DM Serif Display',serif",fontSize:20,marginBottom:24,color:"rgba(240,240,255,0.6)"}}>
              ⏰ Countdown
            </div>
            <div style={{display:"flex",justifyContent:"center",gap:16,flexWrap:"wrap"}}>
              {[{v:countdown.d,l:"Days"},{v:countdown.h,l:"Hours"},{v:countdown.m,l:"Mins"},{v:countdown.s,l:"Secs"}].map(u=>(
                <div key={u.l} style={{
                  background:`linear-gradient(135deg,${tmpl.accent}22,${tmpl.accent}11)`,
                  border:`1px solid ${tmpl.accent}33`,
                  borderRadius:20,padding:"20px 24px",minWidth:90,textAlign:"center"
                }}>
                  <div style={{
                    fontFamily:"'Syne',sans-serif",fontWeight:800,fontSize:36,
                    background:`linear-gradient(135deg,${tmpl.accent},white)`,
                    WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",backgroundClip:"text"
                  }}>{String(u.v).padStart(2,"0")}</div>
                  <div style={{fontSize:11,color:"rgba(240,240,255,0.4)",fontFamily:"'Syne',sans-serif",marginTop:4}}>{u.l}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Floating particles */}
        <div style={{position:"relative",height:80,marginBottom:24}}>
          {tmpl.particles.map((p,i)=>(
            <div key={i} style={{
              position:"absolute",fontSize:24,
              left:`${i*14+5}%`,top:0,
              animation:`floatY ${2.5+i*0.3}s ease-in-out infinite`,
              animationDelay:`${i*0.4}s`,
              filter:`drop-shadow(0 0 8px ${tmpl.accent}66)`
            }}>{p}</div>
          ))}
        </div>

        {/* Reactions */}
        <div style={{
          borderRadius:24,padding:"28px 24px",marginBottom:32,
          background:"rgba(255,255,255,0.03)",border:"1px solid rgba(255,255,255,0.07)",
          textAlign:"center",animation:"fadeUp 0.8s ease 0.6s both"
        }}>
          <div style={{fontFamily:"'Syne',sans-serif",fontSize:12,fontWeight:700,
            textTransform:"uppercase",letterSpacing:"0.08em",
            color:"rgba(240,240,255,0.4)",marginBottom:20}}>
            {t.reactions}
          </div>
          <div style={{display:"flex",flexWrap:"wrap",gap:12,justifyContent:"center",marginBottom:16}}>
            {REACTIONS_LIST.map(r=>(
              <button key={r} onClick={()=>sendReaction(r)} style={{
                fontSize:30,cursor:"pointer",background:"none",border:"none",
                transition:"transform 0.2s",padding:4,
                position:"relative"
              }}
              onMouseEnter={e=>{e.currentTarget.style.transform="scale(1.4)";}}
              onMouseLeave={e=>{e.currentTarget.style.transform="scale(1)";}}
              >
                {r}
                {reactions[r]>0 && (
                  <span style={{
                    position:"absolute",top:-8,right:-8,
                    fontSize:10,background:"linear-gradient(135deg,#7c3aed,#be185d)",
                    borderRadius:50,width:18,height:18,
                    display:"flex",alignItems:"center",justifyContent:"center",
                    fontFamily:"'Syne',sans-serif",fontWeight:800
                  }}>{reactions[r]}</span>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Share Buttons */}
        <div style={{animation:"fadeUp 0.8s ease 0.7s both"}}>
          <div style={{fontFamily:"'Syne',sans-serif",fontSize:12,fontWeight:700,
            textTransform:"uppercase",letterSpacing:"0.08em",
            color:"rgba(240,240,255,0.4)",marginBottom:16,textAlign:"center"
          }}>
            {t.shareOn}
          </div>
          <div style={{display:"flex",gap:10,flexWrap:"wrap",justifyContent:"center",marginBottom:24}}>
            <button onClick={()=>window.open(`https://wa.me/?text=${encodeURIComponent("✨ "+t.shareText+" "+wishLink)}`,"_blank")}
              className="btn-ghost" style={{fontSize:14,padding:"12px 22px",borderColor:"rgba(34,197,94,0.3)",color:"#22c55e"}}>
              📱 {t.whatsapp}
            </button>
            <button onClick={()=>window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(t.shareText+" "+wishLink)}`,"_blank")}
              className="btn-ghost" style={{fontSize:14,padding:"12px 22px",borderColor:"rgba(96,165,250,0.3)",color:"#60a5fa"}}>
              🐦 {t.twitter}
            </button>
            <button onClick={()=>{
              navigator.clipboard?.writeText(wishLink).then(()=>{notify(t.linkCopied);});
            }} className="btn-ghost" style={{fontSize:14,padding:"12px 22px"}}>
              🔗 {t.copyLink}
            </button>
          </div>
        </div>

        {/* Support Button */}
        <div style={{textAlign:"center",animation:"fadeUp 0.8s ease 0.8s both"}}>
          <button onClick={onOpenSupport} style={{
            background:"linear-gradient(135deg,rgba(139,92,246,0.15),rgba(236,72,153,0.15))",
            border:"1px solid rgba(255,255,255,0.1)",borderRadius:16,
            padding:"16px 32px",cursor:"pointer",color:"rgba(240,240,255,0.7)",
            fontFamily:"'Syne',sans-serif",fontSize:14,transition:"all 0.3s",width:"100%"
          }}
          onMouseEnter={e=>{e.currentTarget.style.background="linear-gradient(135deg,rgba(139,92,246,0.25),rgba(236,72,153,0.25))";}}
          onMouseLeave={e=>{e.currentTarget.style.background="linear-gradient(135deg,rgba(139,92,246,0.15),rgba(236,72,153,0.15))";}}
          >
            ❤️ {t.supportTitle}
          </button>
        </div>
      </div>

      {/* Made with WishVerse footer */}
      <div style={{
        position:"fixed",bottom:0,left:0,right:0,zIndex:100,
        padding:"12px 24px",textAlign:"center",
        background:"rgba(4,4,15,0.85)",backdropFilter:"blur(20px)",
        borderTop:"1px solid rgba(255,255,255,0.06)"
      }}>
        <span style={{
          fontFamily:"'Syne',sans-serif",fontSize:12,
          color:"rgba(240,240,255,0.35)",letterSpacing:"0.04em"
        }}>
          {t.madeWith} · by Imran ✨
        </span>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════
//  MAIN APP
// ═══════════════════════════════════════════════════════════
export default function WishVerse() {
  const [lang, setLang] = useState("en");
  const [showLang, setShowLang] = useState(true);
  const [page, setPage] = useState("landing"); // landing | builder | view | admin
  const [wishes, setWishes] = useState([]);
  const [currentWish, setCurrentWish] = useState(null);
  const [showSupport, setShowSupport] = useState(false);
  const [adminState, setAdminState] = useState({
    upiId: DEFAULT_UPI,
    supportText: "If this website made someone smile, please support us 🌸",
    announcement: "",
    showAnnouncement: false,
    disabledTemplates: [],
    featuredTemplate: "birthday"
  });

  const t = T[lang] || T.en;

  // Admin route via hash
  useEffect(()=>{
    const hash = window.location.hash;
    if(hash==="#admin-secret" || hash==="#/admin-secret") setPage("admin");
  },[]);

  function handleSaveWish(wish, preview=false) {
    if(!preview) {
      setWishes(prev=>[wish,...prev.filter(w=>w.id!==wish.id)]);
    }
    setCurrentWish(wish);
    setPage("view");
  }

  if(showLang) {
    return (
      <>
        <GlobalStyles/>
        <LanguagePopup onSelect={l=>{setLang(l);setShowLang(false);}}/>
      </>
    );
  }

  return (
    <div style={{background:"#04040f",minHeight:"100vh",color:"#f0f0ff"}}>
      <GlobalStyles/>
      <StarField/>

      {page==="landing" && (
        <LandingPage
          t={t} lang={lang} setLang={setLang}
          onCreateWish={()=>setPage("builder")}
          onOpenSupport={()=>setShowSupport(true)}
          wishes={wishes}
          onViewWish={w=>{setCurrentWish(w);setPage("view");}}
          adminState={adminState}
        />
      )}

      {page==="builder" && (
        <BuilderPage
          t={t}
          onBack={()=>setPage("landing")}
          onSave={handleSaveWish}
        />
      )}

      {page==="view" && currentWish && (
        <WishViewPage
          wish={currentWish}
          t={t}
          onBack={()=>setPage("landing")}
          onOpenSupport={()=>setShowSupport(true)}
        />
      )}

      {page==="admin" && (
        <AdminPanel
          t={t}
          onBack={()=>setPage("landing")}
          adminState={adminState}
          setAdminState={s=>{
            setAdminState(s);
            // In Next.js: localStorage.setItem('wv_admin', JSON.stringify(s))
          }}
        />
      )}

      {showSupport && (
        <SupportPopup
          t={t}
          onClose={()=>setShowSupport(false)}
          upiId={adminState.upiId}
        />
      )}
    </div>
  );
}
