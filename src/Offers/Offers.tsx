// import React from 'react'
import './Offers.scss'

function Offers() {
  return (
    <>
      <div className="offeres-all-container d-flex gap-4 align-items-center justify-content-center">
        <div className="Offers">
          <div className="text-box">
            <h1>Current Offers</h1>
            <h4>Explore limited-time offers on Tesla vehicles.</h4>
            <button className='182901-btn'>Learn More</button>
          </div>
          <div className="offer-box">
            <img src="https://digitalassets.tesla.com/tesla-contents/image/upload/f_auto,q_auto/Homepage-Grid-Current-Offers-All-Devices.png" alt="react-media" />
          </div>
        </div>
          <div className="Offers-2">
          <div className="text-box-2">
            <h1>Inventory</h1>
            <h4>Find nearby vehicles available for immediate delivery.</h4>
          </div>
          <div className="offer-box-2">
            <img src="https://digitalassets.tesla.com/tesla-contents/image/upload/f_auto,q_auto/Homepage-Grid-Inventory-All-Devices.jpg" alt="react-media" />
          </div>
        </div>
      </div>
    </>
  )
}

export default Offers
