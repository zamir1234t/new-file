import { useState, useEffect } from 'react';
import './full.scss';

function Full() {
  const [count, setCount] = useState(() => {
    const saved = localStorage.getItem('count');
    return saved ? Number(saved) : 10427441945;
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setCount(prev => {
        const next = prev + 1;
        localStorage.setItem('count', String(next));
        return next;
      });
    }, 10);
    return () => clearInterval(timer);
  }, []);

  const formatted = count.toLocaleString('en-US');

  return (
    <div className="offeres-all-container-3 d-flex flex-column gap-4 py-5">
      <div className="Offers-3">
        {/* Верхняя текстовая часть (заголовок + подзаголовок) */}
        <div className="text-box-top">
          <h1>Full Self-Driving (Supervised)</h1>
          <h6>Makes every drive easier. Subscribe for $99/mo.2</h6>
        </div>

        {/* Видео */}
        <div className="offer-box-3">
          <video src="https://digitalassets.tesla.com/tesla-contents/video/upload/f_auto,q_auto/Homepage-FSD-Card-Desktop.mp4" />
        </div>

        {/* Нижняя текстовая часть (числа, подписи, кнопки) */}
        <div className="text-box-bottom">
          <div className="containers-rows">
            <span>7x</span>
            <div className="counter-number">{formatted}</div>
          </div>
          <div className="flexs">
            <div className="lines">
              <h5>Fewer Collisions</h5>
            </div>
            <h5>Miles Driven</h5>
          </div>
          <div className="d-flex gap-3 mt-2">
            <button className="btn-black">Left button</button>
            <button className="btn-white">Right button</button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Full;