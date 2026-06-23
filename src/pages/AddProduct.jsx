import React, { useState } from "react";

const initialState = {
  title: "",
  category: "",
  subCategory: "",
  price: "",
  stock: "",
  sku: "",
  description: "",
  weight: "",
  material: "",
  originDistrict: "",
  images: [],
  publish: false,
};

export default function AddProduct() {
  const [form, setForm] = useState(initialState);
  const [previews, setPreviews] = useState([]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files);

    if ((form.images?.length || 0) + files.length > 8) {
      alert("You can upload maximum 8 images only");
      return;
    }

    const updatedImages = [...(form.images || []), ...files];
    setForm({ ...form, images: updatedImages });

    // Revoke old preview URLs to prevent memory leaks
    previews.forEach((url) => URL.revokeObjectURL(url));

    const previewUrls = updatedImages.map((file) =>
      URL.createObjectURL(file)
    );

    setPreviews(previewUrls);
  };

  const removeImage = (index) => {
    const updatedImages = (form.images || []).filter((_, i) => i !== index);

    setForm({
      ...form,
      images: updatedImages,
    });

    // Revoke old preview URLs to prevent memory leaks
    previews.forEach((url) => URL.revokeObjectURL(url));

    const previewUrls = updatedImages.map((file) =>
      URL.createObjectURL(file)
    );

    setPreviews(previewUrls);
  };

  const handleSaveDraft = () => {
    console.log("Draft:", form);
    alert("Draft Saved Successfully");
  };

  const handlePublish = () => {
    if (!form.title || !form.price || !form.category) {
      alert("Title, Price and Category are required");
      return;
    }

    console.log("Published:", {
      ...form,
      publish: true,
    });

    alert("Product Published Successfully");
  };

  const generateAI = () => {
    alert("✨ AI feature not connected yet");
  };

  return (
    <div className="w-full max-w-4xl mx-auto px-1 sm:px-4 space-y-6">
      
      {/* Main Form Card Container */}
      <div className="bg-white rounded-[20px] md:rounded-[24px] shadow-sm border border-[#F0E6D8] p-4 md:p-8">

        {/* Header Section */}
        <div className="mb-6">
          <h1
            className="text-2xl md:text-4xl font-bold text-[#8B3A2A]"
            style={{ fontFamily: "Playfair Display, serif" }}
          >
            Add Product
          </h1>
          <p className="text-xs md:text-sm text-gray-500 mt-0.5">Create and list a new traditional product.</p>
        </div>

        {/* Product Title Input */}
        <div className="mb-4 md:mb-5">
          <label className="block mb-1.5 text-sm font-medium text-[#1E1612]">
            Product Title *
          </label>
          <input
            name="title"
            value={form.title}
            onChange={handleChange}
            placeholder="Enter product title"
            className="w-full border border-[#F0E6D8] px-4 py-2.5 md:py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#D4A24C] text-sm md:text-base"
          />
        </div>

        {/* Category & Sub-Category Fields */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4 md:mb-5">
          <div>
            <label className="block mb-1.5 text-sm font-medium text-[#1E1612]">
              Category *
            </label>
            <input
              name="category"
              value={form.category}
              onChange={handleChange}
              placeholder="Category"
              className="w-full border border-[#F0E6D8] px-4 py-2.5 md:py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#D4A24C] text-sm md:text-base"
            />
          </div>

          <div>
            <label className="block mb-1.5 text-sm font-medium text-[#1E1612]">
              Sub Category
            </label>
            <input
              name="subCategory"
              value={form.subCategory}
              onChange={handleChange}
              placeholder="Sub Category"
              className="w-full border border-[#F0E6D8] px-4 py-2.5 md:py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#D4A24C] text-sm md:text-base"
            />
          </div>
        </div>

        {/* Pricing & Inventory Fields */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4 md:mb-5">
          <div>
            <label className="block mb-1.5 text-sm font-medium text-[#1E1612]">Price *</label>
            <input
              name="price"
              type="number"
              value={form.price}
              onChange={handleChange}
              placeholder="₹ Price"
              className="w-full border border-[#F0E6D8] px-4 py-2.5 md:py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#D4A24C] text-sm md:text-base"
            />
          </div>

          <div>
            <label className="block mb-1.5 text-sm font-medium text-[#1E1612]">Stock Quantity</label>
            <input
              name="stock"
              type="number"
              value={form.stock}
              onChange={handleChange}
              placeholder="Stock Quantity"
              className="w-full border border-[#F0E6D8] px-4 py-2.5 md:py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#D4A24C] text-sm md:text-base"
            />
          </div>

          <div>
            <label className="block mb-1.5 text-sm font-medium text-[#1E1612]">SKU</label>
            <input
              name="sku"
              value={form.sku}
              onChange={handleChange}
              placeholder="SKU"
              className="w-full border border-[#F0E6D8] px-4 py-2.5 md:py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#D4A24C] text-sm md:text-base"
            />
          </div>
        </div>

        {/* Description Field */}
        <div className="mb-4 md:mb-5">
          <label className="block mb-1.5 text-sm font-medium text-[#1E1612]">
            Description
          </label>
          <textarea
            name="description"
            value={form.description}
            onChange={handleChange}
            rows={4}
            placeholder="Enter product description"
            className="w-full border border-[#F0E6D8] px-4 py-2.5 md:py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#D4A24C] text-sm md:text-base"
          />
        </div>

        {/* Physical Attributes & Origin Details */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
          <div>
            <label className="block mb-1.5 text-sm font-medium text-[#1E1612]">Weight (g)</label>
            <input
              name="weight"
              value={form.weight}
              onChange={handleChange}
              placeholder="Weight (g)"
              className="w-full border border-[#F0E6D8] px-4 py-2.5 md:py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#D4A24C] text-sm md:text-base"
            />
          </div>

          <div>
            <label className="block mb-1.5 text-sm font-medium text-[#1E1612]">Material</label>
            <input
              name="material"
              value={form.material}
              onChange={handleChange}
              placeholder="Material"
              className="w-full border border-[#F0E6D8] px-4 py-2.5 md:py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#D4A24C] text-sm md:text-base"
            />
          </div>

          <div>
            <label className="block mb-1.5 text-sm font-medium text-[#1E1612]">Origin District</label>
            <input
              name="originDistrict"
              value={form.originDistrict}
              onChange={handleChange}
              placeholder="Origin District"
              className="w-full border border-[#F0E6D8] px-4 py-2.5 md:py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#D4A24C] text-sm md:text-base"
            />
          </div>
        </div>

        {/* Image Management Area */}
        <div className="mb-6 border-t border-[#F0E6D8] pt-5">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 mb-4">
            <div>
              <h3 className="font-semibold text-sm md:text-base text-[#1E1612]">
                Product Images
              </h3>
              <p className="text-xs text-gray-400">Maximum 8 images allowed</p>
            </div>

            <label className="w-full sm:w-auto bg-[#8B3A2A] text-white px-4 py-2.5 rounded-xl cursor-pointer hover:bg-[#6D2D22] transition text-sm font-medium text-center shadow-sm">
              Upload Images
              <input
                type="file"
                multiple
                accept="image/*"
                onChange={handleImageUpload}
                className="hidden"
              />
            </label>
          </div>

          {/* Image Previews Display Grid */}
          <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 gap-3">
            {previews.map((img, idx) => (
              <div key={idx} className="relative aspect-square w-full">
                <img
                  src={img}
                  alt="preview"
                  className="w-full h-full object-cover rounded-xl border border-[#F0E6D8]"
                />
                <button
                  type="button"
                  onClick={() => removeImage(idx)}
                  className="absolute -top-1.5 -right-1.5 bg-red-500 text-white w-5 h-5 rounded-full flex items-center justify-center text-xs shadow-md font-bold hover:bg-red-600 transition"
                >
                  ×
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Action Button Controls */}
        <div className="flex flex-col sm:flex-row gap-3 border-t border-[#F0E6D8] pt-5">
          <button
            onClick={handlePublish}
            className="w-full sm:flex-1 order-1 sm:order-2 px-6 py-3 bg-[#8B3A2A] text-white rounded-xl hover:bg-[#6D2D22] transition font-medium text-sm md:text-base text-center shadow-sm"
          >
            Publish Product
          </button>
          
          <button
            onClick={handleSaveDraft}
            className="w-full sm:flex-1 order-2 sm:order-1 px-6 py-3 border border-[#8B3A2A] text-[#8B3A2A] bg-white rounded-xl hover:bg-[#FBF7F2] transition font-medium text-sm md:text-base text-center"
          >
            Save Draft
          </button>

          <button
            onClick={generateAI}
            className="w-full sm:w-auto order-3 px-6 py-3 bg-[#D4A24C] text-white rounded-xl hover:opacity-90 transition font-medium text-sm md:text-base text-center shadow-sm"
          >
            ✨ AI Generate
          </button>
        </div>

      </div>
    </div>
  );
}