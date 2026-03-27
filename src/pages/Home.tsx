import { Users, Clock, GraduationCap, Image as ImageIcon, UserCircle, Camera, Images } from 'lucide-react'

export default function Home() {
  return (
    <div>
      {/* Hero Section */}
      <div className="relative min-h-[80vh] flex items-center bg-[url('/src/assets/hero.png')] bg-cover bg-center">
        <div className="absolute inset-0 bg-black/65"></div>
        <div className="container mx-auto px-4 relative z-10 text-left text-white pt-20 pb-20 mt-20">
          <h1 className="font-montserrat font-black text-[5rem] tracking-[-2px] leading-[0.9] text-custom-red mb-0">KING EDWARD VII</h1>
          <h1 className="font-montserrat font-black text-[5rem] tracking-[-2px] leading-[0.9] text-white">SCHOOL</h1>
          <p className="mt-4 font-montserrat font-bold text-2xl tracking-[2px]">"MAGNI NOMINIS UMBRA"</p>
          
          <div className="absolute flex bottom-8 right-8">
             <button className="bg-custom-red hover:bg-red-700 rounded-lg px-4 py-2 mr-2 text-xl text-white border-0 transition-colors">&lt;</button>
             <button className="bg-custom-red hover:bg-red-700 rounded-lg px-4 py-2 text-xl text-white border-0 transition-colors">&gt;</button>
          </div>
        </div>
      </div>
      
      {/* Stats Section */}
      <div className="container mx-auto px-4 my-20 text-center">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-12 mb-20">
          <div className="mb-8 pl-4 pr-4">
            <Users className="mx-auto text-custom-red mb-4" size={56} />
            <h2 className="font-montserrat font-black text-6xl tracking-[-1px] mt-2 mb-0">200+</h2>
            <p className="font-black text-lg mt-2">MEMBERS</p>
          </div>
          <div className="mb-8 pl-4 pr-4">
            <Clock className="mx-auto text-custom-red mb-4" size={56} />
            <h2 className="font-montserrat font-black text-6xl tracking-[-1px] mt-2 mb-0">12</h2>
            <p className="font-black text-lg mt-2">YEARS</p>
          </div>
          <div className="mb-8 pl-4 pr-4">
            <GraduationCap className="mx-auto text-custom-red mb-4" size={56} />
            <h2 className="font-montserrat font-black text-6xl tracking-[-1px] mt-2 mb-0">200+</h2>
            <p className="font-black text-lg mt-2">PRESIDENTS</p>
          </div>
        </div>
        
        {/* About Us Section */}
        <div className="text-left mb-20 pb-12 pt-10">
          <h2 className="font-montserrat font-black text-[3.5rem] tracking-[-1px] mb-12 pb-2">ABOUT US</h2>
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-stretch">
            <div className="md:col-span-5 mb-8 md:mb-0">
              <div className="bg-gray-600 rounded-2xl w-full h-full min-h-[400px] flex items-center justify-center border overflow-hidden relative opacity-90">
                 <ImageIcon className="text-white/50" size={80} />
                 <div className="absolute bottom-0 w-full bg-black/80 text-white p-4 text-center">Group Photo</div>
              </div>
            </div>
            <div className="md:col-span-7 md:pl-8">
              <h2 className="text-custom-red font-montserrat font-black mb-8 leading-[1]" style={{fontSize: '3.2rem', letterSpacing: '-1px'}}>OLD EDUCATION<br/>ASSOCIATION<br/>MALAYSIA</h2>
              <p className="mt-8 font-inter text-gray-800 leading-relaxed"><span className="text-custom-red font-bold">Lorem Ipsum Dolor</span> Sit Amet, Consectetur Adipiscing Elit. Donec Sodales Cursus Dui Nec Mattis. Donec Tempus Aliquam Orci, Nec Sodales Augue Hendrerit Sed. Cras Ornare Dignissim Odio Ut Egestas. Curabitur Id Hendrerit Ligula.</p>
              
              <div className="border border-gray-100 rounded-2xl p-8 mt-8 bg-white shadow-[0_5px_15px_rgba(0,0,0,0.03)]">
                <ul className="flex justify-around mb-6 border-b border-gray-100 pb-6" role="tablist">
                  <li role="presentation">
                    <button className="bg-transparent text-black border-0 font-bold px-6 text-lg hover:text-custom-red transition-colors">Vision</button>
                  </li>
                  <li role="presentation">
                    <button className="bg-transparent text-gray-400 border-0 font-bold px-6 text-lg hover:text-custom-red transition-colors">Mission</button>
                  </li>
                  <li role="presentation">
                    <button className="bg-transparent text-gray-400 border-0 font-bold px-6 text-lg hover:text-custom-red transition-colors">Story</button>
                  </li>
                </ul>
                <div className="pt-4">
                  <div className="text-gray-500 text-sm leading-[1.8]">
                    <span className="text-custom-red font-bold">Lorem Ipsum Dolor</span> Sit Amet, Consectetur Adipiscing Elit. Donec Sodales Cursus Dui Nec Mattis. Donec Tempus Aliquam Orci, Nec Sodales Augue Hendrerit Sed. Cras Ornare Dignissim Odio Ut Egestas.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Committee Section */}
        <div className="text-left mb-20 pb-12 pt-10">
          <h2 className="font-montserrat font-black text-[3.5rem] tracking-[-1px] mb-12">COMMITTEE</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Committee Cards */}
            {[
              { name: "A'TONG", role: "President Kampung Durian Runtuh" },
              { name: "UDA", role: "Bendahari" },
              { name: "TOK DALANG", role: "AJK Surau" },
              { name: "UPIN", role: "AJK Kebajikan" },
              { name: "IPIN", role: "Caunselor" },
              { name: "ROS", role: "Naib Johan" }
            ].map((member, idx) => (
              <div key={idx} className="bg-custom-dark text-white rounded-none h-full border-0 shadow-sm flex flex-col">
                <div className="bg-gray-600 flex items-center justify-center h-[280px]">
                   <UserCircle className="text-white/50" size={64} />
                </div>
                <div className="p-6 relative flex-grow flex flex-col justify-between">
                  <div>
                    <h4 className="font-montserrat font-black mb-2 text-white uppercase tracking-[-0.5px] text-2xl">{member.name}</h4>
                    <p className="text-sm text-gray-300 mb-6">{member.role}</p>
                  </div>
                  <div className="inline-block bg-custom-red text-white px-4 py-2 font-extrabold text-xs rounded uppercase hover:bg-red-700 transition duration-300 w-max cursor-pointer">LEARN MORE &nbsp; &gt;</div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="flex justify-center mt-12 pt-6 gap-6">
             <span className="inline-block bg-custom-red rounded-full w-3 h-3"></span>
             <span className="inline-block bg-gray-600 rounded-full w-3 h-3 opacity-25"></span>
             <span className="inline-block bg-gray-600 rounded-full w-3 h-3 opacity-25"></span>
             <span className="inline-block bg-gray-600 rounded-full w-3 h-3 opacity-25"></span>
          </div>
        </div>
        
        {/* News Section */}
        <div className="text-left mb-20 pb-12">
          <div className="flex justify-between items-center mb-12">
            <h2 className="font-montserrat font-black mb-0 text-[3.5rem] tracking-[-1px]">NEWS</h2>
            <div className="flex">
               <button className="bg-custom-red hover:bg-red-700 rounded-none px-4 py-2 mr-2 text-white border-0 font-bold text-xl transition-colors">&lt;</button>
               <button className="bg-custom-red hover:bg-red-700 rounded-none px-4 py-2 text-white border-0 font-bold text-xl transition-colors">&gt;</button>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
               { title: "SPORTS", desc: "Gear up for victory! Join FasterUI Esports giveaway and enter to win a premium gaming keyboard." },
               { title: "WELLFARE", desc: "Our Academy Team receives invaluable mentorship from experienced seniors, guiding them to success in their careers." },
               { title: "EVENTS", desc: "We're proud to announce the expansion into female divisions, paving the way for new champions to rise." }
            ].map((news, idx) => (
              <div key={idx} className="bg-custom-dark text-white rounded-none h-full border-0 shadow-sm flex flex-col">
                <div className="bg-gray-600 flex items-center justify-center h-[380px]">
                   <Camera className="text-white/50" size={64} />
                </div>
                <div className="p-8 flex-grow flex flex-col justify-between">
                  <div>
                    <h4 className="font-montserrat font-black mb-4 text-white text-2xl">{news.title}</h4>
                    <p className="text-sm text-gray-300 mb-6 leading-relaxed">{news.desc}</p>
                  </div>
                  <div className="inline-block bg-custom-red text-white px-4 py-2 font-extrabold text-xs rounded uppercase hover:bg-red-700 transition duration-300 w-max cursor-pointer">LEARN MORE &nbsp; &gt;</div>
                </div>
              </div>
            ))}
          </div>
        </div>
        
        {/* Upcoming Events Section */}
        <div className="text-left mb-20 pb-12">
          <div className="flex justify-between items-center mb-12">
            <h2 className="font-montserrat font-black mb-0 text-[3.5rem] tracking-[-1px]">UPCOMING EVENTS</h2>
            <div className="flex">
               <button className="bg-custom-red hover:bg-red-700 rounded-none px-4 py-2 mr-2 text-white border-0 font-bold text-xl transition-colors">&lt;</button>
               <button className="bg-custom-red hover:bg-red-700 rounded-none px-4 py-2 text-white border-0 font-bold text-xl transition-colors">&gt;</button>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-12 gap-0 overflow-hidden min-h-[480px]">
            <div className="md:col-span-7">
              <div className="bg-gray-600 h-full w-full flex items-end p-12 relative bg-gradient-to-t from-black/80 to-transparent">
                <Images className="text-white/50 absolute top-[40%] left-[40%]" size={80} />
                <h2 className="font-montserrat font-black text-white m-0 relative z-10 text-5xl tracking-[-1px]">30 NOVEMBER 2024</h2>
              </div>
            </div>
            <div className="md:col-span-5 bg-custom-dark text-white p-12 flex flex-col justify-between" style={{minHeight: '480px'}}>
              <div>
                <h2 className="font-montserrat font-black mb-6 text-white text-[2.8rem] leading-none tracking-[-1px]">MAJLIS<br/>KONVOKESYEN<br/>UPM KALI KE - 48</h2>
                <p className="text-sm text-gray-300 mt-6 leading-relaxed">Majlis akan dijalankan daripada 30 Nov 2024 - 05 Dec 2024 bertempat di Pusat Kebudayaan dan Kesenian Sultan Salahuddin Abdul Aziz Shah, Universiti Putra Malaysia</p>
              </div>
              <div className="text-right mt-12">
                 <div className="inline-block bg-custom-red text-white px-6 py-3 font-extrabold text-sm rounded uppercase hover:bg-red-700 transition duration-300 cursor-pointer">LEARN MORE &nbsp; &gt;</div>
              </div>
            </div>
          </div>
        </div>

      </div>{/* End Container */}

      {/* Are You An Alumni Section (Full Width outside container) */}
      <div className="grid grid-cols-1 md:grid-cols-2 w-full min-h-[480px]">
        <div className="bg-custom-red text-white p-12 flex flex-col justify-center text-left">
          <div className="md:px-12 md:mx-10 py-12">
            <h2 className="font-montserrat font-black mb-6 text-[5.5rem] tracking-[-2px] leading-[0.95]">ARE YOU AN<br/>ALUMNI?</h2>
            <p className="mb-10 text-xl font-inter">BECOME AN <strong className="font-montserrat font-black">ACTIVE MEMBER</strong> OF THE ALUMNI NETWORK AND DIRECTLY CONTRIBUTE TO OUR SCHOOL'S FUTURE</p>
            <button className="bg-black text-white hover:bg-gray-900 rounded-none px-10 py-5 font-montserrat font-black uppercase text-sm border-none transition-colors">JOIN US NOW</button>
          </div>
        </div>
        <div className="bg-gray-600 flex items-center justify-center bg-[url('/src/assets/hero.png')] bg-cover bg-center grayscale">
          <Users className="text-white/50 opacity-50" size={128} />
        </div>
      </div>
      
    </div>
  )
}
