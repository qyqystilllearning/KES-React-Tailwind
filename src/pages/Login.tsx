import { Link, useNavigate } from 'react-router-dom'

export default function Login() {
  const navigate = useNavigate()

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    alert('Logged in successfully!')
    navigate('/')
  }

  return (
    <div className="flex justify-center pt-[150px] pb-[100px] px-4 w-full">
      <div className="bg-white shadow-xl border-0 p-8 rounded-lg w-full max-w-[450px]">
        <h2 className="font-bold text-3xl mb-1">LOGIN</h2>
        <p className="text-gray-500 mb-8 font-inter">Login to access your travelwise account</p>
        
        <form onSubmit={handleLogin} className="flex flex-col">
          <div className="mb-4">
            <label className="block text-sm text-gray-500 mb-1 font-inter">Email</label>
            <input 
              type="email" 
              className="w-full bg-[#fdeeee] border-0 rounded p-3 font-inter text-gray-800 focus:outline-none focus:ring-2 focus:ring-custom-red" 
              value="john.doe@gmail.com" 
              readOnly 
            />
          </div>
          <div className="mb-6">
            <label className="block text-sm text-gray-500 mb-1 font-inter">Password</label>
            <input 
              type="password" 
              className="w-full bg-[#fdeeee] border-0 rounded p-3 font-inter text-gray-800 focus:outline-none focus:ring-2 focus:ring-custom-red" 
              value="........" 
              readOnly 
            />
          </div>
          <div className="mb-6 flex items-center">
            <input type="checkbox" className="mr-2" id="remember" />
            <label htmlFor="remember" className="text-sm font-inter">Remember me</label>
            <a href="#" className="ml-auto text-custom-red text-sm no-underline font-inter">Forgot Password</a>
          </div>
          <button type="submit" className="w-full bg-custom-red hover:bg-red-700 text-white font-bold rounded py-3 transition-colors">
            Login
          </button>
        </form>
        
        <div className="text-center mt-6 text-sm font-inter">
          Don't have an account? <Link to="/signup" className="text-custom-red no-underline font-semibold">Sign up</Link>
        </div>
      </div>
    </div>
  )
}
