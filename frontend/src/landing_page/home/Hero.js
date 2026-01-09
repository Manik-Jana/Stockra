import React from 'react'
import "./Hero.css";
import { Link } from 'react-router-dom';


const Hero = () => {
    return (
        <div className='container'>
            <div className="row">
                <img src="media/images/homeHero.png" alt="Hero Section" />
                <h4>Invest in everything</h4>
                <p>Online platform to invest in stocks, derivatives, mutual funds, ETFs, bonds, and more.</p>

                <Link className='nav-link active' aria-current="page" to="/signup"><button>Signup</button></Link>

            </div>

        </div>
    )
}

export default Hero