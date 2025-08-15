import React from 'react'
import { Link } from 'react-router-dom';
import {HiOutlineArrowNarrowRight} from 'react-icons/hi';
const About = () => {
  return (
      <section className='about' id='about'>
          <div className="container">
              <div className="banner">
                  <div className="top">
                      <h1 className="heading">ABOUT US</h1>
                      <p>The only thing we're serious about is Food</p>
                  </div>
                  <p className='mid'>
                      AasaryRestro is a place where you can find the best food in town. We are dedicated to providing our customers with the highest quality food and service.
                      Our menu features a wide variety of dishes, from traditional favorites to modern creations, all made with fresh ingredients and a passion for flavor.
                  </p>
                  <Link to={'/'}>Explore Menu
                      <span>
                          <HiOutlineArrowNarrowRight />
                      </span>
                  </Link>
              </div>
              <div className="banner">
                  <img src='about.png' alt='about' />
              </div>
          </div>
    </section>
  )
}

export default About