import React from 'react'
import "./Pricing.css";

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'

import {faArrowRight} from '@fortawesome/free-solid-svg-icons'
const Pricing = () => {
  return (
    <div className="PricingContainer">
      <div className="container">
        <div className="row">
          <div className="col1">
            <h2>Unbeatable pricing</h2>
            <p>We pioneered the concept of discount broking and price transparency in India. Flat fees and no hidden charges.</p>
            <a href=" " target="_blank" rel="noopener noreferrer">See Pricing<FontAwesomeIcon icon={faArrowRight} /></a>
            
          </div>
          <div className="col2">
            <img src="media/images/price.png" alt="" />
          </div>
        </div>
      </div>
    </div>
  )
}

export default Pricing