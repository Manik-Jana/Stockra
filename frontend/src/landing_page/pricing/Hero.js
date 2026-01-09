import React from 'react'
import "./Hero.css"

const Hero = () => {
  return (
    <div className="PricingHeroContainer">
      <div className="container">
        <div className="row1">
          <h1>Charges</h1>
          <p>List of all charges and taxes</p>
        </div>
        <div className="row2">
          <div className="col1">
            <img src="media\images\pricingMF.svg" alt="" />
            <h1>Free equity delivery</h1>
            <p>All equity delivery investments (NSE, BSE), are absolutely free — ₹ 0 brokerage.</p>
          </div>
          <div className="col2">
            <img src="media\images\intradayTrades.svg" alt="" />
            <h1>Intraday and F&O trades</h1>
            <p>Flat ₹ 20 or 0.03% (whichever is lower) per executed order on intraday trades across equity, currency, and commodity trades. Flat ₹20 on all option trades.</p>
          </div>
          <div className="col3">
            <img src="media\images\pricingMF.svg" alt="" />
            <h1>Free direct MF</h1>
            <p>All direct mutual fund investments are absolutely free — ₹ 0 commissions & DP charges.</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Hero