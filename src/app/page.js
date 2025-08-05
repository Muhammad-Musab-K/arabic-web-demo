'use client';
import { useTranslation } from 'react-i18next';
import Header from '../components/Header';
import HeroBanner from '../components/HeroBanner';
import ProductSection from '../components/ProductSection';
import PromotionalBanner from '../components/PromotionalBanner';
import Newsletter from '../components/Newsletter';
import Footer from '../components/Footer';

// Sample product data
const smartScreensProducts = [
  {
    name: "التلفزيون نيكاي 50 بوصة الترا اتش دي سمارت ال اي دي",
    image: "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=300&h=200&fit=crop&crop=center",
    oldPrice: "1,389.00",
    newPrice: "949.00"
  },
  {
    name: "شاشة سامسونج 55 بوصة 4K سمارت تي في",
    image: "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=300&h=200&fit=crop&crop=center",
    oldPrice: "2,199.00",
    newPrice: "1,799.00"
  },
  {
    name: "شاشة ال جي 65 بوصة OLED سمارت تي في",
    image: "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=300&h=200&fit=crop&crop=center",
    oldPrice: "3,499.00",
    newPrice: "2,999.00"
  },
  {
    name: "شاشة سوني 75 بوصة 8K سمارت تي في",
    image: "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=300&h=200&fit=crop&crop=center",
    oldPrice: "4,999.00",
    newPrice: "4,299.00"
  }
];

const electronicDevicesProducts = [
  {
    name: "مبرد مياه كهربائي سمارت",
    image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=300&h=200&fit=crop&crop=center",
    oldPrice: "299.00",
    newPrice: "199.00"
  },
  {
    name: "طنجرة ضغط كهربائية",
    image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=300&h=200&fit=crop&crop=center",
    oldPrice: "399.00",
    newPrice: "299.00"
  },
  {
    name: "موقد كهربائي سمارت",
    image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=300&h=200&fit=crop&crop=center",
    oldPrice: "599.00",
    newPrice: "449.00"
  },
  {
    name: "غلاية كهربائية سريعة",
    image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=300&h=200&fit=crop&crop=center",
    oldPrice: "199.00",
    newPrice: "149.00"
  },
  {
    name: "مفرمة طعام كهربائية",
    image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=300&h=200&fit=crop&crop=center",
    oldPrice: "249.00",
    newPrice: "179.00"
  },
  {
    name: "قاتل حشرات كهربائي",
    image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=300&h=200&fit=crop&crop=center",
    oldPrice: "99.00",
    newPrice: "69.00"
  },
  {
    name: "مكواة بخار كهربائية",
    image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=300&h=200&fit=crop&crop=center",
    oldPrice: "179.00",
    newPrice: "129.00"
  },
  {
    name: "خلاط كهربائي متعدد الوظائف",
    image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=300&h=200&fit=crop&crop=center",
    oldPrice: "349.00",
    newPrice: "279.00"
  }
];

const smartPhonesProducts = [
  {
    name: "أوبو ايه 3 إكس 4 جي، 128 جيجا، أحمر",
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=300&h=200&fit=crop&crop=center",
    oldPrice: "899.00",
    newPrice: "699.00"
  },
  {
    name: "ابل ايفون 16 برو - 128 جيجا بايت - تيتانيوم صحراوي",
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=300&h=200&fit=crop&crop=center",
    oldPrice: "4,999.00",
    newPrice: "4,599.00"
  },
  {
    name: "سامسونج جالكسي اس 24 الترا - 256 جيجا - أسود",
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=300&h=200&fit=crop&crop=center",
    oldPrice: "3,799.00",
    newPrice: "3,399.00"
  },
  {
    name: "شاومي ريدمي نوت 13 برو - 256 جيجا - أزرق",
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=300&h=200&fit=crop&crop=center",
    oldPrice: "1,299.00",
    newPrice: "999.00"
  }
];

const promotionalBanners = [
  {
    title: "ruinedWithElectronics",
    image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=100&h=100&fit=crop&crop=center",
    oldPrice: "199.00",
    newPrice: "129.00"
  },
  {
    title: "ruinedWithElectronics",
    image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=100&h=100&fit=crop&crop=center",
    oldPrice: "299.00",
    newPrice: "199.00"
  },
  {
    title: "ruinedWithElectronics",
    image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=100&h=100&fit=crop&crop=center",
    oldPrice: "149.00",
    newPrice: "99.00"
  }
];

const bottomBanners = [
  {
    title: "offersOnScreens",
    image: "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=200&h=150&fit=crop&crop=center",
    oldPrice: "2,999.00",
    newPrice: "2,499.00"
  },
  {
    title: "airAsYouLike",
    image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=200&h=150&fit=crop&crop=center",
    oldPrice: "599.00",
    newPrice: "449.00"
  }
];

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      <main>
        <HeroBanner />
        
        {/* Smart Screens Section */}
        <ProductSection 
          title="smartScreensTitle"
          products={smartScreensProducts}
          id="smart-screens"
        />
        
        {/* Mid-page Promotional Banners */}
        <section className="py-8 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {promotionalBanners.map((banner, index) => (
                <PromotionalBanner key={index} banner={banner} />
              ))}
            </div>
          </div>
        </section>
        
        {/* Electronic Devices Section */}
        <ProductSection 
          title="electronicDevicesTitle"
          products={electronicDevicesProducts}
          id="electronic-devices"
        />
        
        {/* Smart Phones Section */}
        <ProductSection 
          title="smartPhonesTitle"
          products={smartPhonesProducts}
          id="smart-phones"
        />
        
        {/* Bottom Promotional Banners */}
        <section className="py-8 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {bottomBanners.map((banner, index) => (
                <PromotionalBanner key={index} banner={banner} />
              ))}
            </div>
          </div>
        </section>
        
        <Newsletter />
      </main>
      
      <Footer />
    </div>
  );
}
