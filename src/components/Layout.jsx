import { useState } from "react";
import { Outlet, NavLink } from "react-router-dom";

function Layout() {
  const seller = JSON.parse(localStorage.getItem("seller"));
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem("sellerLoggedIn");
    window.location.href = "/";
  };

  // క్లిక్ చేసినప్పుడు మొబైల్ మెనూ ఆటోమేటిక్‌గా క్లోజ్ అవ్వడానికి
  const closeMobileMenu = () => setIsMobileOpen(false);

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-[#FBF7F2]">
      
      {/* 1. MOBILE NAVBAR (మొబైల్ స్క్రీన్స్‌లో మాత్రమే పైన కనిపిస్తుంది) */}
      <div className="md:hidden bg-white border-b border-[#F0E6D8] p-4 flex justify-between items-center shadow-sm sticky top-0 z-50">
        <div>
          <h1
            className="text-2xl font-bold text-[#8B3A2A]"
            style={{ fontFamily: "Playfair Display" }}
          >
            Seller Portal
          </h1>
          <p className="text-xs text-[#4B5563]">
            {seller?.firstName} {seller?.lastName}
          </p>
        </div>
        
        {/* Toggle Button */}
        <button
          onClick={() => setIsMobileOpen(!isMobileOpen)}
          className="text-[#8B3A2A] text-2xl p-2 focus:outline-none"
        >
          {isMobileOpen ? "✕" : "☰"}
        </button>
      </div>

      {/* 2. SIDEBAR (మొబైల్‌లో డ్రాప్‌డౌన్ లాగా, ల్యాప్‌టాప్‌లో సైడ్‌బార్ లాగా పనిచేస్తుంది) */}
      <div
        className={`
          ${isMobileOpen ? "block" : "hidden"} 
          md:flex flex-col w-full md:w-64 bg-white border-b md:border-b-0 md:border-r border-[#F0E6D8] p-5 shadow-lg
          fixed md:sticky top-[73px] md:top-0 left-0 h-[calc(100vh-73px)] md:h-screen z-40 overflow-y-auto
        `}
      >
        <div>
          {/* ల్యాప్‌టాప్‌లో మాత్రమే కనిపించే హెడర్ */}
          <div className="hidden md:block">
            <h1
              className="text-3xl font-bold text-[#8B3A2A] mb-2"
              style={{ fontFamily: "Playfair Display" }}
            >
              Seller Portal
            </h1>
            <p className="text-sm text-[#4B5563]">Welcome,</p>
            <p className="font-semibold text-[#8B3A2A] mb-8">
              {seller?.firstName} {seller?.lastName}
            </p>
          </div>

          {/* Navigation Links */}
          <div className="space-y-1.5 md:space-y-2">
            {[
              { to: "/dashboard", label: "Dashboard" },
              { to: "/add-product", label: "Add Product" },
              { to: "/manage-products", label: "Manage Products" },
              { to: "/inventory", label: "Inventory" },
              { to: "/earnings", label: "Earnings" },
              { to: "/orders", label: "Orders" },
              { to: "/ai-listing", label: "AI Listing" },
              { to: "/profile", label: "Seller Profile" },
            ].map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                onClick={closeMobileMenu}
                className={({ isActive }) =>
                  `block p-3 rounded-xl transition font-medium ${
                    isActive
                      ? "bg-[#8B3A2A] text-white shadow-md"
                      : "text-[#4B5563] hover:bg-[#F0E6D8] hover:text-black"
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </div>
        </div>

        {/* Logout Button */}
        <div className="mt-8 md:mt-auto pt-4 border-t border-[#F0E6D8] md:border-t-0">
          <button
            onClick={handleLogout}
            className="w-full bg-[#8B3A2A] text-white py-3 rounded-xl hover:bg-[#6D2D22] transition font-medium"
          >
            Logout
          </button>
        </div>
      </div>

      {/* 3. MAIN CONTENT CONTAINER (యాప్ పేజీలన్నీ ఇక్కడే లోడ్ అవుతాయి) */}
      <div className="flex-1 p-4 md:p-8 max-w-full overflow-x-hidden">
        <Outlet />
      </div>

    </div>
  );
}

export default Layout;