import Marquee from "react-fast-marquee";
//import skyline from "./assets/skyline.jpg"; 
import logo from "../../assets/logo.png";
import cavista from "../../assets/cavista.png";
import undp from "../../assets/united.jpeg";
import mofi from "../../assets/ministry.png";
export default function LogoSlider() {
  return (
    <div className="bg-gray-100 py-8 m-12">
      <Marquee gradient={false} speed={200}>
        <img src={logo} alt="Logo 1" className="h-18 mx-8" />
        <img src={cavista} alt="Logo 2" className="h-18 mx-8" />
        <img src={undp} alt="Logo 3" className="h-18 mx-8" />
        <img src={mofi} alt="Logo 4" className="h-18 mx-8" />       
      </Marquee>
    </div>
  );
}
