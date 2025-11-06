import React, { useState, useEffect } from 'react';
import Cards from './Cards';
import "../ComponentsCSS/Home.css";
import Aboutsec from './Aboutsec';
import Whychoose from './Whychoose';
import Working from './Working';
import { Link } from 'react-router-dom';

const Typewriter = ({ texts, typeSpeed, backSpeed, pause }) => {
  const [displayedText, setDisplayedText] = useState('');
  const [textIndex, setTextIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    let timeout;
    if (isDeleting) {
      if (charIndex > 0) {
        timeout = setTimeout(() => {
          setDisplayedText(displayedText.slice(0, -1));
          setCharIndex(charIndex - 1);
        }, backSpeed);
      } else {
        setIsDeleting(false);
        setTextIndex((textIndex + 1) % texts.length);
      }
    } else {
      if (charIndex < texts[textIndex].length) {
        timeout = setTimeout(() => {
          setDisplayedText(displayedText + texts[textIndex][charIndex]);
          setCharIndex(charIndex + 1);
        }, typeSpeed);
      } else {
        timeout = setTimeout(() => {
          setIsDeleting(true);
        }, pause);
      }
    }
    return () => clearTimeout(timeout);
  }, [charIndex, texts, textIndex, typeSpeed, backSpeed, pause, displayedText, isDeleting]);

  return <span>{displayedText}</span>;
};

function Home() {
  return (
    <>
      {/* Hero Section */}
      <div className="container-fluid hero-section py-5 d-flex align-items-center justify-content-center">
        <div className="container landing-page">
          <div className="row align-items-center justify-content-center">
            {/* Left Side Content */}
            <div className="col-md-8 col-lg-8 col-sm-12 landing-content py-5">
              <p className='head py-3'> <span>→ </span> IT Solutions</p>
              <h1>Delivering Superior Services </h1>
              <h1>& IT <span><Typewriter texts={["Solutions", "Business", "Technology"]} typeSpeed={70} backSpeed={70} pause={1000} /></span></h1>
              <p className='py-3'>We are a leading technology solutions providing company all over the world, serving for over 20 years</p>
              <div className="icons">
              </div>
              <Link to="/contact" type='button'>Get a Quote</Link>
            </div>
            {/* Right side Image */}
            <div className='col-md-4 col-lg-4 col-sm-12 landing-img d-flex justify-content-center align-items-center'>
              <img src="./Images/our-hero.png" className='img-fluid m-3' alt="" />
            </div>
          </div>
        </div>
      </div>


            {/* Cards Section */}
            <Cards />
            {/* About Us Section */}
            <Aboutsec />
            {/* Why Choose us  */}
            <Whychoose />

            {/* Projects, Jobs, Experience */}

            <div className="jobs py-5">

                <div className="container d-flex align-items-center justify-content-center">
                    <div className="row text-center align-items-center justify-content-center d-flex">

                        <div className="col-md-6 col-lg-3 col-sm-12 col-12 d-flex my-5 justify-content-center">
                            <div className="cards align-items-center">
                                <div className="card-body">
                                    <img src="" alt="" className='img-fluid card-img-top' />
                                    <h1>50+</h1>
                                    <p className='fw-bold fs-5'>Finished Projects</p>
                                </div>
                            </div>
                        </div>
                        <div className="col-md-6 col-lg-3 col-sm-12 d-flex my-5 justify-content-center">
                            <div className="cards align-items-center">
                                <div className="card-body">
                                    <img src="" alt="" className='img-fluid card-img-top' />
                                    <h1>23+</h1>
                                    <p className='fw-bold fs-5'>Created Jobs</p>
                                </div>
                            </div>
                        </div>

                        <div className="col-md-6 col-lg-3 col-sm-12 my-5 d-flex justify-content-center">
                            <div className="cards align-items-center">
                                <div className="card-body">
                                    <img src="" alt="" className='img-fluid card-img-top' />
                                    <h1>200+</h1>
                                    <p className='fw-bold fs-5'>Happy Customers</p>
                                </div>
                            </div>
                        </div>

                        <div className="col-md-6 col-lg-3 my-5 col-sm-12 d-flex justify-content-center">
                            <div className="cards align-items-center">
                                <div className="card-body">
                                    <img src="" alt="" className='img-fluid card-img-top' />
                                    <h1>28+</h1>
                                    <p className='fw-bold fs-5'>Years of Experience</p>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>

            </div>

            <Working />

            <div className='free-consultation py-5'>
                <div className='container-fluid py-5 align-items-center px-5'>
                    <div className="row align-items-center justify-content-center d-flex">

                        <div className="col-md-10 align-items-center">
                            <h1>Get Free Consultation Now! We Are Ready To Help Your Business
                            </h1>
                        </div>
                        <div className="col-md-2">
                            <Link to="/contact" type='button'>Get Free Consulting</Link>
                        </div>
                    </div>
                </div>
            </div>
    </>
  );
}

export default Home;
