import schedule from "../../assets/schedule.jpg";
import Button from "../Button";
import {  useNavigate } from "react-router-dom";
export default function Contact() {

  const navigate = useNavigate();

  return (
    <section
      className="relative bg-cover bg-center text-white h-[400px] py-32 px-6 mx-10 my-5"
      style={{ backgroundImage: `url(${schedule})` }}
    >
      
     <div className="absolute inset-0 bg-green-900/50"></div>

      {/* Content */}
      <div className="relative max-w-3xl mx-auto">
        <h2 className="text-4xl font-bold mb-6">Ready to have a conversation <br /> with us?</h2>
        <p className="text-lg sm:text-[25px] mb-8 tracking-normal">
         Shedule a with a consultant right away
        </p>
        <Button variant="primary" onClick={() => navigate("/contact")}>
          Schedule a Meeting
        </Button>
      </div>
    </section>
  );
}
