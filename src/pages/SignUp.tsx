import { Link, useNavigate } from 'react-router-dom'

export default function SignUp() {
  const navigate = useNavigate()

  const handleSignUp = (e: React.FormEvent) => {
    e.preventDefault()
    alert('Account created successfully!')
    navigate('/')
  }

  return (
    <div className="flex justify-center pt-[150px] pb-[100px] px-4 w-full">
      <div className="bg-white shadow-xl border-0 p-8 rounded-lg w-full max-w-[600px]">
        <h2 className="font-bold text-3xl mb-1">SIGN UP</h2>
        <p className="text-gray-500 mb-8 font-inter">Let's get you all set up so you can access your personal account.</p>
        
        <form onSubmit={handleSignUp}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-sm text-gray-500 mb-1 font-inter">First Name</label>
              <input type="text" className="w-full border border-gray-200 rounded p-3 font-inter text-gray-800 focus:outline-none focus:ring-2 focus:ring-custom-red" placeholder="john.doe@gmail.com" />
            </div>
            <div>
              <label className="block text-sm text-gray-500 mb-1 font-inter">Last Name</label>
              <input type="text" className="w-full border border-gray-200 rounded p-3 font-inter text-gray-800 focus:outline-none focus:ring-2 focus:ring-custom-red" placeholder="john.doe@gmail.com" />
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-sm text-gray-500 mb-1 font-inter">Email</label>
              <input type="email" className="w-full bg-[#f1f4fb] border-0 rounded p-3 font-inter text-gray-800 focus:outline-none focus:ring-2 focus:ring-custom-red" value="obi@gmail.com" readOnly />
            </div>
            <div>
              <label className="block text-sm text-gray-500 mb-1 font-inter">Phone Number</label>
              <input type="tel" className="w-full border border-gray-200 rounded p-3 font-inter text-gray-800 focus:outline-none focus:ring-2 focus:ring-custom-red" placeholder="john.doe@gmail.com" />
            </div>
          </div>
          <div className="mb-4">
            <label className="block text-sm text-gray-500 mb-1 font-inter">Password</label>
            <input type="password" className="w-full bg-[#f1f4fb] border-0 rounded p-3 font-inter text-gray-800 focus:outline-none focus:ring-2 focus:ring-custom-red" value="............" readOnly />
          </div>
          <div className="mb-6">
            <label className="block text-sm text-gray-500 mb-1 font-inter">Confirm Password</label>
            <input type="password" className="w-full border border-gray-200 rounded p-3 font-inter text-gray-800 focus:outline-none focus:ring-2 focus:ring-custom-red" />
          </div>
          <div className="mb-6 flex items-start">
            <input type="checkbox" className="mt-1 mr-2" id="agree" />
            <label htmlFor="agree" className="text-sm font-inter flex-1">I agree to all the <span className="text-custom-red">Terms</span> and <span className="text-custom-red">Privacy Policies</span></label>
          </div>
          <button type="submit" className="w-full bg-[#ea4335] hover:bg-red-700 text-white font-bold rounded py-3 transition-colors">
            Create account
          </button>
        </form>
        
        <div className="text-center mt-6 text-sm font-inter">
          Already have an account? <Link to="/login" className="text-custom-red no-underline font-semibold">Login</Link>
        </div>
      </div>
    </div>
  )
}
