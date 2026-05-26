import { useEffect, useRef, useState, useCallback, } from 'react';
import './App.css';
import { 
  CircleQuestionMark, 
  Globe,
  CircleUser,
// Play,
// CirclePause,
} from 'lucide-react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import Corusel from './corusel/corusel';
import Offers from './Offers/Offers';
import Full from './full-driving/full';


function App() {

  const slidesRef = useRef<HTMLDivElement | null>(null);
  const slideCount = 2;
  const [idx, setIdx] = useState(0);
  // const [isPlaying, setIsPlaying] = useState(false);
  const [autoPlay, setAutoPlay] = useState(true);
  const location = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [location.pathname])

  const nextSlide = useCallback(() => {
    setIdx((prev) => (prev + 1) % slideCount);
  }, [slideCount]);

  const prevSlide = useCallback(() => {
    setIdx((prev) => (prev - 1 + slideCount) % slideCount);
  }, [slideCount]);

  useEffect(() => {
    let intervalId: ReturnType<typeof setInterval>;

    if (autoPlay) {
      intervalId = setInterval(() => {
        nextSlide();
      }, 15000);
    }

    return () => {
      if (intervalId) clearInterval(intervalId);
    };
  }, [autoPlay, nextSlide]);

  useEffect(() => {
    const slidesEl = slidesRef.current;
    if (!slidesEl) return;
    slidesEl.style.transform = `translateX(${-idx * 100}%)`;

    // Пауза всех видео
    const slides = slidesEl.querySelectorAll('.slide');
    slides.forEach(s => {
      const v = s.querySelector('video') as HTMLVideoElement | null;
      if (v) v.pause();
    });

    // Запуск видео текущего слайда
    const curSlide = slides[idx];
    if (!curSlide) return;
    // const curV = curSlide.querySelector('video') as HTMLVideoElement | null;
    // if (curV) {
    //   curV.play()
    //     .then(() => setIsPlaying(true))
    //     .catch(() => setIsPlaying(false));
    // }
  }, [idx]);

  const stopCurrentVideo = useCallback(() => {
    const slidesEl = slidesRef.current;
    if (!slidesEl) return;
    const slideElements = slidesEl.querySelectorAll('.slide');
    const curSlide = slideElements[idx];
    if (!curSlide) return;
    const v = curSlide.querySelector('video') as HTMLVideoElement | null;
    if (!v) return;
    // if (!v.paused) {
    //   v.pause();
    //   setIsPlaying(false);
    // } else {
    //   v.play().then(() => setIsPlaying(true)).catch(() => { });
    // }
  }, [idx]);
  useEffect(() => {
    console.log(stopCurrentVideo);
  }, [stopCurrentVideo]);

  // const replayIcon = isPlaying ? <Play /> : <CirclePause />;



  return (
    <div className="conteiner">
      <div className="logo">
        <span className="brand">Tesla</span>
        <nav className="serh">
          <ul>
            <li><Link to="/model3">Vehicles</Link></li>
            <li><a href="#">Energy</a></li>
            <li><a href="#">Charging</a></li>
            <li><a href="#">Discover</a></li>
            <li><a href="#">Shop</a></li>
          </ul>
        </nav>
        <span><CircleQuestionMark /></span>
        <span><Globe /></span>
        <span><CircleUser /></span>
      </div>
      <div
        className="carousel"
        onMouseEnter={() => setAutoPlay(false)}
        onMouseLeave={() => setAutoPlay(true)}
      >
        <button className="prev" onClick={prevSlide}>‹</button>

        <div className="slides-container">
          <div className="slides-inner" ref={slidesRef}>
            {/* <div className="slide">
              <video
                src="https://digitalassets.tesla.com/tesla-contents/video/upload/f_auto,q_auto:best/Homepage-Promo-Carousel-FSD-Supervised-Desktop.mp4"
                muted
                playsInline
                loop
                autoPlay
              />
              <h1>Full Self-Driving </h1>
              <h6> <Link to="/">Available for $99/mo1</Link></h6>
              <div className="buttons-flex d-flex gap-2">
                <button>Demo FSD (Supervised)</button>
                <button>Learn More</button>
              </div>
            </div> */}
            <div className="slide">
              <img
                src="https://digitalassets.tesla.com/tesla-contents/image/upload/f_auto,q_auto/Homepage-Promo-Model-3-Desktop-US-CA-MX.jpg"
                alt="Model 3"
              />
              <h1>Model X</h1>
              <h6> <Link to="/"> 0.99% APR Available</Link> </h6>
              <div className="buttons-flex d-flex gap-2">
                <button>Order now</button>
                <button>View Inventory</button>
              </div>
            </div>
            <div className="slide">
              <img
                src="https://digitalassets.tesla.com/tesla-contents/image/upload/f_auto,q_auto/Homepage-Promo-Meet-Model-Y-Desktop.jpg"
                alt="Model Y"
              />
              <h1>Model Y</h1>
              <h6> <Link to="/">  0% APR Available</Link> </h6>
              <div className="buttons-flex d-flex gap-2">
                <button>Order now</button>
                <button>View Inventory</button>
              </div>
            </div>
          </div>
        </div>

        {/* <button
          className='stop'
          style={{
            opacity: idx === 0 ? 1 : 0,
            pointerEvents: idx === 0 ? 'auto' : 'none'
          }}
          onClick={stopCurrentVideo}
        >
          {replayIcon}
        </button> */}

        <button className="next" onClick={nextSlide}>›</button>

        <div className="dots">
          {[0, 1].map(i => (
            <button
              key={i}
              className={`dot ${i === idx ? 'active' : ''}`}
              onClick={() => setIdx(i)}
            />
          ))}
        </div>
      </div>
      <Full />
      <Corusel />
      <Offers />
      <Outlet />
    </div>
  );
}

export default App;