
import  { useRef, useState } from 'react';
// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';
import { EffectFade, Autoplay } from 'swiper/modules';
import Content from '@/components/Content';

//img
import headerImg from '../assets/Home.png'
import headerImg1 from '../assets/Home-1.png'
import headerImg2 from '../assets/Home-2.png'
import pattern from '../assets/pattern-1.png'
const Header = () => {

    const [open, setOpen] = useState(false);
    const handleOpen = () => {
        setOpen(!open);
    }
  return (
    <div className="w-screen h-screen relative">
    <Swiper
        effect={'fade'}
        navigation={false}
        pagination={{
          clickable: true,
        }}
        autoplay={{
          delay: 2500,
          disableOnInteraction: false,
        }}
        modules={[EffectFade, Autoplay]}
        className="w-full h-full"
      >
        <SwiperSlide>
            <div className="relative w-full h-full">
                <button className='absolute bottom-30 right-50 z-10 w-10 h-10 cursor-pointer bg-white' onClick={handleOpen}>
                    open1
                </button>
                <img className='absolute top-0 right-0 w-auto h-full'  src={pattern} />
                <img className="w-full h-full" src={headerImg} />
            </div>
        </SwiperSlide>
        <SwiperSlide>
            <div className="relative w-full h-full">
                <button className='absolute bottom-30 right-50 z-10 w-10 h-10 cursor-pointer bg-white' onClick={handleOpen}>
                    open2
                </button>
                
                <img className='absolute top-0 right-0 w-auto h-full'  src={pattern} />
                <img className="w-full h-full" src={headerImg1} />
            </div>
        </SwiperSlide>
        <SwiperSlide>
            <div className="relative w-full h-full">
                <button className='absolute bottom-30 right-50 z-10 w-10 h-10 cursor-pointer bg-white' onClick={handleOpen}>
                    open3
                </button>
                <img className='absolute top-0 right-0 w-auto h-full'  src={pattern} />
                <img className="w-full h-full" src={headerImg2} />
            </div>
        </SwiperSlide>
      </Swiper>

    {open && <Content scrollTo={'content1'}/>}
    </div>
      
  );
};

export default Header