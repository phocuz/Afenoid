
import { useNavigate } from 'react-router-dom'
import CaseStudies from './MenuCaseStudies'
import AboutUs from './MenuAboutUs'
import MenuServices from './MenuServices'


export default function Menu() {
  const navigate = useNavigate();
  return (
     <div className="lg:flex gap-4 items-center mt-1  font-medium text-customDark text-[18px] tracking-wider cursor-pointer hidden ">
           <nav className="flex gap-4">
      <button onClick={() => navigate("/")} className='cursor-pointer'  >
                        <h1>Home</h1>
                      </button>
     <button onClick={() => navigate("/services")} className='cursor-pointer'  >
                       <MenuServices />
                      </button>
      <button onClick={() => navigate("/resource")} className='cursor-pointer'  >
                        Resources
                      </button>
       <button onClick={() => navigate("/about")} className='cursor-pointer'  >
                        <AboutUs />
                      </button>
     <button onClick={() => navigate("/casestudies")} className='cursor-pointer'  >
                        <CaseStudies  />
                      </button>
      
      </nav>
    </div>
  )
}
