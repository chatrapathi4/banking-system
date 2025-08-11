import React from "react";
import { useNavigate } from "react-router-dom";

export default function OpeningPage() {
  const navigate = useNavigate();

  const handleLogin = () => {
    navigate("/login");
  };

  return (
    <div className="font-sans">
      {/* Top Bar */}
      <div className="bg-[#0f3d91] text-white flex justify-between items-center px-4 py-2">
        <div className="flex items-center space-x-2">
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/6/69/HDFC_Bank_Logo.svg"
            alt="HDFC Logo"
            className="h-8"
          />
          <span className="font-semibold">DBMS BANK</span>
        </div>
        <div className="flex space-x-4 text-sm">
          <a href="#">Personal</a>
          <a href="#">NRI</a>
          <a href="#">SME</a>
          <a href="#">Wholesale</a>
          <a href="#">Agri</a>
          <a href="#">Locate us</a>
          <a href="#">Blog</a>
        </div>
      </div>

      {/* Search and Login */}
      <div className="flex justify-between items-center border-b px-6 py-4 bg-white">
        <span className="text-gray-600">Welcome!</span>
        <div className="flex items-center space-x-2">
          <input
            type="text"
            placeholder="What are you looking for..."
            className="border rounded px-3 py-1"
          />
          <button
            onClick={handleLogin}
            className="bg-[#0f3d91] text-white px-4 py-1 rounded"
          >
            LOGIN
          </button>
        </div>
      </div>

      {/* Banner */}
      <div className="flex bg-gray-100 px-6 py-6">
        <div className="flex-1 bg-white shadow rounded p-6 flex items-center">
          <div>
            <h2 className="text-xl font-bold text-[#0f3d91]">
              Azaadi from High EMIs
            </h2>
            <p className="text-red-600 font-semibold">
              Now at Even Lower Interest Rate
            </p>
            <p className="text-sm text-gray-500">
              Offer valid till 16th August 2025
            </p>
            <button className="bg-red-600 text-white mt-4 px-4 py-2 rounded">
              Check offer
            </button>
          </div>
          <img
            src="https://via.placeholder.com/200"
            alt="Offer"
            className="ml-auto"
          />
        </div>
        <div className="ml-4 w-64 bg-white shadow rounded p-4">
          <h3 className="font-bold">Personal Banking Services</h3>
          <select className="border w-full p-2 mt-2">
            <option>Select Product Type</option>
          </select>
          <select className="border w-full p-2 mt-2">
            <option>Select Product</option>
          </select>
          <button className="bg-gray-300 text-gray-700 w-full mt-2 py-2 rounded">
            APPLY ONLINE
          </button>
        </div>
      </div>

      {/* Menu */}
      <div className="bg-[#0f3d91] text-white flex justify-around py-4">
        <p>HOME</p>
        <p>PAY</p>
        <p>SAVE</p>
        <p>INVEST</p>
        <p>BORROW</p>
        <p>INSURE</p>
        <p>OFFERS</p>
      </div>
    </div>
  );
}
