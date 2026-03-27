import { Link } from 'react-router-dom'
import { Zap, Camera, Hash, Music, PlaySquare, MessageSquare } from 'lucide-react'

const Footer = () => {
  return (
    <footer className="bg-custom-dark text-white pt-12 pb-12 mt-auto w-full">
      <div className="container mx-auto px-4 text-center pt-12">
        <div className="inline-flex items-center mb-12 pb-2">
          <div className="bg-white text-black rounded-2xl flex items-center justify-center mr-4 w-14 h-14">
            <Zap size={24} className="fill-current" />
          </div>
          <div className="leading-none font-montserrat font-black text-xl text-left">
            <div>OA</div>
            <div>EM</div>
          </div>
        </div>
        
        <div className="flex justify-center mb-12 pb-3 gap-12">
          <a href="#" className="text-white hover:opacity-80 transition-opacity"><Camera size={28} /></a>
          <a href="#" className="text-white hover:opacity-80 transition-opacity"><Hash size={28} /></a>
          <a href="#" className="text-white hover:opacity-80 transition-opacity"><Music size={28} /></a>
          <a href="#" className="text-white hover:opacity-80 transition-opacity"><PlaySquare size={28} /></a>
          <a href="#" className="text-white hover:opacity-80 transition-opacity"><MessageSquare size={28} /></a>
        </div>
        
        <div className="border-t border-b py-12 mb-12 border-[rgba(255,255,255,0.1)]">
          <ul className="flex justify-center flex-wrap m-0 p-0 list-none font-montserrat font-black text-sm uppercase tracking-widest">
            <li className="mx-6 my-2"><Link to="/" className="text-white hover:text-custom-red transition-colors">HOME</Link></li>
            <li className="mx-6 my-2"><a href="#" className="text-white hover:text-custom-red transition-colors">NEWS</a></li>
            <li className="mx-6 my-2"><a href="#" className="text-white hover:text-custom-red transition-colors">OUR MISSION</a></li>
            <li className="mx-6 my-2"><a href="#" className="text-white hover:text-custom-red transition-colors">MATCHES</a></li>
            <li className="mx-6 my-2"><a href="#" className="text-white hover:text-custom-red transition-colors">SOCIALS</a></li>
            <li className="mx-6 my-2"><a href="#" className="text-white hover:text-custom-red transition-colors">SHOP</a></li>
          </ul>
        </div>
      </div>
    </footer>
  )
}

export default Footer
