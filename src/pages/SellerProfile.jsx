import React, { useRef, useState } from "react";

export default function SellerProfile() {
  const profileRef = useRef(null);
  const aadharRef = useRef(null);
  const panRef = useRef(null);

  const [profileImg, setProfileImg] = useState(null);
  const [aadharImg, setAadharImg] = useState(null);
  const [panImg, setPanImg] = useState(null);

  const [form, setForm] = useState({
    shopName: "",
    phone: "",
    state: "",
    district: "",
    area: "",
    payout: "",
    gstin: "",
    bio: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleImage = (e, type) => {
    const file = e.target.files[0];
    if (!file) return;

    const url = URL.createObjectURL(file);

    // మెమరీ లీక్ అవ్వకుండా పాత ప్రివ్యూ URLని క్లీన్ (Revoke) చేస్తున్నాం
    if (type === "profile") {
      if (profileImg) URL.revokeObjectURL(profileImg);
      setProfileImg(url);
    }
    if (type === "aadhar") {
      if (aadharImg) URL.revokeObjectURL(aadharImg);
      setAadharImg(url);
    }
    if (type === "pan") {
      if (panImg) URL.revokeObjectURL(panImg);
      setPanImg(url);
    }
  };

  const saveProfile = () => {
    console.log({ form, profileImg, aadharImg, panImg });
    alert("Profile saved successfully");
  };

  const requestVerification = () => {
    alert("Verification request sent");
  };

  const Card = ({ children }) => (
    <div className="bg-white border border-[#F0E6D8] rounded-[24px] p-5 md:p-6 shadow-sm hover:shadow-md transition">
      {children}
    </div>
  );

  const Label = ({ children }) => (
    <label className="block text-xs uppercase font-bold tracking-wider text-[#4B5563] mb-1.5">
      {children}
    </label>
  );

  return (
    <div className="min-h-screen bg-[#FBF7F2] text-[#1E1612] p-4 md:p-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 max-w-6xl mx-auto items-start">
        
        {/* LEFT SIDE (Media & Verification) */}
        <div className="space-y-6">
          
          {/* PROFILE CARD */}
          <Card>
            <div className="flex flex-col items-center text-center py-2">
              <div
                onClick={() => profileRef.current.click()}
                className="w-24 h-24 rounded-full border-2 border-dashed border-[#F0E6D8] flex items-center justify-center cursor-pointer bg-[#FBF7F2] hover:border-[#D4A24C] overflow-hidden transition group"
              >
                {profileImg ? (
                  <img src={profileImg} alt="Profile" className="w-full h-full object-cover" />
                ) : (
                  <span className="text-[#8B3A2A] text-2xl group-hover:scale-110 transition-transform">📷</span>
                )}
              </div>

              <input
                type="file"
                ref={profileRef}
                accept="image/*"
                onChange={(e) => handleImage(e, "profile")}
                className="hidden"
              />

              <p className="text-sm font-semibold text-[#1E1612] mt-3">Profile Photo</p>
              <p className="text-xs text-gray-400 mt-0.5">Click the circle to upload or change image</p>
            </div>
          </Card>

          {/* KYC CARD */}
          <Card>
            <h3 className="font-bold text-lg text-[#1E1612] mb-1" style={{ fontFamily: "Playfair Display" }}>
              KYC Verification
            </h3>
            <p className="text-xs text-gray-400 mb-4">Provide valid identity documents for store verification.</p>

            <div className="space-y-4">
              {/* Aadhaar Upload */}
              <div className="space-y-1.5">
                <Label>Aadhaar Card Photo</Label>
                <div
                  onClick={() => aadharRef.current.click()}
                  className="border border-dashed border-[#F0E6D8] p-4 rounded-xl text-center cursor-pointer bg-[#FBF7F2] hover:border-[#D4A24C] min-h-[112px] flex items-center justify-center transition"
                >
                  {aadharImg ? (
                    <img src={aadharImg} alt="Aadhaar preview" className="h-24 w-full object-contain rounded" />
                  ) : (
                    <span className="text-xs text-gray-500 font-medium">📤 Upload Aadhaar Front Document</span>
                  )}
                </div>
                <input
                  type="file"
                  ref={aadharRef}
                  accept="image/*"
                  onChange={(e) => handleImage(e, "aadhar")}
                  className="hidden"
                />
              </div>

              {/* PAN Upload */}
              <div className="space-y-1.5">
                <Label>PAN Card Photo</Label>
                <div
                  onClick={() => panRef.current.click()}
                  className="border border-dashed border-[#F0E6D8] p-4 rounded-xl text-center cursor-pointer bg-[#FBF7F2] hover:border-[#D4A24C] min-h-[112px] flex items-center justify-center transition"
                >
                  {panImg ? (
                    <img src={panImg} alt="PAN preview" className="h-24 w-full object-contain rounded" />
                  ) : (
                    <span className="text-xs text-gray-500 font-medium">📤 Upload PAN Card Document</span>
                  )}
                </div>
                <input
                  type="file"
                  ref={panRef}
                  accept="image/*"
                  onChange={(e) => handleImage(e, "pan")}
                  className="hidden"
                />
              </div>
            </div>
          </Card>

        </div>

        {/* RIGHT SIDE (Details Form) */}
        <div className="space-y-6">
          
          {/* IDENTITY */}
          <Card>
            <h3 className="font-bold text-lg text-[#1E1612] mb-4" style={{ fontFamily: "Playfair Display" }}>
              Store Identity
            </h3>

            <div className="space-y-3.5">
              <div>
                <Label>Shop Name</Label>
                <input
                  type="text"
                  name="shopName"
                  value={form.shopName}
                  onChange={handleChange}
                  placeholder="e.g., Kalakriti Handicrafts"
                  className="w-full border border-[#F0E6D8] rounded-xl p-2.5 text-sm focus:border-[#D4A24C] focus:ring-2 focus:ring-[#D4A24C]/20 outline-none transition"
                />
              </div>

              <div>
                <Label>Phone Number</Label>
                <input
                  type="tel"
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="10-digit mobile number"
                  className="w-full border border-[#F0E6D8] rounded-xl p-2.5 text-sm focus:border-[#D4A24C] focus:ring-2 focus:ring-[#D4A24C]/20 outline-none transition"
                />
              </div>

              <div>
                <Label>About Your Craft</Label>
                <textarea
                  name="bio"
                  value={form.bio}
                  onChange={handleChange}
                  placeholder="Tell customers about your tradition, workshop, or expertise..."
                  className="w-full border border-[#F0E6D8] rounded-xl p-2.5 text-sm h-24 focus:border-[#D4A24C] focus:ring-2 focus:ring-[#D4A24C]/20 outline-none transition resize-none"
                />
              </div>
            </div>
          </Card>

          {/* LOCATION */}
          <Card>
            <h3 className="font-bold text-lg text-[#1E1612] mb-4" style={{ fontFamily: "Playfair Display" }}>
              Location Details
            </h3>

            <div className="space-y-3.5">
              <div>
                <Label>State</Label>
                <input
                  type="text"
                  name="state"
                  value={form.state}
                  onChange={handleChange}
                  placeholder="State name"
                  className="w-full border border-[#F0E6D8] rounded-xl p-2.5 text-sm focus:border-[#D4A24C] outline-none transition"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <Label>District</Label>
                  <input
                    type="text"
                    name="district"
                    value={form.district}
                    onChange={handleChange}
                    placeholder="District"
                    className="w-full border border-[#F0E6D8] rounded-xl p-2.5 text-sm focus:border-[#D4A24C] outline-none transition"
                  />
                </div>

                <div>
                  <Label>Area / Block</Label>
                  <input
                    type="text"
                    name="area"
                    value={form.area}
                    onChange={handleChange}
                    placeholder="Town, village, or area"
                    className="w-full border border-[#F0E6D8] rounded-xl p-2.5 text-sm focus:border-[#D4A24C] outline-none transition"
                  />
                </div>
              </div>
            </div>
          </Card>

          {/* PAYOUT */}
          <Card>
            <h3 className="font-bold text-lg text-[#1E1612] mb-4" style={{ fontFamily: "Playfair Display" }}>
              Payout Details
            </h3>
            <div>
              <Label>Bank Account or UPI ID</Label>
              <input
                type="text"
                name="payout"
                value={form.payout}
                onChange={handleChange}
                placeholder="Account No + IFSC or name@upi"
                className="w-full border border-[#F0E6D8] rounded-xl p-2.5 text-sm focus:border-[#D4A24C] outline-none transition"
              />
            </div>
          </Card>

          {/* BUSINESS */}
          <Card>
            <h3 className="font-bold text-lg text-[#1E1612] mb-4" style={{ fontFamily: "Playfair Display" }}>
              Business (Optional)
            </h3>
            <div>
              <Label>GSTIN</Label>
              <input
                type="text"
                name="gstin"
                value={form.gstin}
                onChange={handleChange}
                placeholder="22AAAAA0000A1Z5"
                className="w-full border border-[#F0E6D8] rounded-xl p-2.5 text-sm focus:border-[#D4A24C] outline-none transition font-mono uppercase"
              />
            </div>
          </Card>

          {/* ACTIONS */}
          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <button
              onClick={saveProfile}
              className="w-full sm:w-auto px-6 py-2.5 border border-[#8B3A2A] text-[#8B3A2A] rounded-xl font-bold hover:bg-[#8B3A2A] hover:text-white transition text-sm text-center"
            >
              Save Changes
            </button>

            <button
              onClick={requestVerification}
              className="w-full sm:flex-1 px-6 py-2.5 bg-[#8B3A2A] text-white rounded-xl font-bold hover:bg-[#6D2D22] transition text-sm shadow-sm text-center"
            >
              Request Verification
            </button>
          </div>

        </div>

      </div>
    </div>
  );
}