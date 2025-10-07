import trust from "../../assets/trust.jpg";
import Button from "../Button";
import {  useNavigate } from "react-router-dom";
export default function Contact() {

  const navigate = useNavigate();

  return (
    <section
      className="relative bg-cover bg-center text-white h-[500px] py-32 px-6 mx-10 my-5"
      style={{ backgroundImage: `url(${trust})` }}
    >
      
     <div className="absolute inset-0 bg-green-900/50"></div>

      {/* Content */}
      <div className="relative max-w-3xl mx-auto">
        <h2 className="text-4xl font-bold mb-6">Reach out to us?</h2>
        <p className="text-lg sm:text-[25px] mb-8 tracking-normal">
          Need to make an inquiry? Reach out to us <br /> today and let’s discuss how we
          can support <br /> your organization.
        </p>

        <Button variant="primary" onClick={() => navigate("/contact")}>
          Contact Us
        </Button>
      </div>
    </section>
  );
}
