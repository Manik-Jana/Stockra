import React from 'react'
import "./Stats.css";

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {faArrowRight} from '@fortawesome/free-solid-svg-icons'

const Stats = () => {
  return (
    <div className="statsContainer">
      <div className="container">
        <div className="row">
          <div className="col1">
            <h1>Trust with confidence</h1>
            <h4>Customer-first always</h4>
            <p>That's why 1.6+ crore customers trust Stockra with ~ ₹6 lakh crores of equity investments, making us India’s largest broker contributing to 15% of daily retail exchange volumes in India.</p>
            <h4>No spam or gimmicks</h4>
            <p>No gimmicks, spam, "gamification", or annoying push notifications. High quality apps that you use at your pace, the way you like. Our philosophies.</p>
            <h4>The Stockra universe</h4>
            <p>Not just an app, but a whole ecosystem. Our investments in 30+ fintech startups offer you tailored services specific to your needs.</p>
            <h4>Do better with money</h4>
            <p>With initiatives like Nudge and Kill Switch, we don't just facilitate transactions, but actively help you do better with your money.</p>
          </div>
          <div className="col2">
            <img src="media/images/ecosystem.png" alt="" />
            <div>
              <a href=" " target="_blank" rel="noopener noreferrer">Explores our Products<FontAwesomeIcon icon={faArrowRight} /></a>
              <a href=" " target="_blank" rel="noopener noreferrer">Try kite Demo<FontAwesomeIcon icon={faArrowRight} /></a>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Stats