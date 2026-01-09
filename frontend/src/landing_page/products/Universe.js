import React from 'react'
import "./Universe.css"

const Universe = () => {
  return (
    <div className="UniverseContainer">
      <div className="container">
        <div className="row1">
          <h2>The Zerodha Universe</h2>
          <p>Extend your trading and investment experience even further with our partner platforms</p>
        </div>
        <div className="row2">

          <div className="col1">
            <img src="media/images/smallcaseLogo.png" alt="" />
            <p>Thematic investing platform that helps you invest in diversified baskets of stocks on ETFs.</p>
          </div>
          <div className="col2">
            <img src="media\images\streakLogo.png" alt="" />
            <p>Systematic trading platform that allows you to create and backtest strategies without coding.</p>
          </div>
          <div className="col3">
            <img src="media\images\sensibullLogo.svg" alt="" />
            <p>Options trading platform that lets you create strategies, analyze positions, and examine data points like open interest, FII/DII, and more.</p>
          </div>

        </div>
        <div className="row3">

          <div className="col1">
            <img src="media\images\zerodhaFundhouse.png" alt="" />
            <p>Our asset management venture that is creating simple and transparent index funds to help you save for your goals.</p>
          </div>
          <div className="col2">
            <img src="media\images\dittoLogo.png" alt="" />
            <p>Personalized advice on life and health insurance. No spam and no mis-selling.</p>
          </div>
          <div className="col3">
            <img src="media\images\tijori.svg" alt="" />
            <p>Investment research platform that offers detailed insights on stocks, sectors, supply chains, and more.</p>
          </div>

        </div>
      </div>
    </div>
  )
}

export default Universe