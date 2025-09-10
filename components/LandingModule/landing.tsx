import "./LandingModule.css";
import landingBackground from "./Images/landingBackground.webp";
import comingsoon from "./Images/sat24.svg";
import rainbow from "./Images/Rainbow.webp";
import planet from "./Images/planet.webp";
import fateh from "./Images/fateh.webp";
import thapar from "./Images/thapar.webp";
import road from "./Images/road.webp";
import frame from "./Images/frame.webp";
import tabla from "./Images/tabla.webp";
import rover from "./Images/rover.webp";
import headset from "./Images/headset.webp";
import stars from "./Images/stars.webp";

const LandingModule = () => {
  return (
    <div
      className="Landingmain max-w-screen overflow-x-hidden"
      style={{
        backgroundImage: `url(${landingBackground.src})`,
        backgroundAttachment: "scroll", // ensure the background scrolls with the component
        backgroundRepeat: "no-repeat",
        backgroundPosition: "center",
        backgroundSize: "cover",
      }}
    >
      <img
        src={comingsoon.src}
        className="Landinglogo   h-[150rem] max-sm:h-[100rem] object-cover "
        alt="Coming Soon Logo"
      />
      <img src={rainbow.src} className="Landingrainbow" alt="Rainbow" />
      <div className="LandingPlanetDiv">
        <img src={planet.src} className="Landingplanet" alt="Planet" />
      </div>
      <img src={fateh.src} className="Landingfateh" alt="Fateh" />
      <img src={thapar.src} className="Landingthapar" alt="Thapar" />
      <img src={road.src} className="Landingroad" alt="Road" />
      <img src={tabla.src} className="Landingrover" alt="Rover" />
      <img src={rover.src} className="LandingroverLeft" alt="Rover Left" />
      <img src={frame.src} className="Landingframe" alt="Frame" />
      <img src={headset.src} className="Landingheadset" alt="Headset" />
      <img src={stars.src} className="Landingstars" alt="Stars" />
    </div> 
  );
};

export default LandingModule;
