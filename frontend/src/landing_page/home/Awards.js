import React from 'react'
import "./Awards.css";


const Awards = () => {
  return (
    <div className="broker-section">
      <div className='container'>
        <div className="row">
          <div className="col1">
            <img src="media/images/largestBroker.svg" alt="" />
          </div>
          <div className="col2">
            <h1>Largest stock broker in India</h1>
            <p>2+ million Zerodha clients contribute to over 15% of all retail order volumes in India daily by trading and investing in:</p>
            <div className="inner_row">
              <div className="inner_col1">
                <ul>
                  <li>
                    <p>Futures and Options</p>
                  </li>
                  <li>
                    <p>Commodity derivatives</p>
                  </li>
                  <li>
                    <p>Currency derivatives</p>
                  </li>
                </ul>
              </div>
              <div className="inner_col2">
                <ul>
                  <li>
                    <p>Stocks & IPOs</p>
                  </li>
                  <li>
                    <p>Direct mutual funds</p>
                  </li>
                  <li>
                    <p>Bonds and Govt. Securities</p>
                  </li>
                </ul>

              </div>
            </div>

          </div>
        </div>
        
      </div>
    </div>
  )
}

export default Awards