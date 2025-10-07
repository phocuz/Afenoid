import { NavLink, Outlet } from "react-router-dom";
import MainSection from "../components/services/MainSection";


export default function Services() {
  const tabs = [
    { to: "", label: "Overview" },
    { to: "digital-transformation", label: "Digital Transformation Consulting" },
    { to: "digital-trust", label: "Digital Trust Services" },
    { to: "digital-skills", label: "Digital Skills Development" },
  ];

  return (
    <div >
      <MainSection />

      <div className="flex gap-4 justify-center my-8 flex-wrap text-lg">
        {tabs.map((tab) => (
          <NavLink
            key={tab.to}
            to={tab.to}
            end
            className={({ isActive }) =>
              `px-6 py-3 ${
                isActive ? "bg-green-900 text-white" : "bg-gray-100 text-green-900"
              }`
            }
          >
            {tab.label}
          </NavLink>
        ))}
      </div>
      <Outlet />
    </div>
  );
}
