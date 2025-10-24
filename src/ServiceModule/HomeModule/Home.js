import React from "react";
import Carousel from "./Homepages/Carousel";

import Video from "../../Videos/MirchiVideo.mp4"
import image1 from "../../assets/WhatsApp Image 2025-10-14 at 12.43.30 PM (1).jpeg"
import image2 from "../../assets/WhatsApp Image 2025-10-14 at 12.43.30 PM (4).jpeg"
import image3 from "../../assets/WhatsApp Image 2025-10-14 at 12.43.55 PM (2).jpeg"
import image4 from "../../assets/WhatsApp Image 2025-10-14 at 12.43.55 PM.jpeg"

function Home() {
  const slides = [
    {
      id: 1,
      type: "video",
      src: Video,
      title: "Red Chilli Powder(Mirchi)",
      caption: "Making red chilli powder packets"
    },
    {
      id: 2,
      type: "image",
      src: image1,
      title: "Turmeric Powder (Pasupu)",
      caption: "Fresh products added every week."
    },
    {
      id: 3,
      type: "image",
      src: image2,
      title: "Best Seller",
      caption: "Loved by thousands of customers."
    },
    {
      id: 4,
      type: "image",
      // poster shown in placeholder before clicking
      poster: "",
      // example: mp4 or youtube URL. IMPORTANT: we won't render video until user clicks.
      src: image3,
      title: "Product Walkthrough",
      caption: "Watch this short demo (tap play to load)."
    },
    {
      id: 5,
      type: "image",
      src: image4,
      title: "Limited Offer",
      caption: "Grab it before it’s gone."
    }
  ];
 console.log (Video, "Video")
  return (
    <div style={{ padding: 24 }}>
      <h1 style={{ textAlign: "center", marginBottom: 20 }}>Manufacturing Products For Sell </h1>
      <Carousel slides={slides} autoplay={true} />
      <div className="relative w-full h-screen">
  {/* Background Image */}
  <img
    src={image1}// Replace with your image path
    alt="Indian Spices"
    className="imageofIndianSpices"  />
  
  {/* Overlay */}
  <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
    <div className="text-center text-white px-6">
      <h1 className="text-4xl md:text-5xl font-extrabold mb-4 drop-shadow-lg">
        Fresh & Authentic Indian Spices
      </h1>
      <p className="text-lg md:text-xl mb-6 opacity-90">
        Bring the taste of tradition and flavor to your kitchen
      </p>
      <button className="px-6 py-3 border border-white rounded-lg hover:bg-white hover:text-black transition">
        Shop Now
      </button>
    </div>
  </div>
</div>

    </div>
  );
}

export default Home;
