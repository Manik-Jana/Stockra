import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {faBars} from '@fortawesome/free-solid-svg-icons'
import "./Navbar.css";
import { Link } from 'react-router-dom';


const Navbar = () => {
  return (
    <div className="NavbarComponent">
      <div className="container">
        <div className="row">
          <div className="Logo">
            <img src="media/images/money.jpg" alt="" />
            <Link className='nav-link active' aria-current="page" to="/"><h5>STOCKRA   </h5></Link>
          </div>
          <Link className='nav-link active' aria-current="page" to="/signup">Signup</Link>
          <Link className='nav-link active' aria-current="page" to="/about">About</Link>
          <Link className='nav-link active' aria-current="page" to="/products">Products</Link>
          <Link className='nav-link active' aria-current="page" to="/pricing">Pricing</Link>
          <Link className='nav-link active' aria-current="page" to="/support">Support</Link>
          <div className="bar">
            <FontAwesomeIcon icon={faBars} />
          </div>
        </div>
      </div>
    </div>
  )
}

export default Navbar