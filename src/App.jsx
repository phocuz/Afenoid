import { BrowserRouter as Router } from "react-router-dom";
import Footer from './Footer'
import NavBar from './NavBar'
import AppRoutes from "./AppRoutes";



function App() {
  return (
    <Router>
      <div className='font-sans text-gray-800 overflow-x-hidden p-0 m-0 flex flex-col min-h-screen'>
    <NavBar />
    <main className='flex-grow'>
      <AppRoutes />
    </main>
    <Footer />
    </div>
    </Router>
  )
}

export default App
