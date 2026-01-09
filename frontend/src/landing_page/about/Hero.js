import React from 'react'
import "./Hero.css";


const Hero = () => {
  return (
    <div className="HeroContainer">
      <div className="container">
        <div className="row1">
          <h1>We pioneered the discount broking model in India.
            Now, we are breaking ground with our technology.</h1>
        </div>
        
        <div className="row2">
          <div className="col1">
            <p>We kick-started operations on the 15th of August, 2010 with the goal of breaking all barriers that traders and investors face in India in terms of cost, support, and technology. We named the company Stockra, a combination of Stock and "ra", the Sanskrit word for barrier.

              Today, our disruptive pricing models and in-house technology have made us the biggest stock broker in India.

              Over 1.6+ crore clients place billions of orders every year through our powerful ecosystem of investment platforms, contributing over 15% of all Indian retail trading volumes.</p>
          </div>
          <div className="col2">
            <p>In addition, we run a number of popular open online educational and community initiatives to empower retail traders and investors.

              Rainmatter, our fintech fund and incubator, has invested in several fintech startups with the goal of growing the Indian capital markets.

              And yet, we are always up to something new every day. Catch up on the latest updates on our blog or see what the media is saying about us or learn more about our business and product philosophies.</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Hero