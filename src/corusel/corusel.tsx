import { useEffect, useRef, useState } from 'react';
import './corusel.css';
import { slides } from '../function/fun';
import { Link } from 'react-router-dom';


function Corusel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const trackRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement >(null);

  const nextSlide = () => {
    if (currentIndex < slides.length - 1) {
      setCurrentIndex(prev => prev + 1);
    } else {
      setCurrentIndex(0);
    }
    containerRef.current?.scrollIntoView({behavior: 'auto', block: 'nearest'})
  };

  const prevSlide = () => {
    if (currentIndex > 0) {
      setCurrentIndex(prev => prev - 1);
    } else {
      setCurrentIndex(slides.length - 1);
    }
    containerRef.current?.scrollIntoView({behavior: 'auto', block: 'nearest'})
  };

  useEffect(() => {
    if (!trackRef.current || !containerRef.current) return;

    const containerWidth = containerRef.current.offsetWidth;
    const trackWidth = trackRef.current.scrollWidth;
    const lastIndex = slides.length - 1;

    // Первый слайд – центрирование по ширине контейнера
    if (currentIndex === lastIndex) {
      trackRef.current.style.transform = `translateX(${containerWidth - trackWidth}px)`;
      return;
    }

    // Для всех остальных слайдов – обычное центрирование
    const slideElement = trackRef.current.querySelector('.carousel-slide') as HTMLElement;
    if (!slideElement) return;

    const slideWidth = slideElement.offsetWidth;
    const marginRight = parseFloat(getComputedStyle(slideElement).marginRight) || 0;
    const stepWidth = slideWidth + marginRight;
    const containerCenter = containerWidth / 2.04;
    const trackPadding = containerWidth * 0.05
    const slideCenterPosition = (currentIndex * stepWidth) + (slideWidth / 2) + trackPadding;
    const translateX = containerCenter - slideCenterPosition;

    trackRef.current.style.transform = `translateX(${translateX}px)`;
  }, [currentIndex]);

  return (
    <div className="carousel-wrapper">
      <div className="carousel-container" ref={containerRef}>
        <div className="carousel-track" ref={trackRef}>
          <div className="carousel-slide active">
            <img src={slides[0].imageUrl} alt={slides[0].content} />
              <h5>{slides[0].h5first}</h5>

            <div className="slide-content">
              <h1>{slides[0].h1first}</h1>
              <Link to="/">{slides[0].linkto}</Link>
              <div className="buttons-flex d-flex gap-2">
                <button>{slides[0].button1}</button>
                <button>{slides[0].button2}</button>
              </div>
            </div>
          </div>

          
          <div className="carousel-slide">
            <img src={slides[1].imageUrl} alt={slides[1].content} />
            <div className="slide-content">
              <h5>{slides[1].h5first}</h5>
              <h1>{slides[1].h1first}</h1>
              <Link to="/">{slides[1].linkto}</Link>
              <div className="buttons-flex d-flex gap-2">
                <button>{slides[1].button1}</button>
                <button>{slides[1].button2}</button>
              </div>
            </div>
          </div>

        
          <div className="carousel-slide">
            <img src={slides[2].imageUrl} alt={slides[2].content} />
            <div className="slide-content">
              <h5>{slides[2].h5first}</h5>
              <h1>{slides[2].h1first}</h1>
              <Link to="/">{slides[2].linkto}</Link>
              <div className="buttons-flex d-flex gap-2">
                <button>{slides[2].button1}</button>
                <button>{slides[2].button2}</button>
              </div>
            </div>
          </div>

          
          <div className="carousel-slide">
            <img src={slides[3].imageUrl} alt={slides[3].content} />
            <div className="slide-content">
              <h5>{slides[3].h5first}</h5>
              <h1>{slides[3].h1first}</h1>
              <Link to="/">{slides[3].linkto}</Link>
              <div className="buttons-flex d-flex gap-2">
                <button>{slides[3].button1}</button>
                <button>{slides[3].button2}</button>
              </div>
            </div>
          </div>

          
          <div className="carousel-slide">
            <img src={slides[4].imageUrl} alt={slides[4].content} />
            <div className="slide-content">
              <h5>{slides[4].h5first}</h5>
              <h1>{slides[4].h1first}</h1>
              <Link to="/">{slides[4].linkto}</Link>
              <div className="buttons-flex d-flex gap-2">
                <button>{slides[4].button1}</button>
                <button>{slides[4].button2}</button>
              </div>
            </div>
          </div>
        </div>

        <button className="nav-button prev-btn" style={{ opacity: currentIndex === 0 ? 0 : 1, pointerEvents: currentIndex === 0 ? 'none' : 'auto' }} onClick={prevSlide}>
          &#10094;
        </button>
        <button className="nav-button next-btn" style={{opacity: currentIndex === slides.length - 1 ? 0 : 1, pointerEvents: currentIndex === slides.length - 1 ? 'none' : 'auto'}} onClick={nextSlide}>
          &#10095;
        </button>
      </div>

      <div className="wraps-buttons">
        {[0, 1, 2, 3, 4].map((index) => (
          <button
            key={index}
            className={`wrap-button ${currentIndex === index ? 'active' : '' } `}
            onClick={() => {
              setCurrentIndex(index);
              containerRef.current?.scrollIntoView({behavior: 'auto', block: 'nearest'});
            }}
            aria-label={`Go to slide ${index}`}
          />
        ))}
      </div>
    </div>
  );
}

export default Corusel;