import React from 'react'
import "./Hero.css"

const Hero = () => {
  return (
    <div className="SupportHeroContainer">
      <div className="container">
        <div className="row1">
          <h3>Support Portal</h3>
          <h4><a href=" ">Track Tickets</a></h4>
        </div>
        <div className="row2">
          <div className="col1">
            <h2>Serach for an answer or browse help topics to create a tickit</h2>
            <input type="text" name="" id="" placeholder='Eg: how do i active F&O, why is my order getting rejected.' />
            <a href=" ">Track account opening</a>
            <a href=" ">Track segment activation</a>
          </div>
          <div className="col2">
            <h3>Featured</h3>
            <a href=" ">1. Current Takeovers and Delisting - January 2024</a>
            <a href=" ">2. Latest Intraday leverages - MIS & CO</a>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Hero