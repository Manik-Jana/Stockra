import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {faArrowRight} from '@fortawesome/free-solid-svg-icons'
import "./Education.css";


const Education = () => {
  return (
    <div className="EbucationContainer">
      <div className="Container">
        <div className="row">
          <div className="col1">
            <img src="media\images\education.svg" alt="" />
          </div>
          <div className="col2">
            <h2>Free and open market education</h2>
            <p>Varsity, the largest online stock market education book in the world covering everything from the basics to advanced trading.</p>
            <a href=" " target="_blank" rel="noopener noreferrer">Try kite Demo<FontAwesomeIcon icon={faArrowRight} /></a>
            
            <p>TradingQ&A, the most active trading and investment community in India for all your market related queries.</p>
            <a href=" " target="_blank" rel="noopener noreferrer">TradingQ&A<FontAwesomeIcon icon={faArrowRight} /></a>

          </div>
        </div>
      </div>
    </div>
  )
}

export default Education