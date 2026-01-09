import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {faArrowRight} from '@fortawesome/free-solid-svg-icons'
import "./Hero.css"

const Hero = () => {
  return (
    <div className="ProductsHeroContainer">
      <div className="container">
        <div className="row">
          <h2>Stockra Products</h2>
          <p>Sleek, modern, and intuitive trading platforms</p>
          <p>Check out our<a href=" " target="_blank" rel="noopener noreferrer"> investment offerings <FontAwesomeIcon icon={faArrowRight} /></a>
           </p>
        </div>
        
      </div>
    </div>
  )
}

export default Hero