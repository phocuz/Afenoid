import picture from "../../assets/team.jpg";

export default function OurTeam() {
  return (
    <div className="w-full bg-white py-16 px-6">
      <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

         {/* Left Image */}
        <div>
          <img
            src={picture}
            alt="Mission"
            className="w-full h-[350px] object-cover"
          />
        </div>
        
        {/* Right Text Block */}
        <div>
          <h4 className="text-green-800 font-semibold uppercase mb-4">
            Our Team
          </h4>
          <p className="text-2xl md:text-3xl font-light leading-relaxed text-gray-900">
            At Afenoid, our diverse and skilled team is dedicated to excellence in IT governance, risk management, and compliance. We have certified security assessors, cybersecurity managers, ISO consultants, project managers, and specialists in risk management and NIST frameworks. In Afenoid, our English and French-speaking consultants ensure we meet the unique needs of our clients, helping them achieve their security and compliance goals.
          </p>
        </div>

       
      </div>
    </div>
  );
}
