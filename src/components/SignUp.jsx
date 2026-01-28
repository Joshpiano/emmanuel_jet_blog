import React from "react";
import { Link } from "react-router";


const SignUp = () => { 
    // const [formData, setFormData] = useState({
        
    // })
  return (
    <div className="min-h-screen bg-[#D6D7E112] flex items-center justify-center p-4">

      <div className="w-full max-w-md bg-white py-8 px-12 shadow-lg rounded-xl">
        
        
        <h2 className="text-2xl font-bold text-center mb-1">Sign Up</h2>
        <p className="text-gray-500 text-center mb-6">Create your account</p>

       
        <form className="space-y-4">
          
         
          <div>
            <label className="block text-gray-700 font-medium mb-1">Email</label>
            <input 
              type="email"
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-400"
              placeholder="Enter your email"
            />
          </div>

         
          <div>
            <label className="block text-gray-700 font-medium mb-1">Password</label>
            <input 
              type="password"
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-400"
              placeholder="Enter your password"
            />
          </div>

         
          <div>
            <label className="block text-gray-700 font-medium mb-1">Confirm Password</label>
            <input 
              type="password"
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-400"
              placeholder="Confirm your password"
            />
          </div>

         
          <button 
            type="submit"
            className="w-full bg-gradient-to-r from-[#9044db] to-[#e68c05] text-white py-2 rounded-full font-semibold hover:opacity-90 transition"
          >
            Create Account
          </button>

        </form>

       
        <div className="flex items-center my-6">
          <div className="flex-grow h-px bg-gray-300"></div>
          <span className="mx-2 text-gray-500 text-sm">Continue with</span>
          <div className="flex-grow h-px bg-gray-300"></div>
        </div>

       
        <button className="w-full flex items-center justify-center border py-2 rounded-lg mb-3 hover:bg-gray-100 transition">
          
          Login with Google<img src="/public\images\flat-color-icons_google.png" className="w-5 h-5 ml-3" alt="google" />
        </button>

       
        <button className="w-full flex items-center justify-center border py-2 rounded-lg hover:bg-gray-100 transition">
         
          Login with Facebook <img src="/public\images\logos_facebook.png" className="w-5 h-5 ml-3" alt="facebook" />
        </button>

      
        <p className="text-center text-gray-600 text-sm mt-6">
          Already have an account?{" "}
          
           <Link to="/login" className="text-purple-600 font-semibold hover:underline">Login</Link>
          
        </p>

      </div>

    </div>
  );
}
export default SignUp;