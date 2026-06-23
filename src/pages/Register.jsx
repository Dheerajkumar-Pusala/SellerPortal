import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Register() {
  const navigate = useNavigate();

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleRegister = (e) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    const seller = {
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      email: email.toLowerCase().trim(),
      password,
    };

    localStorage.setItem("seller", JSON.stringify(seller));

    alert("Registration Successful!");
    navigate("/");
  };

  return (
    // బ్యాక్‌గ్రౌండ్ మరియు సాఫ్ట్ ప్యాడింగ్
    <div className="min-h-screen bg-[#FAF6F0] flex items-center justify-center p-4 sm:p-6 md:p-10 selection:bg-[#8B3A2A]/20">
      
      {/* మెయిన్ కార్డ్ కంటైనర్ - మొబైల్‌లో ఫుల్ విడ్త్, లార్జ్ స్క్రీన్స్‌లో 2 కాలమ్స్ గ్రిడ్ */}
      <div className="w-full max-w-5xl bg-white rounded-[28px] shadow-[0_10px_40px_rgba(139,58,42,0.05)] border border-[#EFE6DB] overflow-hidden transition-all">
        
        <div className="grid grid-cols-1 md:grid-cols-2">

          {/* LEFT SIDE: WELCOME BANNER (మొబైల్‌లో ఇది పైభాగాన చిన్నగా మారుతుంది) */}
          <div className="bg-[#FCFAF7] flex flex-col justify-center items-center p-8 md:p-12 border-b md:border-b-0 md:border-r border-[#EFE6DB] text-center">

            <div className="text-5xl md:text-6xl mb-4 animate-bounce duration-1000">🛍️</div>

            <h1
              className="text-3xl md:text-5xl font-extrabold text-[#8B3A2A] tracking-tight"
              style={{ fontFamily: "Playfair Display, serif" }}
            >
              Seller Portal
            </h1>

            <p
              className="text-xs md:text-base text-gray-500 max-w-sm mt-3 font-medium leading-relaxed"
              style={{ fontFamily: "Inter, sans-serif" }}
            >
              Create your seller account and start managing products, inventory, orders and earnings beautifully.
            </p>

          </div>

          {/* RIGHT SIDE: REGISTRATION FORM */}
          <div className="p-6 sm:p-10 md:p-12 flex items-center justify-center bg-white">

            <div className="w-full max-w-md">

              <h2
                className="text-2xl md:text-4xl font-bold text-[#1E1612] mb-6 tracking-tight text-center md:text-left"
                style={{ fontFamily: "Playfair Display, serif" }}
              >
                Create Account
              </h2>

              <form onSubmit={handleRegister} className="space-y-4">

                {/* FIRST NAME & LAST NAME - టాబ్స్/డెస్క్‌టాప్‌లో పక్కపక్కన వస్తాయి, మొబైల్‌లో ఒకదాని కింద ఒకటి వస్తాయి */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[11px] font-bold text-gray-400 uppercase tracking-wider pl-1">First Name</label>
                    <input
                      type="text"
                      placeholder="John"
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value)}
                      className="w-full px-4 py-3 bg-[#FDFBF9] border border-[#EFE6DB] rounded-2xl text-sm text-[#1E1612] focus:outline-none focus:border-[#8B3A2A] focus:ring-4 focus:ring-[#8B3A2A]/5 transition-all"
                      required
                    />
                  </div>
                  
                  <div className="space-y-1">
                    <label className="text-[11px] font-bold text-gray-400 uppercase tracking-wider pl-1">Last Name</label>
                    <input
                      type="text"
                      placeholder="Doe"
                      value={lastName}
                      onChange={(e) => setLastName(e.target.value)}
                      className="w-full px-4 py-3 bg-[#FDFBF9] border border-[#EFE6DB] rounded-2xl text-sm text-[#1E1612] focus:outline-none focus:border-[#8B3A2A] focus:ring-4 focus:ring-[#8B3A2A]/5 transition-all"
                      required
                    />
                  </div>
                </div>

                {/* EMAIL ADDRESS */}
                <div className="space-y-1">
                  <label className="text-[11px] font-bold text-gray-400 uppercase tracking-wider pl-1">Email Address</label>
                  <input
                    type="email"
                    placeholder="john@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-4 py-3 bg-[#FDFBF9] border border-[#EFE6DB] rounded-2xl text-sm text-[#1E1612] focus:outline-none focus:border-[#8B3A2A] focus:ring-4 focus:ring-[#8B3A2A]/5 transition-all"
                    required
                  />
                </div>

                {/* PASSWORD */}
                <div className="space-y-1">
                  <label className="text-[11px] font-bold text-gray-400 uppercase tracking-wider pl-1">Password</label>
                  <input
                    type="password"
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full px-4 py-3 bg-[#FDFBF9] border border-[#EFE6DB] rounded-2xl text-sm text-[#1E1612] focus:outline-none focus:border-[#8B3A2A] focus:ring-4 focus:ring-[#8B3A2A]/5 transition-all"
                    required
                  />
                </div>

                {/* CONFIRM PASSWORD */}
                <div className="space-y-1">
                  <label className="text-[11px] font-bold text-gray-400 uppercase tracking-wider pl-1">Confirm Password</label>
                  <input
                    type="password"
                    placeholder="••••••••"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="w-full px-4 py-3 bg-[#FDFBF9] border border-[#EFE6DB] rounded-2xl text-sm text-[#1E1612] focus:outline-none focus:border-[#8B3A2A] focus:ring-4 focus:ring-[#8B3A2A]/5 transition-all"
                    required
                  />
                </div>

                {/* REGISTER BUTTON */}
                <button
                  type="submit"
                  className="w-full bg-[#8B3A2A] text-white py-3.5 px-4 rounded-2xl font-bold text-sm tracking-wide shadow-md shadow-[#8B3A2A]/10 hover:bg-[#742E21] active:scale-[0.99] transition-all duration-150 mt-4"
                >
                  Register
                </button>

              </form>

              {/* FOOTER LINK */}
              <div className="text-center mt-6 border-t border-[#F5EDE3] pt-4">
                <p className="text-xs sm:text-sm text-gray-500">
                  Already have an account?{" "}
                  <Link
                    to="/"
                    className="text-[#8B3A2A] font-bold hover:text-[#742E21] ml-1 inline-block hover:underline underline-offset-4 decoration-2 transition-all"
                  >
                    Login
                  </Link>
                </p>
              </div>

            </div>

          </div>

        </div>

      </div>
    </div>
  );
}

export default Register;