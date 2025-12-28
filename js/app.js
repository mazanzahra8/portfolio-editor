// core version + navigation, pagination modules:
import Swiper from 'swiper';
import { Navigation, Pagination , Grid ,EffectCoverflow,Autoplay} from 'swiper/modules';

// import Swiper and modules styles
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/effect-coverflow';
import 'swiper/css/pagination';
import 'swiper/css/autoplay';
import 'swiper/css/grid';

// NEW
// Typed.JS
import Typed from 'typed.js';

const typed = new Typed('#element', {
  strings: ["ما تصویر می‌سازیم تا روایت‌هایت ماندگار شوند", "از یک ایده ساده تا یک برند فراموش‌نشدنی"],
  typeSpeed: 50,
  backSpeed: 30,
  backDelay: 2000,
  startDelay: 500,
  loop: true,
  smartBackspace: true, 
  fadeOut: true,       
  fadeOutDelay: 300,
});


// PureCounter
import PureCounter from "@srexi/purecounterjs";

// Plyr
import Plyr from 'plyr';
import 'plyr/src/sass/plyr.scss'


// Hero counter
const pure = new PureCounter({
  formater: 'fa-IR'
});

// Introduce section video
const myVideoPlayer1 = new Plyr('#myVideoPlayer1', {
  ratio: '16:9',
});

// AOS

import AOS from 'aos';
import 'aos/dist/aos.css'; 
  AOS.init();



let brandSwiper = new Swiper("#brandSwiper", {
  modules: [Autoplay],
  // NEW
  slidesPerView: 3,
  centeredSlides: true, 
  centeredSlidesBounds: true, 
  // NEW
  spaceBetween: 10,
  loop: true, 
  autoplay: {
    delay: 3,
    disableOnInteraction: false,
    pauseOnMouseEnter: true,
  },
    speed: 1500,
    breakpoints: {
    480: {
      slidesPerView: 2.5,
    },
    768: {
      slidesPerView: 3,
    },
    1024: {
      slidesPerView: 4,
    },
    1280: {
      slidesPerView: 8,
    },
  },
}); 



let portfolioCatSwiper = new Swiper("#portfolioCatSwiper", {
    modules: [Grid],
    grid: {
      rows: 2,
      fill: 'row',
    },
    // NEW
   slidesPerView: 1.6,
   loop: true,
  // NEW
    spaceBetween: 0,
    breakpoints: {
      480: {
        slidesPerView: 2,
      },
      768: {
        slidesPerView: 2.5,
      },
      1024: {
        slidesPerView: 3.2,
      },
      1280: {
        slidesPerView: 4,
        enabled: false,
        centeredSlides: false, 
        centeredSlidesBounds: false,
        loop: false,
      },
    },
  });

  let portfolioSwiper = new Swiper("#portfolioSwiper", {
  loop: true,
  centeredSlides: true, 
  centeredSlidesBounds: true, 
  slidesPerView: 2, 
  spaceBetween: 15, 
  breakpoints: {
    480: {
      slidesPerView: 2.8, 
      spaceBetween: 10, 
    },
    768: {
      slidesPerView: 3.5,
      spaceBetween: 15,
    },
    1024: {
      slidesPerView: 3.5,
      spaceBetween: 20,
    },
    1280: {
      slidesPerView: 5,
      spaceBetween: 30,
    },
  },
});
 
  let shopSwiper = new Swiper("#shopSwiper", {
    slidesPerView: 1.5,
    loop: true,	
    spaceBetween: 20,
    breakpoints: {
      480: {
        slidesPerView: 3,
      },
      768: {
        slidesPerView: 3.8,
      },
      1024: {
        slidesPerView: 4.5,
      },
      1280: {
        slidesPerView: 5,
        centeredSlidesBounds: false,
        centeredSlides: false,
      },
    },
  });

  let blogSwiper = new Swiper("#blogSwiper", {
    modules: [Navigation],
    slidesPerView: 1.5,
    loop: true,
    spaceBetween: 10,
    breakpoints: {
      480: {
        slidesPerView: 2,
      },
      768: {
        slidesPerView: 2.5,
      },
      1024: {
        slidesPerView: 3.5,
      },
      1280: {
        slidesPerView: 4,
      },
    },
    navigation: {
      nextEl: "#blogSwiperNext",
      prevEl: "#blogSwiperPrev",
    },
  });


  // NEW
  // ABOUT SECTION

  window.addEventListener('scroll', () => {
    const target = document.querySelector('#target');
    const lamp = document.querySelector('#lamp');
    const picture = document.querySelector('#picture');
  
    const offsetTop = target.getBoundingClientRect().top + window.scrollY;
    const scrollPosition = window.scrollY + window.innerHeight;
  
    let startScroll = 200;  
    let endScroll = 950;    
  
    if (window.innerWidth >= 1024) {  
      startScroll = 200; 
      endScroll = 700;   
    }

    if (window.innerWidth >= 1480) {  
      startScroll = 600; 
      endScroll = 1110;   
    }

    if (window.innerWidth >= 2000) {  
      startScroll = 800; 
      endScroll = 1340;   
    }
  
    if (scrollPosition > offsetTop + startScroll && scrollPosition < offsetTop + endScroll) {
      lamp.classList.add('onLamp');
      lamp.classList.remove('offLamp');
      picture.classList.add('onOpacity');
      picture.classList.remove('offOpacity');
    } 
    else if (scrollPosition >= offsetTop + endScroll) {
      lamp.classList.remove('onLamp');
      lamp.classList.add('offLamp');
      picture.classList.remove('onOpacity');
      picture.classList.add('offOpacity');
    } 
    else {
      lamp.classList.remove('onLamp');
      lamp.classList.add('offLamp');
      picture.classList.remove('onOpacity');
      picture.classList.add('offOpacity');
    }
  });
  

  
 
  