import { Routes, Route } from "react-router-dom";

import Layout from "./components/Layout";

import Login from "./pages/Login";
import Register from "./pages/Register";

import Dashboard from "./pages/Dashboard";
import AddProduct from "./pages/AddProduct";
import ManageProducts from "./pages/ManageProducts";
import Inventory from "./pages/Inventory";
import Earnings from "./pages/Earnings";
import OrderManagement from "./pages/OrderManagement";
import AIProductListing from "./pages/AIProductListing";
import SellerProfile from "./pages/SellerProfile";

function App() {
  return (
    <Routes>
      {/* Auth Pages (Layout లేకుండా విడిగా మొబైల్ & ల్యాప్‌టాప్‌లో ఓపెన్ అవుతాయి) */}
      <Route path="/" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* Seller Portal Pages (మనం అప్‌డేట్ చేసిన రెస్పాన్సివ్ లేఅవుట్ దీనికి అప్లై అవుతుంది) */}
      <Route element={<Layout />}>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/add-product" element={<AddProduct />} />
        <Route path="/manage-products" element={<ManageProducts />} />
        <Route path="/inventory" element={<Inventory />} />
        <Route path="/earnings" element={<Earnings />} />
        <Route path="/orders" element={<OrderManagement />} />
        <Route path="/ai-listing" element={<AIProductListing />} />
        <Route path="/profile" element={<SellerProfile />} />
      </Route>
    </Routes>
  );
}

export default App;