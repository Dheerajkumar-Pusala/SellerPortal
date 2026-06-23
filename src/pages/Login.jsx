import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    try {
      const seller = JSON.parse(localStorage.getItem("seller"));

      if (
        seller &&
        seller.email.toLowerCase().trim() === email.toLowerCase().trim() &&
        seller.password === password
      ) {
        localStorage.setItem("sellerLoggedIn", "true");
        navigate("/dashboard");
      } else {
        alert("Invalid Email or Password. Please register first if you haven't.");
      }
    } catch (error) {
      console.error("Error reading localStorage:", error);
      alert("Something went wrong. Please try again.");
    }
  };

  return (
    // బ్యాక్‌గ్రౌండ్ కలర్‌ని కాస్త సాఫ్ట్‌గా మరియు మొబైల్ ఫ్రెండ్లీగా మార్చాం
    <div className="min-h-screen bg-[#FAF6F0] flex items-center justify-center p-4 sm:p-8 selection:bg-[#8B3A2A]/20">
      
      {/* మొబైల్స్ (w-full), టాబ్లెట్స్ (sm:max-w-md) లలో పర్ఫెక్ట్ విడ్త్ ఉండటానికి క్లాసెస్.
        అందమైన గ్లాస్ అండ్ సాఫ్ట్ షాడో ఎఫెక్ట్ (shadow-[0_8px_30px_rgb(0,0,0,0.04)]) యాడ్ చేసాం.
      */}
      <div className="w-full sm:max-w-md bg-white rounded-[28px] shadow-[0_8px_30px_rgba(139,58,42,0.06)] border border-[#EFE6DB] p-6 sm:p-10 transition-all">
        
        {/* HEADER */}
        <div className="text-center mb-8">
          <h1
            className="text-3xl sm:text-4xl font-extrabold text-[#8B3A2A] tracking-tight"
            style={{ fontFamily: "Playfair Display, serif" }}
          >
            Seller Portal
          </h1>
          <p
            className="text-xs sm:text-sm text-gray-400 mt-2 font-medium tracking-wide uppercase"
            style={{ fontFamily: "Inter, sans-serif" }}
          >
            Login to continue your craft journey
          </p>
        </div>

        {/* FORM */}
        <form onSubmit={handleLogin} className="space-y-4">
          
          {/* EMAIL INPUT */}
          <div className="space-y-1">
            <label className="text-xs font-bold text-gray-500 uppercase tracking-wider pl-1">Email</label>
            <input
              type="email"
              placeholder="name@store.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              // ఫోకస్ చేసినప్పుడు రింగ్ కలర్ స్మూత్‌గా మారేలా (transition-all, focus:ring-[#8B3A2A]/20)
              className="w-full px-4 py-3.5 bg-[#FDFBF9] border border-[#EFE6DB] rounded-2xl text-sm text-[#1E1612] placeholder-gray-300 focus:outline-none focus:border-[#8B3A2A] focus:ring-4 focus:ring-[#8B3A2A]/5 transition-all"
              required
            />
          </div>

          {/* PASSWORD INPUT */}
          <div className="space-y-1">
            <label className="text-xs font-bold text-gray-500 uppercase tracking-wider pl-1">Password</label>
            <input
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3.5 bg-[#FDFBF9] border border-[#EFE6DB] rounded-2xl text-sm text-[#1E1612] placeholder-gray-300 focus:outline-none focus:border-[#8B3A2A] focus:ring-4 focus:ring-[#8B3A2A]/5 transition-all"
              required
            />
          </div>

          {/* SUBMIT BUTTON */}
          <button
            type="submit"
            className="w-full bg-[#8B3A2A] text-white py-3.5 px-4 rounded-2xl font-bold text-sm tracking-wide shadow-md shadow-[#8B3A2A]/10 hover:bg-[#742E21] active:scale-[0.99] transition-all duration-150 mt-2"
          >
            Sign In
          </button>

        </form>

        {/* FOOTER */}
        <div className="text-center mt-8 border-t border-[#F5EDE3] pt-6">
          <p className="text-xs sm:text-sm text-gray-500">
            Don't have an account yet?{" "}
            <Link
              to="/register"
              className="text-[#8B3A2A] font-bold hover:text-[#742E21] ml-1 inline-block hover:underline underline-offset-4 decoration-2 transition-all"
            >
              Register Here
            </Link>
          </p>
        </div>

      </div>
    </div>
  );
}

export default Login;