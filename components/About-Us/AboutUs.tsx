import React from 'react';
import './AboutUs.css';

const AboutUsSection: React.FC = () => {
  return (
    <>
    <section className="AboutUsMain ">
              {/* <div className="orangeToArchitectureGradient"></div> */}

      {/* <img 
        src="/images/aboutUs/image.png"
        alt="Background"
        className="AboutUsBackground"
      /> */}
      
      {/* Clouds Overlay */}
      {/* <img 
        src="/images/aboutUs/Group.svg"
        alt="Clouds Overlay"
        className="AboutUsClouds"
      /> */}
      
      {/* Content */}
      <div className="AboutUsContent">
        <div className="AboutUsGrid">
          
          {/* Left Content */}
          <div className="AboutUsLeftContent">
            {/* Header */}
            <div className="AboutUsHeaderContainer">
              <img 
                src="/images/aboutUs/aboutUs.png"
                alt="About Us Header"
                className="AboutUsHeader"
              />
            </div>
            
            {/* Text Content */}
            <div className="AboutUsText">
              <p>
              About sat kuch kuch idhr likhna hai About sat kuch kuch idhr likhna hai About sat kuch kuch idhr likhna hai bout sat kuch kuch idhr likhna idhr likhna hai bout sat kuch kuch idhr likhna
              </p>
              <p>
              About idhr likhna hai bout sat kuch kuch idhr likhna hai  About sat kuch kuch idhr likhna hai About sat kuch kuch idhr likhna hai About sat kuch kuch idhr likhna ha About sat kuch kuch idhr likhna hai.
              </p>
            </div>
            
            {/* Button */}
            <div className="AboutUsButtonContainer">
              <button className="AboutUsButton">
                <img 
                  src="/images/aboutUs/downloadApp.png"
                  alt="Download App"
                  className="AboutUsButtonImage"
                />
              </button>
            </div>
          </div>
          
          {/* Right Image */}
          <div className="AboutUsRightContent">
            <div className="AboutUsSingerContainer">
              <img 
                src="/images/aboutUs/singer.png"
                alt="Person with microphone"
                className="AboutUsSinger"
              />
              {/* Overlay Image
              <div className="AboutUsOverlay top-0">
                <img 
                  src="/images/Overlay/.png"
                  alt="Overlay element"
                  className="AboutUsOverlayImage"
                />
              </div> */}
            </div>
          </div>
          
        </div>
      </div>
        <div className="AboutUsGradientBridge"></div>
    </section >

    </>
    
  );
};

export default AboutUsSection;