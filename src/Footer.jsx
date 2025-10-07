import { FaInstagram, FaLinkedin, FaFacebook } from "react-icons/fa";
import { MdOutlineMail } from "react-icons/md";
import logo from "../src/assets/logo.png"; // adjust path

export default function Footer() {
  return (
    <footer className="bg-[#134611] text-white py-12 relative">

      <div className="container mx-auto px-6 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 mt-[-2px]">
        {/* Logo + Social */}
        <div className="md:col-span-1 flex flex-col items-center md:items-start">
          <img src={logo} alt="Afenold Logo" className="w-40 md:w-48 mb-6" />

          {/* Social Icons */}
          <div className="flex space-x-4 mb-6">
            <MdOutlineMail className="text-3xl bg-white text-green-900 rounded p-1" />
            <FaInstagram className="text-3xl bg-white text-green-900 rounded p-1" />
            <FaLinkedin className="text-3xl bg-white text-green-900 rounded p-1" />
            <FaFacebook className="text-3xl bg-white text-green-900 rounded-full p-1" />
          </div>

          {/* Motto */}
          <p className="italic text-sm text-center md:text-left">
            Strengthening Organizations, Equipping Professionals.
          </p>
        </div>


          {/* Company */}
        <div>
          <h4 className="font-semibold mb-4">COMPANY</h4>
          <ul className="space-y-2">
            <li>About Us</li>
            <li>Our Services</li>
            <li>Resources</li>
            <li>Careers</li>
          </ul>
        </div>

        {/* Partners */}
        <div>
          <h4 className="font-semibold mb-4">PARTNERS</h4>
          <ul className="space-y-2">
            <li>Clients</li>
            <li>PECB</li>
            <li>ISACA</li>
            <li>PCISSC</li>
            <li>APMG</li>
          </ul>
        </div>

        {/* Legal */}
        <div>
          <h4 className="font-semibold mb-4">LEGAL</h4>
          <ul className="space-y-2">
            <li>Privacy Policy</li>
            <li>Terms of Service</li>
          </ul>
        </div>

        {/* Support */}
        <div>
          <h4 className="font-semibold mb-4">SUPPORT</h4>
          <ul className="space-y-2">
            <li>FAQs</li>
            <li>Contact Us</li>
            <li>Site Map</li>
          </ul>
        </div>

        </div>
    </footer>
  );
}
