// AppRoutes.jsx
import { Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import Homepages from "./pages/Homepage";
import Contact from "./pages/Contact";
import AboutUs from "./pages/AboutUs";
import Resource from "./pages/Resource";
import Services from "./pages/Services";
import CaseStudies from "./pages/CaseStudies";
import Overview from "./components/services/Overview";
import DigitalTransformation from "./components/services/DigitalTransformation";
import DigitalTrust from "./components/services/DigitalTrust";
import DigitalSkills from "./components/services/DigitalSkills";


export default function AppRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route
          path="/"
          element={
            <PageWrapper>
              <Homepages />
            </PageWrapper>
          }
        />
        <Route
          path="/contact"
          element={
            <PageWrapper>
              <Contact />
            </PageWrapper>
          }
        />
        <Route
          path="/resource"
          element={
            <PageWrapper>
              <Resource />
            </PageWrapper>
          }
        />
        <Route
          path="/about"
          element={
            <PageWrapper>
              <AboutUs />
            </PageWrapper>
          }
        />
        <Route
          path="/services"
          element={
            // <PageWrapper>
            //   <Services />
            // </PageWrapper>
            <Services />
          }
        >
        <Route index element={<Overview />} />
        <Route path="digital-transformation" element={<DigitalTransformation />} />
        <Route path="digital-trust" element={<DigitalTrust />} />
        <Route path="digital-skills" element={<DigitalSkills />} />
        </Route>
        <Route
          path="/casestudies"
          element={
            <PageWrapper>
              <CaseStudies />
            </PageWrapper>
          }
        />
      </Routes>
    </AnimatePresence>
  );
}

// Reusable animation wrapper
function PageWrapper({ children }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 50 }}     // starts invisible + slightly right
      animate={{ opacity: 1, x: 0 }}      // fades in + slides to center
      exit={{ opacity: 0, x: -50 }}       // fades out + slides left
      transition={{ duration: 0.6, ease: "easeInOut" }}
      className="h-full w-full"
    >
      {children}
    </motion.div>
  );
}
