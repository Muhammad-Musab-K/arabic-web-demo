'use client';
import { useTranslation } from 'react-i18next';
import tv from '../assets/bannerImage2.jpg'
import banner from "../assets/bannerImages.jpg"
import img2 from '../assets/imag.png'
import img3 from '../assets/imge.jpg'
import Image from 'next/image';

const HeroBanner = () => {
  const { t } = useTranslation();

  return (
    <section className="py-8 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Left Banner - TV */}
          <Image 
            className='rounded-2xl w-full h-64 md:h-80 lg:h-full object-cover hover:shadow-xl transition-all duration-300 hover:scale-105' 
            src={tv} 
            alt="Smart TV"
            width={600}
            height={400}
          />
          
          {/* Right Section */}
          <div className="space-y-4">
            {/* Main Banner Image */}
            <Image 
              className='rounded-2xl w-full h-48 md:h-56 lg:h-80 object-cover hover:shadow-xl transition-all duration-300 hover:scale-105' 
              src={banner} 
              alt="Banner Image"
              width={600}
              height={400}
            />
            
            {/* Two Small Images in Flex */}
            <div className='flex gap-4 w-full'>
              <Image 
                className='rounded-2xl flex-1 h-32 md:h-40 lg:h-48 object-cover hover:shadow-lg transition-all duration-300 hover:scale-105' 
                src={img2} 
                alt="Small Banner 1"
                width={300}
                height={200}
              />
              <Image 
                className='rounded-2xl flex-1 h-32 md:h-40 lg:h-48 object-cover hover:shadow-lg transition-all duration-300 hover:scale-105' 
                src={img3} 
                alt="Small Banner 2"
                width={300}
                height={200}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroBanner; 