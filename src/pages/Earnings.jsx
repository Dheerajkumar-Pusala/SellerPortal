import React from "react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  PieChart,
  Pie,
  Cell,
} from "recharts";

const earningsData = {
  thisMonth: 84300,
  pendingPayout: 12400,
  lifetime: 620000,
  commission: 4,
};

const monthlyEarnings = [
  { month: "Jan", value: 52000 },
  { month: "Feb", value: 61000 },
  { month: "Mar", value: 48000 },
  { month: "Apr", value: 70000 },
  { month: "May", value: 65000 },
  { month: "Jun", value: 84300 },
  { month: "Jul", value: 72000 },
  { month: "Aug", value: 80000 },
  { month: "Sep", value: 75000 },
  { month: "Oct", value: 69000 },
  { month: "Nov", value: 71000 },
  { month: "Dec", value: 88000 },
];

const categoryData = [
  { name: "Handicrafts", value: 45 },
  { name: "Home Decor", value: 25 },
  { name: "Clothing", value: 20 },
  { name: "Others", value: 10 },
];

const payoutHistory = [
  {
    date: "2026-06-10",
    amount: 12000,
    mode: "Bank",
    ref: "TXN12345",
    status: "Completed",
  },
  {
    date: "2026-05-28",
    amount: 18000,
    mode: "UPI",
    ref: "TXN99821",
    status: "Completed",
  },
  {
    date: "2026-05-10",
    amount: 15000,
    mode: "Bank",
    ref: "TXN77421",
    status: "Pending",
  },
];

const COLORS = ["#8B3A2A", "#D4A24C", "#C77D52", "#E5C07B"];

export default function Earnings() {
  const formatINR = (v) =>
    new Intl.NumberFormat("en-IN").format(v);

  return (
    <div className="w-full max-w-7xl mx-auto px-2 sm:px-4 space-y-6">

      {/* Header Title */}
      <div>
        <h1
          className="text-2xl md:text-4xl font-bold text-[#8B3A2A]"
          style={{ fontFamily: "Playfair Display" }}
        >
          Earnings Dashboard
        </h1>
        <p className="text-xs md:text-sm text-gray-500 mt-1">
          Track your store's revenues, payouts, and sales categories.
        </p>
      </div>

      {/* Top Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-6">
        <div className="bg-white rounded-[20px] md:rounded-[24px] shadow-sm border border-[#F0E6D8] p-4 md:p-6">
          <p className="text-gray-400 font-medium text-xs md:text-sm tracking-wide">This Month</p>
          <h2 className="text-lg md:text-3xl font-bold text-[#8B3A2A] mt-1 md:mt-2 tracking-tight">
            ₹{formatINR(earningsData.thisMonth)}
          </h2>
        </div>

        <div className="bg-white rounded-[20px] md:rounded-[24px] shadow-sm border border-[#F0E6D8] p-4 md:p-6">
          <p className="text-gray-400 font-medium text-xs md:text-sm tracking-wide">Pending Payout</p>
          <h2 className="text-lg md:text-3xl font-bold text-[#D4A24C] mt-1 md:mt-2 tracking-tight">
            ₹{formatINR(earningsData.pendingPayout)}
          </h2>
        </div>

        <div className="bg-white rounded-[20px] md:rounded-[24px] shadow-sm border border-[#F0E6D8] p-4 md:p-6">
          <p className="text-gray-400 font-medium text-xs md:text-sm tracking-wide">Lifetime Earnings</p>
          <h2 className="text-lg md:text-3xl font-bold text-[#8B3A2A] mt-1 md:mt-2 tracking-tight">
            ₹{formatINR(earningsData.lifetime)}
          </h2>
        </div>

        <div className="bg-white rounded-[20px] md:rounded-[24px] shadow-sm border border-[#F0E6D8] p-4 md:p-6">
          <p className="text-gray-400 font-medium text-xs md:text-sm tracking-wide">Commission</p>
          <h2 className="text-lg md:text-3xl font-bold text-[#D4A24C] mt-1 md:mt-2 tracking-tight">
            {earningsData.commission}%
          </h2>
        </div>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6">

        {/* Area Chart Card */}
        <div className="bg-white rounded-[20px] md:rounded-[24px] shadow-sm border border-[#F0E6D8] p-4 md:p-6 min-w-0 overflow-hidden">
          <h2
            className="text-lg md:text-xl font-bold text-[#1E1612] mb-4 md:mb-6"
            style={{ fontFamily: "Playfair Display" }}
          >
            Monthly Earnings
          </h2>
          {/* విడ్త్ ఇష్యూ రాకుండా ఉండటానికి టేబుల్ లాగే చార్ట్‌ని కూడా లోపల స్క్రోల్ అవ్వగలిగేలా క్లీన్‌గా ఉంచాం */}
          <div className="w-full overflow-x-auto text-xs font-mono">
            <AreaChart 
              width={550} 
              height={300} 
              data={monthlyEarnings} 
              margin={{ top: 10, right: 10, left: -10, bottom: 0 }}
            >
              <XAxis dataKey="month" stroke="#9CA3AF" tickLine={false} />
              <YAxis stroke="#9CA3AF" tickLine={false} />
              <Tooltip />
              <Area
                type="monotone"
                dataKey="value"
                stroke="#8B3A2A"
                fill="#D4A24C"
                fillOpacity={0.3}
              />
            </AreaChart>
          </div>
        </div>

        {/* Pie Chart Card */}
        <div className="bg-white rounded-[20px] md:rounded-[24px] shadow-sm border border-[#F0E6D8] p-4 md:p-6 min-w-0 flex flex-col items-center">
          <h2
            className="text-lg md:text-xl font-bold text-[#1E1612] self-start mb-4 md:mb-6"
            style={{ fontFamily: "Playfair Display" }}
          >
            Revenue by Category
          </h2>
          <div className="w-full overflow-x-auto flex justify-center text-xs">
            <PieChart width={360} height={300}>
              <Pie
                data={categoryData}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                outerRadius={80}
                innerRadius={50}
                paddingAngle={4}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
              >
                {categoryData.map((_, i) => (
                  <Cell key={`cell-${i}`} fill={COLORS[i % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </div>
        </div>

      </div>

      {/* Payout History Table */}
      <div className="bg-white rounded-[20px] md:rounded-[24px] shadow-sm border border-[#F0E6D8] overflow-hidden">
        <div className="p-4 md:p-5 border-b border-[#F0E6D8] bg-[#FBF7F2]/30">
          <h2
            className="text-lg md:text-xl font-bold text-[#1E1612]"
            style={{ fontFamily: "Playfair Display" }}
          >
            Payout History
          </h2>
        </div>

        <div className="overflow-x-auto w-full">
          <table className="w-full min-w-[650px] border-collapse">
            <thead className="bg-[#FBF7F2]/70 text-gray-500 font-semibold text-xs uppercase tracking-wider border-b border-[#F0E6D8]">
              <tr>
                <th className="p-3.5 pl-5 text-left">Date</th>
                <th className="p-3.5 text-left">Amount</th>
                <th className="p-3.5 text-left">Payment Mode</th>
                <th className="p-3.5 text-left">Reference No.</th>
                <th className="p-3.5 text-left">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F0E6D8] text-sm">
              {payoutHistory.map((p, i) => (
                <tr key={p.ref || i} className="hover:bg-[#FBF7F2]/20 transition">
                  <td className="p-3.5 pl-5 text-gray-500 font-mono text-xs">{p.date}</td>
                  <td className="p-3.5 font-bold text-[#1E1612]">₹{formatINR(p.amount)}</td>
                  <td className="p-3.5 text-gray-600 font-medium">{p.mode}</td>
                  <td className="p-3.5 text-gray-400 font-mono text-xs">{p.ref}</td>
                  <td className="p-3.5">
                    <span
                      className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                        p.status === "Completed"
                          ? "bg-green-50 text-green-700"
                          : "bg-yellow-50 text-yellow-700"
                      }`}
                    >
                      {p.status}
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