import React, { useState, useEffect, useRef } from "react";
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

function Dashboard() {
  const containerRef1 = useRef(null);
  const containerRef2 = useRef(null);
  const [dimensions1, setDimensions1] = useState({ width: 0, height: 250 });
  const [dimensions2, setDimensions2] = useState({ width: 0, height: 250 });

  // బ్రౌజర్ కరెక్ట్ విడ్త్ కాలిక్యులేట్ చేసాకే చార్ట్ సైజ్ సెట్ అవుతుంది (No more -1 error)
  useEffect(() => {
    const observeTarget = (target, setDimensions) => {
      if (!target) return;
      const resizeObserver = new ResizeObserver((entries) => {
        for (let entry of entries) {
          const { width } = entry.contentRect;
          if (width > 0) {
            setDimensions({ width: width - 10, height: window.innerWidth < 768 ? 180 : 250 });
          }
        }
      });
      resizeObserver.observe(target);
      return () => resizeObserver.disconnect();
    };

    const cleanup1 = observeTarget(containerRef1.current, setDimensions1);
    const cleanup2 = observeTarget(containerRef2.current, setDimensions2);

    return () => {
      if (cleanup1) cleanup1();
      if (cleanup2) cleanup2();
    };
  }, []);

  const salesData = [
    { day: "Mon", sales: 12 },
    { day: "Tue", sales: 18 },
    { day: "Wed", sales: 10 },
    { day: "Thu", sales: 22 },
    { day: "Fri", sales: 15 },
    { day: "Sat", sales: 28 },
    { day: "Sun", sales: 20 },
  ];

  const visitorsData = [
    { day: "Mon", visitors: 45 },
    { day: "Tue", visitors: 60 },
    { day: "Wed", visitors: 55 },
    { day: "Thu", visitors: 75 },
    { day: "Fri", visitors: 70 },
    { day: "Sat", visitors: 95 },
    { day: "Sun", visitors: 85 },
  ];

  const recentOrders = [
    { id: "#101", buyer: "Rahul", item: "DhokraCraft", status: "Delivered" },
    { id: "#102", buyer: "Priya", item: "SilkSaree", status: "Packed" },
    { id: "#103", buyer: "Arjun", item: "Bamboocraft", status: "Shipped" },
  ];

  return (
    <div className="w-full max-w-6xl mx-auto px-4 py-6 space-y-6 overflow-x-hidden">
      
      {/* Title Header */}
      <div>
        <h1 
          className="text-2xl md:text-4xl font-bold text-[#8B3A2A]"
          style={{ fontFamily: "Playfair Display, serif" }}
        >
          Dashboard Overview
        </h1>
        <p className="text-xs md:text-sm text-gray-500 mt-0.5">Shop performance at a glance.</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Today's Orders", val: "27" },
          { label: "Revenue", val: "₹18,450" },
          { label: "Pending", val: "5" },
          { label: "Rating", val: "4.6 ★" }
        ].map((card, idx) => (
          <div key={idx} className="bg-white p-4 md:p-6 rounded-[24px] shadow-sm border border-[#F0E6D8]">
            <p className="text-gray-400 font-bold text-xs uppercase tracking-wider">{card.label}</p>
            <h2 className="text-xl md:text-3xl font-bold mt-1 text-[#1E1612] tracking-tight">{card.val}</h2>
          </div>
        ))}
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Bar Chart */}
        <div className="bg-white p-4 md:p-6 rounded-[24px] shadow-sm border border-[#F0E6D8] min-w-0">
          <h2 className="text-sm md:text-base font-bold mb-4 text-[#1E1612]">
            Sales Last 7 Days
          </h2>
          <div ref={containerRef1} className="w-full text-xs flex justify-center">
            {dimensions1.width > 0 && (
              <BarChart width={dimensions1.width} height={dimensions1.height} data={salesData} margin={{ top: 5, right: 5, left: -25, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#FBF7F2" />
                <XAxis dataKey="day" stroke="#A0AEC0" tick={{ fontSize: 11 }} />
                <YAxis stroke="#A0AEC0" tick={{ fontSize: 11 }} />
                <Tooltip contentStyle={{ borderRadius: "12px", borderColor: "#F0E6D8" }} />
                <Bar dataKey="sales" fill="#8B3A2A" radius={[4, 4, 0, 0]} />
              </BarChart>
            )}
          </div>
        </div>

        {/* Line Chart */}
        <div className="bg-white p-4 md:p-6 rounded-[24px] shadow-sm border border-[#F0E6D8] min-w-0">
          <h2 className="text-sm md:text-base font-bold mb-4 text-[#1E1612]">
            Visitors Trend
          </h2>
          <div ref={containerRef2} className="w-full text-xs flex justify-center">
            {dimensions2.width > 0 && (
              <LineChart width={dimensions2.width} height={dimensions2.height} data={visitorsData} margin={{ top: 5, right: 5, left: -25, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#FBF7F2" />
                <XAxis dataKey="day" stroke="#A0AEC0" tick={{ fontSize: 11 }} />
                <YAxis stroke="#A0AEC0" tick={{ fontSize: 11 }} />
                <Tooltip contentStyle={{ borderRadius: "12px", borderColor: "#F0E6D8" }} />
                <Line type="monotone" dataKey="visitors" stroke="#D4A24C" strokeWidth={2.5} dot={{ r: 3 }} />
              </LineChart>
            )}
          </div>
        </div>

      </div>

      {/* Recent Orders Table */}
      <div className="bg-white p-4 md:p-6 rounded-[24px] shadow-sm border border-[#F0E6D8]">
        <h2 className="text-sm md:text-base font-bold mb-4 text-[#1E1612]">
          Recent Orders
        </h2>

        <div className="overflow-x-auto w-full rounded-xl border border-[#F0E6D8]/60">
          <table className="w-full min-w-[500px] border-collapse">
            <thead>
              <tr className="border-b border-[#F0E6D8] bg-[#FBF7F2]/50 text-xs text-gray-400 uppercase font-bold tracking-wider">
                <th className="text-left p-3 pl-4">#</th>
                <th className="text-left p-3">Buyer</th>
                <th className="text-left p-3">Item</th>
                <th className="text-left p-3 pr-4">Status</th>
              </tr>
            </thead>

            <tbody className="text-[#1E1612] text-xs md:text-sm divide-y divide-[#F0E6D8]/60">
              {recentOrders.map((order) => (
                <tr key={order.id} className="hover:bg-[#FBF7F2]/30 transition">
                  <td className="p-3 pl-4 font-mono font-bold text-[#8B3A2A]">{order.id}</td>
                  <td className="p-3 font-semibold">{order.buyer}</td>
                  <td className="p-3 text-gray-600 font-medium">{order.item}</td>
                  <td className="p-3 pr-4">
                    <span className="inline-block px-2.5 py-0.5 text-xs font-bold rounded-full bg-[#8B3A2A]/10 text-[#8B3A2A]">
                      {order.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}

export default Dashboard;