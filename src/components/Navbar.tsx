import { Link } from 'react-router-dom'
import { Zap } from 'lucide-react'

const Navbar = () => {
  return (
    <div className="absolute top-2.5 left-0 w-full z-10 flex justify-center px-4">
      <nav className="w-full max-w-6xl mx-auto rounded-[30px] bg-[#1e1e1e] bg-opacity-85 backdrop-blur-md border border-[rgba(255,255,255,0.05)] shadow-xl mt-4 px-3 py-3 flex items-center justify-between">
        <Link to="/" className="flex items-center text-white no-underline ml-4 cursor-pointer">
          <div className="bg-white text-black rounded-lg flex items-center justify-center w-8 h-8 mr-2">
            <Zap size={18} className="fill-current" />
          </div>
          <div className="leading-none font-montserrat font-black text-sm text-left">
            <div>OA</div>
            <div>EM</div>
          </div>
        </Link>
        <div className="hidden lg:flex flex-grow justify-center space-x-6">
          <Link to="/" className="text-white font-montserrat font-black text-xs uppercase tracking-widest no-underline opacity-80 hover:opacity-100 hover:text-custom-red transition-all">HOME</Link>
          <a href="#" className="text-white font-montserrat font-black text-xs uppercase tracking-widest no-underline opacity-80 hover:opacity-100 hover:text-custom-red transition-all">NEWS</a>
          <a href="#" className="text-white font-montserrat font-black text-xs uppercase tracking-widest no-underline opacity-80 hover:opacity-100 hover:text-custom-red transition-all">OUR MISSION</a>
          <a href="#" className="text-white font-montserrat font-black text-xs uppercase tracking-widest no-underline opacity-80 hover:opacity-100 hover:text-custom-red transition-all">MATCHES</a>
          <a href="#" className="text-white font-montserrat font-black text-xs uppercase tracking-widest no-underline opacity-80 hover:opacity-100 hover:text-custom-red transition-all">SOCIALS</a>
        </div>
        <div className="mr-3">
          <Link to="/login" className="bg-transparent border border-white text-white font-montserrat font-black text-xs uppercase tracking-widest px-5 py-2 rounded-full hover:bg-white hover:text-black transition-all">LOGIN</Link>
        </div>
      </nav>
    </div>
  )
}

export default Navbar
