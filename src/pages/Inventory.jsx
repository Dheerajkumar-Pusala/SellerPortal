import React from "react";

const inventoryData = [
  {
    sku: "SKU-001",
    item: "Brass Lamp",
    onHand: 12,
    reorderAt: 5,
  },
  {
    sku: "SKU-002",
    item: "Wooden Elephant",
    onHand: 3,
    reorderAt: 5,
  },
  {
    sku: "SKU-003",
    item: "Clay Pot",
    onHand: 0,
    reorderAt: 10,
  },
  {
    sku: "SKU-004",
    item: "Wall Art",
    onHand: 8,
    reorderAt: 5,
  },
];

export default function Inventory() {
  const totalSKUs = inventoryData.length;

  const lowStock = inventoryData.filter(
    (item) => item.onHand > 0 && item.onHand <= item.reorderAt
  ).length;

  const outOfStock = inventoryData.filter(
    (item) => item.onHand === 0
  ).length;

  const inventoryValue = inventoryData.reduce(
    (acc, item) => acc + item.onHand * 100,
    0
  );

  const handleRestock = (sku) => {
    alert(`Restock triggered for ${sku}`);
  };

  return (
    <div className="w-full max-w-7xl mx-auto px-1 sm:px-4 space-y-5 md:space-y-6">

      {/* Header - రెస్పాన్సివ్ టైటిల్ */}
      <div>
        <h1
          className="text-2xl md:text-4xl font-bold text-[#8B3A2A]"
          style={{ fontFamily: "Playfair Display" }}
        >
          Inventory Management
        </h1>
        <p className="text-xs md:text-sm text-gray-500 mt-0.5">Monitor and control your traditional craft stocks.</p>
      </div>

      {/* Stats Cards - మొబైల్ లో 2 కాలమ్స్, టాబ్/ల్యాప్‌టాప్ లో 4 కాలమ్స్ లాగా మారుతుంది */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-6">

        <div className="bg-white rounded-[20px] md:rounded-[24px] shadow-sm border border-[#F0E6D8] p-4 md:p-6">
          <p className="text-gray-400 font-medium text-xs md:text-sm tracking-wide">
            Total SKUs
          </p>
          <h2 className="text-xl md:text-3xl font-bold text-[#1E1612] mt-1 md:mt-2 tracking-tight">
            {totalSKUs}
          </h2>
        </div>

        <div className="bg-white rounded-[20px] md:rounded-[24px] shadow-sm border border-[#F0E6D8] p-4 md:p-6">
          <p className="text-gray-400 font-medium text-xs md:text-sm tracking-wide">
            Low Stock
          </p>
          <h2 className="text-xl md:text-3xl font-bold text-[#D4A24C] mt-1 md:mt-2 tracking-tight">
            {lowStock}
          </h2>
        </div>

        <div className="bg-white rounded-[20px] md:rounded-[24px] shadow-sm border border-[#F0E6D8] p-4 md:p-6">
          <p className="text-gray-400 font-medium text-xs md:text-sm tracking-wide">
            Out of Stock
          </p>
          <h2 className="text-xl md:text-3xl font-bold text-red-500 mt-1 md:mt-2 tracking-tight">
            {outOfStock}
          </h2>
        </div>

        <div className="bg-white rounded-[20px] md:rounded-[24px] shadow-sm border border-[#F0E6D8] p-4 md:p-6">
          <p className="text-gray-400 font-medium text-xs md:text-sm tracking-wide">
            Inventory Value
          </p>
          <h2 className="text-xl md:text-3xl font-bold text-[#8B3A2A] mt-1 md:mt-2 tracking-tight">
            ₹{inventoryValue}
          </h2>
        </div>

      </div>

      {/* Inventory Table Container */}
      <div className="bg-white rounded-[20px] md:rounded-[24px] shadow-sm border border-[#F0E6D8] overflow-hidden">

        <div className="p-4 md:p-5 border-b border-[#F0E6D8] bg-[#FBF7F2]/30">
          <h2
            className="text-lg md:text-xl font-bold text-[#1E1612]"
            style={{ fontFamily: "Playfair Display" }}
          >
            Inventory Overview
          </h2>
        </div>

        {/* Responsive Table Wrap - టాబ్స్ లో అక్షరాలు విరిగిపోకుండా సైడ్ స్క్రోలింగ్ అవుతుంది */}
        <div className="overflow-x-auto w-full">

          <table className="w-full min-w-[650px] border-collapse">

            <thead className="bg-[#FBF7F2]/70 text-gray-500 font-semibold text-xs uppercase tracking-wider border-b border-[#F0E6D8]">
              <tr>
                <th className="text-left p-3.5 pl-5">SKU</th>
                <th className="text-left p-3.5">Item Name</th>
                <th className="text-left p-3.5">On Hand</th>
                <th className="text-left p-3.5">Reorder Point</th>
                <th className="text-left p-3.5">Status</th>
                <th className="text-right p-3.5 pr-6">Action</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-[#F0E6D8] text-sm">
              {inventoryData.map((item, i) => {
                const status =
                  item.onHand === 0
                    ? "Out of Stock"
                    : item.onHand <= item.reorderAt
                    ? "Low Stock"
                    : "In Stock";

                return (
                  <tr
                    key={item.sku || i}
                    className="hover:bg-[#FBF7F2]/20 transition"
                  >
                    <td className="p-3.5 pl-5 font-mono text-xs font-semibold text-[#1E1612]">
                      {item.sku}
                    </td>

                    <td className="p-3.5 font-semibold text-gray-700">
                      {item.item}
                    </td>

                    <td className="p-3.5 text-gray-600 font-medium">
                      {item.onHand}
                    </td>

                    <td className="p-3.5 text-gray-500">
                      {item.reorderAt}
                    </td>

                    <td className="p-3.5">
                      <span
                        className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                          status === "Out of Stock"
                            ? "bg-red-50 text-red-600"
                            : status === "Low Stock"
                            ? "bg-yellow-50 text-yellow-700"
                            : "bg-green-50 text-green-700"
                        }`}
                      >
                        {status}
                      </span>
                    </td>

                    <td className="p-3.5 text-right pr-6">
                      <button
                        onClick={() => handleRestock(item.sku)}
                        className="bg-[#8B3A2A] text-white px-3.5 py-1.5 rounded-xl hover:bg-[#6D2D22] transition text-xs font-medium shadow-sm"
                      >
                        Restock
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>

          </table>

        </div>

      </div>

    </div>
  );
}