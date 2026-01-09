import React from 'react'
import "./LeftSection.css";
import { Link } from 'react-router-dom';


const LeftSection = ({ imageURL, productName, productDec, teyDemo, learnMore }) => {
  return (
    <div className="ProdectsLeftContainer">
      <div className="container">
        <div className="row1">
          <div className="col1">
            <img src={imageURL} alt="" />
          </div>
          <div className="col2">
            <h1>{productName}</h1>
            <p>{productDec}</p>
            <div className="unRow1">
              <Link className='nav-link active' aria-current="page" to="/signup">{teyDemo}</Link>
              <a href={learnMore}>{learnMore}</a>
            </div>
            <div className="unRow2">
              <a href=" "><img src="media\images\googlePlayBadge.svg" alt="" /></a>
              <a href=" "><img src="media\images\appstoreBadge.svg" alt="" /></a>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default LeftSection