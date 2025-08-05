'use client';
import { useTranslation } from 'react-i18next';
import { useState, useEffect } from 'react';

const Header = () => {
  const { t, i18n } = useTranslation();
  const [searchQuery, setSearchQuery] = useState('');

  const toggleLanguage = () => {
    const newLang = i18n.language === 'ar' ? 'en' : 'ar';
    i18n.changeLanguage(newLang);
    document.documentElement.dir = newLang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = newLang;
  };

  useEffect(() => {
    // Set initial direction based on current language
    const currentLang = i18n.language || 'ar';
    document.documentElement.dir = currentLang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = currentLang;
  }, [i18n.language]);

  const handleSearch = (e) => {
    e.preventDefault();
    console.log('Searching for:', searchQuery);
  };

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      {/* Top Bar */}
      <div className="bg-blue-900 text-white py-2 relative">
        <div className="container mx-auto px-4 flex items-center justify-between">
          {/* Logo - Left Side */}
          <div className="flex items-center">
            <h1 className="text-xl font-bold">{t('logo')}</h1>
          </div>
          
          {/* Search Form - Center Fixed Position */}
          <div className=" left-1/2 ">
            <form onSubmit={handleSearch} className="flex items-center">
              <input
                type="text"
                placeholder={t('searchPlaceholder')}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="px-3 py-1 rounded text-gray-900 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 w-48 md:w-64"
              />
              <button
                type="submit"
                className="px-3 py-1 bg-blue-600 rounded hover:bg-blue-700 transition-colors"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </button>
            </form>
          </div>
          
          {/* Right Side Icons and Language Toggle */}
          <div className="flex items-center space-x-3 rtl:space-x-reverse">
            {/* <button className="p-2 hover:bg-blue-800 rounded-md transition-colors">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-2.5 5M7 13l2.5 5m6-5v6a2 2 0 01-2 2H9a2 2 0 01-2-2v-6m6 0V9a2 2 0 00-2-2H9a2 2 0 00-2 2v4.01" />
              </svg>
            </button> */}
            <button className="p-2 hover:bg-blue-800 rounded-md transition-colors">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
            </button>
            <button className="p-2 hover:bg-blue-800 rounded-md transition-colors">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            </button>
            <button
              onClick={toggleLanguage}
              className="text-sm hover:underline"
            >
              {t('english')} | {t('dukanBranches')}
            </button>
          </div>
        </div>
      </div>

      {/* Navigation Bar */}
      <nav className="bg-white py-4">
        <div className="container mx-auto px-4">
          <ul className="flex items-center justify-center space-x-8 rtl:space-x-reverse">
            <li>
              <a href="#smart-phones" className="text-gray-700 hover:text-blue-600 font-medium transition-colors">
                {t('smartPhones')}
              </a>
            </li>
            <li>
              <a href="#smart-screens" className="text-gray-700 hover:text-blue-600 font-medium transition-colors">
                {t('smartScreens')}
              </a>
            </li>
            <li>
              <a href="#electronic-devices" className="text-gray-700 hover:text-blue-600 font-medium transition-colors">
                {t('electronicDevices')}
              </a>
            </li>
            <li>
              <a href="#offers" className="text-gray-700 hover:text-blue-600 font-medium transition-colors">
                {t('offersMagazine')}
              </a>
            </li>
          </ul>
        </div>
      </nav>
    </header>
  );
};

export default Header; 