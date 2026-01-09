import React from 'react'
import "./OpenAccount.css";
import { Link } from 'react-router-dom';



const OpenAccount = () => {
  return (
    <div className="OpenAccountContainer">
      <div className='container'>
        <div className="row">
          <h4>Open a Stockra account</h4>
          <p>Modern platforms and apps, ₹0 investments, and flat ₹20 intraday and F&O trades.</p>
          <Link className='nav-link active' aria-current="page" to="/signup"><button>Signup</button></Link>

        </div>

      </div>
    </div>
  )
}

export default OpenAccount