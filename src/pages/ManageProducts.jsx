import React, { useState } from "react";

const dummyProducts = [
  {
    id: 1,
    image: "https://placehold.co/50", 
    name: "Dokra Elephant",
    category: "Handicraft",
    stock: 12,
    price: 499,
    status: "Active",
    sku: "DKR-001",
  },
  {
    id: 2,
    image: "https://placehold.co/50",
    name: "Brass Lamp",
    category: "Decor",
    stock: 0,
    price: 799,
    status: "Inactive",
    sku: "BRL-002",
  },
];

export default function ManageProducts() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");

  const filteredProducts = dummyProducts.filter((p) => {
    const matchesSearch =
      p?.name?.toLowerCase().includes(search.toLowerCase()) ||
      p?.sku?.toLowerCase().includes(search.toLowerCase());

    const matchesFilter =
      filter === "all"
        ? true
        : filter === "active"
        ? p?.status === "Active"
        : filter === "inactive"
        ? p?.status === "Inactive"
        : true;

    return matchesSearch && matchesFilter;
  });

  return (
    <div className="w-full max-w-7xl mx-auto px-1 sm:px-4 space-y-4 md:space-y-6">
      
      {/* Title - రెస్పాన్సివ్ ప్యాడింగ్ మరియు సైజింగ్ */}
      <div>
        <h1
          className="text-2xl md:text-4xl font-bold text-[#8B3A2A]"
          style={{ fontFamily: "Playfair Display" }}
        >
          Manage Products
        </h1>
        <p className="text-xs md:text-sm text-gray-500 mt-0.5">Manage, filter, and update your product inventory.</p>
      </div>

      {/* Top Bar - మొబైల్, టాబ్లెట్ అండ్ ల్యాప్‌టాప్ ఫ్రెండ్లీ లేఅవుట్ */}
      <div className="bg-white rounded-[20px] md:rounded-[24px] shadow-sm border border-[#F0E6D8] p-4 md:p-5">
        <div className="flex flex-col md:flex-row gap-3 md:gap-4 justify-between items-stretch md:items-center">
          
          {/* Search Box - టాబ్లెట్లలో కూడా సరైన స్పేస్ తీసుకుంటుంది */}
          <div className="w-full md:max-w-md">
            <input
              type="text"
              placeholder="Search by Product Name or SKU"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="border border-[#F0E6D8] px-4 py-2.5 md:py-3 rounded-xl w-full focus:outline-none focus:ring-2 focus:ring-[#D4A24C] text-sm"
            />
          </div>

          {/* Filters & Action Buttons - మొబైల్/టాబ్లెట్ లో సమానంగా డివైడ్ అవుతాయి */}
          <div className="flex gap-2 sm:gap-3 w-full md:w-auto">
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="border border-[#F0E6D8] px-2.5 sm:px-4 py-2.5 md:py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#D4A24C] text-sm flex-1 md:flex-none bg-white font-medium text-gray-700 cursor-pointer"
            >
              <option value="all">All Status</option>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </select>

            <button
              onClick={() => alert("Navigate to Add Product")}
              className="bg-[#8B3A2A] text-white px-4 sm:px-5 py-2.5 md:py-3 rounded-xl hover:bg-[#6D2D22] transition font-medium text-sm flex-1 md:flex-none whitespace-nowrap shadow-sm text-center"
            >
              + Add Product
            </button>
          </div>

        </div>
      </div>

      {/* Product List Table Card */}
      <div className="bg-white rounded-[20px] md:rounded-[24px] shadow-sm border border-[#F0E6D8] overflow-hidden">
        
        <div className="p-4 md:p-5 border-b border-[#F0E6D8] bg-[#FBF7F2]/30">
          <h2
            className="text-lg md:text-xl font-bold text-[#1E1612]"
            style={{ fontFamily: "Playfair Display" }}
          >
            Product List
          </h2>
        </div>

        {/* Responsive Table Wrapper - min-w అడ్జస్ట్ చేయడం ద్వారా టాబ్లెట్ లో బ్యూటిఫుల్ గా ఉంటుంది */}
        <div className="overflow-x-auto w-full">
          <table className="w-full min-w-[800px] border-collapse">
            
            <thead className="bg-[#FBF7F2]/70 text-gray-500 font-semibold text-xs uppercase tracking-wider border-b border-[#F0E6D8]">
              <tr>
                <th className="p-3.5 text-left w-12">
                  <input type="checkbox" className="accent-[#8B3A2A] rounded cursor-pointer" />
                </th>
                <th className="p-3.5 text-left w-20">Image</th>
                <th className="p-3.5 text-left">Product Details</th>
                <th className="p-3.5 text-left">Category</th>
                <th className="p-3.5 text-left">Stock</th>
                <th className="p-3.5 text-left">Price</th>
                <th className="p-3.5 text-left">Status</th>
                <th className="p-3.5 text-right pr-6">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-[#F0E6D8] text-sm">
              {filteredProducts && filteredProducts.map((product) => (
                <tr
                  key={product?.id || Math.random()}
                  className="hover:bg-[#FBF7F2]/20 transition"
                >
                  <td className="p-3.5">
                    <input type="checkbox" className="accent-[#8B3A2A] rounded cursor-pointer" />
                  </td>

                  <td className="p-3.5">
                    <img
                      src={product?.image || "https://placehold.co/50"}
                      alt={product?.name || "Product"}
                      className="w-11 h-11 rounded-lg object-cover border border-[#F0E6D8]"
                    />
                  </td>

                  <td className="p-3.5">
                    <div className="font-semibold text-[#1E1612] hover:text-[#8B3A2A] transition cursor-pointer">
                      {product?.name || "No Name"}
                    </div>
                    <div className="text-xs text-gray-400 mt-0.5 font-mono">
                      {product?.sku || "N/A"}
                    </div>
                  </td>

                  <td className="p-3.5 text-gray-500 font-medium">
                    {product?.category || "General"}
                  </td>

                  <td className="p-3.5">
                    <span
                      className={`inline-flex items-center px-2 py-0.5 rounded-md text-xs font-semibold ${
                        (product?.stock || 0) > 0
                          ? "bg-green-50 text-green-700"
                          : "bg-red-50 text-red-600"
                      }`}
                    >
                      {(product?.stock ?? 0) > 0 ? `${product.stock} In Stock` : "Out of Stock"}
                    </span>
                  </td>

                  <td className="p-3.5 text-[#1E1612] font-semibold">
                    ₹{product?.price || 0}
                  </td>

                  <td className="p-3.5">
                    <span
                      className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                        product?.status === "Active"
                          ? "bg-green-100 text-green-800"
                          : "bg-gray-100 text-gray-600"
                      }`}
                    >
                      {product?.status || "Inactive"}
                    </span>
                  </td>

                  <td className="p-3.5 text-right pr-6">
                    <div className="flex gap-3 justify-end text-sm">
                      <button className="text-[#8B3A2A] font-semibold hover:text-[#6D2D22] transition">
                        Edit
                      </button>
                      <button className="text-red-500 font-semibold hover:text-red-700 transition">
                        Delete
                      </button>
                    </div>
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