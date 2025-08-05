'use client';
import { useTranslation } from 'react-i18next';

const PromotionalBanner = ({ banner }) => {
  const { t } = useTranslation();

  return (
    <div className="bg-gradient-to-br from-blue-600 to-purple-700 rounded-xl p-6 text-white relative overflow-hidden group hover:shadow-2xl transition-all duration-300">
      <div className="relative z-10">
        <h3 className="text-xl font-bold mb-3">{t(banner.title)}</h3>
        
        <div className="flex items-center gap-4 mb-4">
          <div className="text-center">
            <span className="text-2xl font-bold text-yellow-300">{banner.newPrice}</span>
            <span className="text-sm ml-1">{t('riyal')}</span>
          </div>
          <div className="text-center">
            <span className="text-lg line-through opacity-70">{banner.oldPrice}</span>
            <span className="text-sm ml-1 opacity-70">{t('riyal')}</span>
          </div>
        </div>
        
        <button className="bg-white text-blue-600 px-4 py-2 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-200 transform hover:scale-105">
          {t('shopNow')}
        </button>
      </div>
      
      {/* Product Image */}
      <div className="absolute right-4 top-4 w-24 h-24 rtl:left-4 rtl:right-auto">
        <img 
          src={banner.image} 
          alt={banner.title}
          className="w-full h-full object-cover rounded-lg group-hover:scale-110 transition-transform duration-300"
        />
      </div>
    </div>
  );
};

export default PromotionalBanner; 