import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

const resources = {
  en: {
    translation: {
      // Header
      logo: "DUKAN",
      searchPlaceholder: "Search for",
      smartPhones: "Smart Phones",
      smartScreens: "Smart Screens", 
      electronicDevices: "Electronic Devices",
      offersMagazine: "Offers Magazine",
      english: "English",
      dukanBranches: "Dukan Branches",
      
      // Hero Section
      heroTitle1: "We ruined it to the max with electronics",
      heroTitle2: "Beauty your life is easier than Giza The small fourth kitchen",
      nikayTV: "Nikay 50 Inch TV ULTRA HD, SMART LED",
      oled: "OLED",
      dual: "DUAL",
      nikai: "NIKAI",
      ultimateViewing: "Ultimate Viewing Experience",
      webosHub: "webOS Hub",
      riyal: "Riyal",
      installmentWithTamara: "Installment with Tamara",
      freeDelivery: "Free Delivery",
      tvDescription: "Nikay Ultra HD Smart TV and Active. 50 In VULTRA HD, SMART LED",
      tamara: "Tamara",
      installmentUpToFour: "Install your payments up to four installments",
      shopNow: "Shop Now",
      
      // Product Sections
      smartScreensTitle: "Smart Screens",
      electronicDevicesTitle: "Electronic Devices", 
      smartPhonesTitle: "Smart Phones",
      addToCart: "Add to Cart",
      
      // Promotional Banners
      ruinedWithElectronics: "We ruined it with electronics",
      offersOnScreens: "Offers you can't miss on screens",
      airAsYouLike: "Air as you like and offers that satisfy the budget",
      
      // Newsletter
      stayInTouch: "Stay in touch",
      enterEmail: "Enter email address",
      send: "Send",
      followUsVia: "Follow us via",
      
      // Footer
      downloadApp: "Download the App",
      customerService: "Customer Service",
      faq: "FAQ",
      privacyPolicy: "Privacy Policy",
      termsConditions: "Terms and Conditions",
      loyaltyProgram: "Loyalty Program D Plus",
      exchangeReturnPolicy: "Exchange and Return Policy",
      company: "Company",
      contactUs: "Contact Us",
      aboutUs: "About Us",
      copyright: "Copyright 2003 Dukan All rights reserved"
    }
  },
  ar: {
    translation: {
      // Header
      logo: "الدكان",
      searchPlaceholder: "ابحث عن",
      smartPhones: "الهواتف الذكية",
      smartScreens: "الشاشات الذكية",
      electronicDevices: "الأجهزة الإلكترونية", 
      offersMagazine: "مجلة العروض",
      english: "English",
      dukanBranches: "فروع الدكان",
      
      // Hero Section
      heroTitle1: "خربناها عال الآخر بالإلكترونيات",
      heroTitle2: "الجمال حياتك اسهل من الجيزة المطبخ الصغيرة الرابعة",
      nikayTV: "شاشة نيكاي الترا اتش دي سمارت و النش. 50 In VULTRA HD, SMART LED",
      oled: "OLED",
      dual: "DUAL", 
      nikai: "NIKAI",
      ultimateViewing: "Ultimate Viewing Experience",
      webosHub: "webOS Hub",
      riyal: "ريال",
      installmentWithTamara: "قسط مع تمارا",
      freeDelivery: "توصيل مجاني",
      tvDescription: "شاشة نيكاي الترا اتش دي سمارت و النش. 50 In VULTRA HD, SMART LED",
      tamara: "تمارا",
      installmentUpToFour: "قسط مدفوعاتل حتى أربع دفعات",
      shopNow: "تسوق الان",
      
      // Product Sections
      smartScreensTitle: "الشاشات الذكية",
      electronicDevicesTitle: "الأجهزة الإلكترونية",
      smartPhonesTitle: "الجوالات الذكية", 
      addToCart: "أضف إلى السلة",
      
      // Promotional Banners
      ruinedWithElectronics: "خربناها بالإلكترونيات",
      offersOnScreens: "عروض ما تفوتها على الشاشات",
      airAsYouLike: "هواء على كيفك و عروض ترضي الميزانية",
      
      // Newsletter
      stayInTouch: "كن على اتصال",
      enterEmail: "ادخل البريد الإلكتروني",
      send: "أرسل",
      followUsVia: "تابعنا عبر",
      
      // Footer
      downloadApp: "حمل التطبيق",
      customerService: "خدمة العملاء",
      faq: "الأسئلة الشائعة",
      privacyPolicy: "سياسة الخصوصية",
      termsConditions: "الشروط والأحكام",
      loyaltyProgram: "برنامج الولاء دي بلس",
      exchangeReturnPolicy: "سياسة الاستبدال و الاسترجاع",
      company: "شركة",
      contactUs: "اتصل بنا",
      aboutUs: "من نحن",
      copyright: "حقوق الطبع والنشر 2003 الدكان جميع الحقوق محفوظة"
    }
  }
};

// Initialize i18n only if it hasn't been initialized yet
if (!i18n.isInitialized) {
  i18n
    .use(LanguageDetector)
    .use(initReactI18next)
    .init({
      resources,
      fallbackLng: 'ar',
      debug: false,
      interpolation: {
        escapeValue: false,
      },
    });
}

export default i18n; 