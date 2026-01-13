// src/pages/Home/Index.tsx
import React, { useState } from 'react';
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperClass } from 'swiper';
import { FreeMode, Navigation, Thumbs } from 'swiper/modules';

import Slide1 from "@images/1.jpg";
import Slide2 from "@images/2.jpg";
import Slide3 from "@images/3.jpg";
import Slide4 from "@images/4.jpg";
import Slide5 from "@images/5.jpg";


// Import Swiper styles
import 'swiper/css';
import 'swiper/css/free-mode';
import 'swiper/css/navigation';
import 'swiper/css/thumbs';
import { HeartFilled, HeartOutlined } from '@ant-design/icons';
import { Button } from 'react-bootstrap';


const ItemSlider: React.FC = () => {
    const [isFav, setIsFav] = useState(false);
    // const [thumbsSwiper, setThumbsSwiper] = useState(null);
    const [thumbsSwiper, setThumbsSwiper] = useState<SwiperClass | null>(null);
  return (
    <>
    <div className="item-slider">              
        <Swiper
        spaceBetween={10}
        navigation={true}
        thumbs={{ swiper: thumbsSwiper }}
        modules={[FreeMode, Navigation, Thumbs]}
        className="MainItemSlider"
      >
        <SwiperSlide>
          <img src={Slide1} />
        </SwiperSlide>
        <SwiperSlide>
          <img src={Slide2} />
        </SwiperSlide>
        <SwiperSlide>
          <img src={Slide3} />
        </SwiperSlide>
        <SwiperSlide>
          <img src={Slide4} />
        </SwiperSlide>
        <SwiperSlide>
          <img src={Slide5} />
        </SwiperSlide>
        <Button className="favourite-icon" onClick={() => setIsFav(!isFav)}>
            {isFav ? <HeartFilled /> : <HeartOutlined />}
        </Button>
      </Swiper>
      
        
      <Swiper
        onSwiper={setThumbsSwiper}
        spaceBetween={25}
        slidesPerView={4}
        freeMode={true}
        watchSlidesProgress={true}
        modules={[FreeMode, Navigation, Thumbs]}
        className="MainItemThumbs"
      >
        <SwiperSlide>
          <img src={Slide1} />
        </SwiperSlide>
        <SwiperSlide>
          <img src={Slide2} />
        </SwiperSlide>
        <SwiperSlide>
          <img src={Slide3} />
        </SwiperSlide>
        <SwiperSlide>
          <img src={Slide4} />
        </SwiperSlide>
        <SwiperSlide>
          <img src={Slide5} />
        </SwiperSlide>
      </Swiper>
    </div>
    </>
  );
};

export default ItemSlider;
