import React from "react";

const Section5 = () => {
    return (
       <div className="relative w-full">
  {/* Background Image */}
  <img
    src="/images/5.png"
    alt="Logo"
    className="w-full h-auto block"
  />

  {/* Overlay Content */}
  <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
    <h2 className="text-white text-5xl font-bold mb-4">
      Can't Find an Answer? <span className="block">Ask J2.</span>
    </h2>
    <p className="text-white text-2xl max-w-2xl mb-6">
      My AI assistant, J2, has been trained on my articles and projects. If you have a specific
      question or want a summary of a topic I've covered, J2 can provide instant answers and point
      you to the right resources.
    </p>
    <button className="bg-gradient-to-r from-[#9044db] to-[#e68c05] rounded-full px-6 py-3 text-white uppercase font-semibold">
      Chat with J2
    </button>
  </div>
</div>

    );
};

export default Section5;