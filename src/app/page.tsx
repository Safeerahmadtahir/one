"use client";
import React from "react";

const Home: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 text-center p-6">
      <h1 className="text-4xl font-bold text-blue-600 mb-4">Home Page</h1>
      <p className="text-gray-700 mb-6">
        Hunza Valley, located in the Gilgit-Baltistan region of Pakistan, is a breathtaking paradise surrounded by majestic snow-capped peaks, lush green terraces, and crystal-clear rivers. Known for its stunning landscapes and rich culture, the valley attracts travelers from around the world seeking peace and natural beauty. The warm hospitality of the Hunza people, combined with its ancient forts, vibrant traditions, and scenic spots like Karimabad and Attabad Lake, make it one of the most enchanting destinations in the world.

      </p>
      <img
        src="/d.jpg"
        alt="Hero"
        className="w-80 h-60 object-cover rounded-xl shadow"
      />
    </div>
  );
};

export default Home;
