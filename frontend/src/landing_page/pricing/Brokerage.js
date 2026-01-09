import React from 'react'
import "./Brokerage.css"

const Brokerage = () => {
  return (
    <div className="BrokerageContainer">
      <div className="container">
        <div className="row1">
          <div className="col1">
            <h1>Brokerage calculator</h1>
            <ul>
              <li>Call & Trade and RMS auto-squaring: Additional charges of ₹50 + GST per order.</li>
              <li>Digital contract notes will be sent via e-mail.</li>
              <li>Physical copies of contract notes, if required, shall be charged ₹20 per contract note. Courier charges apply.</li>
              <li>For NRI account (non-PIS), 0.5% or ₹100 per executed order for equity (whichever is lower).</li>
              <li>For NRI account (PIS), 0.5% or ₹200 per executed order for equity (whichever is lower).</li>
              <li>If the account is in debit balance, any order placed will be charged ₹40 per executed order instead of ₹20 per executed order.</li>
            </ul>
          </div>
          <div className="col2">
            <h1>List of Charges</h1>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Brokerage