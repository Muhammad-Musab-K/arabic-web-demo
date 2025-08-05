'use client';
import { useTranslation } from 'react-i18next';

const Footer = () => {
  const { t } = useTranslation();

  const footerLinks = {
    downloadApp: [
      { name: 'Google Play', icon: '📱' },
      { name: 'App Store', icon: '🍎' }
    ],
    customerService: [
      { name: t('faq'), url: '#' },
      { name: t('privacyPolicy'), url: '#' },
      { name: t('termsConditions'), url: '#' },
      { name: t('loyaltyProgram'), url: '#' },
      { name: t('exchangeReturnPolicy'), url: '#' }
    ],
    company: [
      { name: t('contactUs'), url: '#' },
      { name: t('aboutUs'), url: '#' }
    ]
  };

  const paymentMethods = [
    { name: 'Visa', icon: '💳' },
    { name: 'Mastercard', icon: '💳' },
    { name: 'Mada', icon: '💳' },
    { name: 'Apple Pay', icon: '📱' },
    { name: 'STC Pay', icon: '📱' }
  ];

  return (
    <footer className="bg-blue-900 text-white">
      {/* Main Footer */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Download App */}
          <div>
            <h3 className="text-lg font-bold mb-4">{t('downloadApp')}</h3>
            <div className="space-y-2">
              {footerLinks.downloadApp.map((app, index) => (
                <div key={index} className="flex items-center space-x-2 rtl:space-x-reverse">
                  <span className="text-xl">{app.icon}</span>
                  <span className="text-sm">{app.name}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Customer Service */}
          <div>
            <h3 className="text-lg font-bold mb-4">{t('customerService')}</h3>
            <ul className="space-y-2">
              {footerLinks.customerService.map((link, index) => (
                <li key={index}>
                  <a 
                    href={link.url} 
                    className="text-sm hover:text-blue-300 transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-lg font-bold mb-4">{t('company')}</h3>
            <ul className="space-y-2">
              {footerLinks.company.map((link, index) => (
                <li key={index}>
                  <a 
                    href={link.url} 
                    className="text-sm hover:text-blue-300 transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-blue-800">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
            {/* Copyright */}
            <p className="text-sm text-gray-300">{t('copyright')}</p>
            
            {/* Payment Methods */}
            <div className="flex items-center space-x-4 rtl:space-x-reverse">
              {paymentMethods.map((method, index) => (
                <div key={index} className="flex items-center space-x-1 rtl:space-x-reverse">
                  <span className="text-lg">{method.icon}</span>
                  <span className="text-xs">{method.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* WhatsApp Button */}
      <div className="fixed bottom-6 left-6 z-50">
        <a
          href="https://wa.me/1234567890"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-green-500 text-white p-4 rounded-full shadow-lg hover:bg-green-600 transition-all duration-300 hover:scale-110 flex items-center justify-center w-14 h-14"
          title="Contact us on WhatsApp"
        >
          <svg 
            className="w-7 h-7" 
            fill="currentColor" 
            viewBox="0 0 24 24"
          >
            <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.771-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.006c.106.005.249-.04.39.298.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.086-.177.18-.076.354.101.174.449.741.964 1.201.662.591 1.221.774 1.394.86s.274.072.376-.043c.101-.116.433-.506.549-.68.116-.173.231-.145.39-.087s1.011.477 1.184.564.289.13.332.202c.045.072.045.419-.1.824zm-3.423-14.416c-6.627 0-12 5.373-12 12s5.373 12 12 12 12-5.373 12-12-5.373-12-12-12zm.029 18.88c-1.161 0-2.305-.292-3.318-.844l-3.677.964.984-3.595c-.607-1.052-.927-2.246-.926-3.468.001-3.825 3.113-6.937 6.937-6.937 1.856.001 3.598.723 4.907 2.034 1.31 1.311 2.031 3.054 2.03 4.908-.001 3.825-3.113 6.938-6.937 6.938z"/>
          </svg>
        </a>
      </div>
    </footer>
  );
};

export default Footer; 