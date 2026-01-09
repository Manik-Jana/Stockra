import React from 'react'
import "./RightSection.css";


const RightSection = ({imageURL, productName, productDec, learnMore}) => {
  return (
    <div className="RightSectionContainer">
      <div className="container">
        <div className="row1">
          <div className="col1">
            <h1>{productName}</h1>
            <p>{productDec}</p>
            <a href={learnMore}>{learnMore}</a>
          </div>
          <div className="col2">
            <img src={imageURL} alt="" />
          </div>
        </div>
      </div>
    </div>
  )
}

export default RightSection