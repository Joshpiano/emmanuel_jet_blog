import React from "react";
// import myImg from "../public/Image.png"

const Section3 = () => {
    return (
       <div className="m-20 flex justify-center items-center">
  <div className="flex flex-col lg:flex-row items-start justify-center w-[90%">

    <div className="bg-white text-justify flex flex-col items-start justify-center w-full lg:w-1/2 py-10">
      <h2 className="font-extrabold text-3xl m-5 text-left">Featured Insights</h2>
      <div className="flex  w-full">
        <img src="/images/Image.png" alt="Logo" className="w-full max-w-md object-cover" />
      </div>
      <div className="text-justify m-0 w-full max-w-md">
        <p className="text-[#7306e0] font-bold m-5">emmanuelijet • 1 Jan 2025</p>
        <p className="font-semibold m-5">Title of the post</p>
        <p className="font-light m-5">A brief, engaging summary of the post.</p>
        <img src="/images/Categories.png" alt="Logo" className="m-5" />
      </div>
    </div>

    <div className="flex flex-col  w-full lg:w-1/2">

      <div className="flex flex-col sm:flex-row items-center justify-center bg-white p-4">
        <div className="w-full sm:w-1/2 flex justify-center">
          <img src="/images/Image (1).png" alt="Logo" className="w-full max-w-md object-cover" />
        </div>
        <div className="text-justify w-full sm:w-1/2">
          <p className="text-[#7306e0] font-bold m-5">emmanuelijet • 1 Jan 2025</p>
          <p className="font-semibold m-5">Title of the post</p>
          <p className="font-light m-5">A brief, engaging summary of the post.</p>
          <img src="/images/Categories.png" alt="Logo" className="m-5" />
        </div>
      </div>

      <div className="flex flex-col sm:flex-row items-center justify-center bg-white p-4">
        <div className="w-full sm:w-1/2 flex justify-center">
          <img src="/images/Image (2).png" alt="Logo" className="w-full max-w-md object-cover" />
        </div>
        <div className="text-justify w-full sm:w-1/2">
          <p className="text-[#7306e0] font-bold m-5">emmanuelijet • 1 Jan 2025</p>
          <p className="font-semibold m-5">Title of the post</p>
          <p className="font-light m-5">A brief, engaging summary of the post.</p>
          <img src="/images/Categories.png" alt="Logo" className="m-5" />
        </div>
      </div>

    </div>
  </div>
</div>




    );
};

export default Section3;
