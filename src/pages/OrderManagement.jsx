import React, { useState } from "react";

const ordersData = [
  {
    orderNo: "ORD-1001",
    buyer: "Amit Sharma",
    item: "Brass Lamp",
    qty: 2,
    amount: 1200,
    date: "2026-06-15",
    status: "New",
  },
  {
    orderNo: "ORD-1002",
    buyer: "Ravi Kumar",
    item: "Clay Pot Set",
    qty: 1,
    amount: 800,
    date: "2026-06-15",
    status: "New",
  },
  {
    orderNo: "ORD-1003",
    buyer: "Sneha Iyer",
    item: "Wall Hanging Art",
    qty: 1,
    amount: 1500,
    date: "2026-06-14",
    status: "New",
  },
  {
    orderNo: "ORD-1004",
    buyer: "Priya Nair",
    item: "Wooden Elephant",
    qty: 1,
    amount: 699,
    date: "2026-06-14",
    status: "Confirmed",
  },
  {
    orderNo: "ORD-1005",
    buyer: "Arjun Mehta",
    item: "Copper Bottle",
    qty: 2,
    amount: 1100,
    date: "2026-06-13",
    status: "Confirmed",
  },
  {
    orderNo: "ORD-1006",
    buyer: "Karan Patel",
    item: "Handmade Basket",
    qty: 3,
    amount: 1800,
    date: "2026-06-13",
    status: "Packed",
  },
  {
    orderNo: "ORD-1007",
    buyer: "Rahul Verma",
    item: "Clay Vase",
    qty: 1,
    amount: 900,
    date: "2026-06-12",
    status: "Shipped",
  },
  {
    orderNo: "ORD-1008",
    buyer: "Neha Kapoor",
    item: "Terracotta Lamp",
    qty: 2,
    amount: 1400,
    date: "2026-06-11",
    status: "Delivered",
  },
  {
    orderNo: "ORD-1009",
    buyer: "Vikram Singh",
    item: "Wall Frame",
    qty: 1,
    amount: 1000,
    date: "2026-06-10",
    status: "Returns",
  },
];

const tabs = [
  "New",
  "Confirmed",
  "Packed",
  "Shipped",
  "Delivered",
  "Returns",
];

const trackingSteps = [
  "New",
  "Confirmed",
  "Packed",
  "Shipped",
  "Delivered",
];

export default function OrderManagement() {
  const [activeTab, setActiveTab] = useState("New");
  const [search, setSearch] = useState("");
  const [selectedOrder, setSelectedOrder] = useState(null);

  const filteredOrders = ordersData.filter((o) => {
    const matchTab = o.status === activeTab;

    const matchSearch =
      o.orderNo.toLowerCase().includes(search.toLowerCase()) ||
      o.buyer.toLowerCase().includes(search.toLowerCase());

    return matchTab && matchSearch;
  });

  const getStepStatus = (step, currentStatus) => {
    const stepIndex = trackingSteps.indexOf(step);
    const currentIndex = trackingSteps.indexOf(currentStatus);

    if (stepIndex < currentIndex) return "done";
    if (stepIndex === currentIndex) return "current";
    return "pending";
  };

  // ట్యాబ్ మార్చినప్పుడు కుడివైపు పాత సెలెక్టెడ్ ఆర్డర్ క్లియర్ అవ్వడానికి ఫంక్షన్
  const handleTabChange = (tab) => {
    setActiveTab(tab);
    setSelectedOrder(null); 
  };

  return (
    <div className="w-full max-w-7xl mx-auto px-2 sm:px-4 space-y-6">

      {/* Header Title */}
      <div>
        <h1
          className="text-2xl md:text-4xl font-bold text-[#8B3A2A]"
          style={{ fontFamily: "Playfair Display" }}
        >
          Order Management
        </h1>
        <p className="text-xs md:text-sm text-gray-500 mt-1">
          Manage your incoming store orders, customer details, and live fulfillment tracking.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">

        {/* Left Section (Search, Tabs & Table) */}
        <div className="lg:col-span-2 space-y-4 min-w-0">

          {/* Search Input */}
          <input
            type="text"
            placeholder="Search Order # or Buyer..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full border border-[#F0E6D8] px-4 py-2.5 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#D4A24C] bg-white shadow-sm"
          />

          {/* Tabs - మొబైల్ స్క్రీన్స్ లో విరిగిపోకుండా పక్కకి స్క్రోల్ అయ్యేలా చేసాను */}
          <div className="flex overflow-x-auto pb-1 gap-2 no-scrollbar snap-x">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => handleTabChange(tab)}
                className={`px-4 py-2 rounded-xl text-xs md:text-sm font-medium transition whitespace-nowrap snap-clamp ${
                  activeTab === tab
                    ? "bg-[#8B3A2A] text-white shadow-sm"
                    : "bg-white border border-[#F0E6D8] text-[#1E1612] hover:bg-[#FBF7F2]"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Orders Table Container */}
          <div className="bg-white rounded-[20px] md:rounded-[24px] shadow-sm border border-[#F0E6D8] overflow-hidden">
            <div className="overflow-x-auto w-full">
              <table className="w-full min-w-[700px] border-collapse">

                <thead className="bg-[#FBF7F2]/70 text-gray-500 font-semibold text-xs uppercase tracking-wider border-b border-[#F0E6D8]">
                  <tr>
                    <th className="p-3.5 pl-5 text-left">Order #</th>
                    <th className="p-3.5 text-left">Buyer</th>
                    <th className="p-3.5 text-left">Item</th>
                    <th className="p-3.5 text-center">Qty</th>
                    <th className="p-3.5 text-left">Amount</th>
                    <th className="p-3.5 text-left">Status</th>
                    <th className="p-3.5 text-center pr-5">Action</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-[#F0E6D8] text-sm">
                  {filteredOrders.length === 0 ? (
                    <tr>
                      <td colSpan="7" className="p-8 text-center text-gray-400">
                        No orders found in this status.
                      </td>
                    </tr>
                  ) : (
                    filteredOrders.map((o) => (
                      <tr
                        key={o.orderNo}
                        className="hover:bg-[#FBF7F2]/20 transition"
                      >
                        <td className="p-3.5 pl-5 font-mono text-xs text-[#1E1612] font-semibold">
                          {o.orderNo}
                        </td>
                        <td className="p-3.5 text-gray-700 font-medium">{o.buyer}</td>
                        <td className="p-3.5 text-gray-600">{o.item}</td>
                        <td className="p-3.5 text-center text-gray-600">{o.qty}</td>
                        <td className="p-3.5 font-semibold text-[#1E1612]">₹{o.amount}</td>

                        <td className="p-3.5">
                          <span className="px-2.5 py-0.5 rounded-full bg-[#FBF7F2] border border-[#F0E6D8] text-[#8B3A2A] text-xs font-medium">
                            {o.status}
                          </span>
                        </td>

                        <td className="p-3.5 text-center pr-5">
                          <button
                            onClick={() => setSelectedOrder(o)}
                            className="text-[#8B3A2A] text-xs md:text-sm font-semibold hover:text-[#6D2D22] border border-[#8B3A2A]/20 px-2.5 py-1 rounded-lg bg-transparent hover:bg-[#8B3A2A]/5 transition"
                          >
                            View
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>

              </table>
            </div>
          </div>

        </div>

        {/* Right Tracking Panel */}
        <div className="bg-white rounded-[20px] md:rounded-[24px] shadow-sm border border-[#F0E6D8] p-5 md:p-6 sticky top-6">

          {!selectedOrder ? (
            <div className="text-center py-8 lg:py-12">
              <p className="text-gray-400 text-sm">
                Select an order from the list to view timeline tracking details.
              </p>
            </div>
          ) : (
            <div className="space-y-5">
              <div>
                <span className="text-[10px] uppercase tracking-widest font-mono font-bold text-[#D4A24C] bg-[#D4A24C]/10 px-2 py-0.5 rounded">
                  Live Status
                </span>
                <h2
                  className="text-xl md:text-2xl font-bold text-[#8B3A2A] mt-2"
                  style={{ fontFamily: "Playfair Display" }}
                >
                  {selectedOrder.orderNo}
                </h2>
                <p className="text-xs md:text-sm text-gray-500 mt-1 font-medium">
                  {selectedOrder.item} <span className="text-gray-300">•</span> {selectedOrder.buyer}
                </p>
              </div>

              <hr className="border-[#F0E6D8]" />

              {/* Vertical Timeline Steps */}
              <div className="relative pl-6 space-y-6 before:absolute before:left-[7px] before:top-2 before:bottom-2 before:w-0.5 before:bg-gray-100">
                {trackingSteps.map((step, i) => {
                  const state = getStepStatus(step, selectedOrder.status);

                  // Returns ఉన్నప్పుడు ఈ టైమ్‌లైన్ వర్తించదు కాబట్టి క్లీన్ చెక్
                  if (selectedOrder.status === "Returns") {
                    return null;
                  }

                  return (
                    <div key={step} className="relative flex items-center justify-between">
                      
                      {/* Timeline Bullet */}
                      <div
                        className={`absolute -left-[25px] w-3.5 h-3.5 rounded-full z-10 border-2 bg-white transition-all ${
                          state === "done"
                            ? "border-green-500 bg-green-500 shadow-sm shadow-green-200"
                            : state === "current"
                            ? "border-[#8B3A2A] bg-[#8B3A2A]"
                            : "border-gray-300"
                        }`}
                      />

                      <span
                        className={`text-xs md:text-sm font-medium transition-colors ${
                          state === "done"
                            ? "text-green-600 font-semibold"
                            : state === "current"
                            ? "text-[#8B3A2A] font-bold"
                            : "text-gray-400"
                        }`}
                      >
                        {step}
                      </span>

                      {state === "done" && (
                        <span className="text-[10px] text-green-500 font-mono">Passed</span>
                      )}
                      {state === "current" && (
                        <span className="text-[10px] text-[#8B3A2A] font-mono font-bold animate-pulse">Active</span>
                      )}
                    </div>
                  );
                })}

                {/* ఒకవేళ ఆర్డర్ 'Returns' లో ఉంటే టైమ్‌లైన్ బదులు ప్రత్యేక బ్యాడ్జ్ చూపిస్తాం */}
                {selectedOrder.status === "Returns" && (
                  <div className="bg-red-50 text-red-700 p-3 rounded-xl border border-red-100 text-xs">
                    <strong>Order Returned:</strong> This order has been flagged for reverse logistics. Timeline is suspended.
                  </div>
                )}
              </div>

              <div className="pt-2">
                <button 
                  onClick={() => setSelectedOrder(null)}
                  className="w-full text-center text-xs text-gray-400 hover:text-gray-600 font-medium transition"
                >
                  Close Panel
                </button>
              </div>
            </div>
          )}

        </div>

      </div>

    </div>
  );
}