import React from "react"



const Section4 = ({heading1}) => {
    return (
        <div className="m-10 flex justify-center">
  <div className="flex flex-col lg:flex-row items-center justify-center w-full lg:w-[90%] gap-6">

    <div className="bg-white text-justify flex flex-col items-center justify-center w-full lg:w-1/2 py-10">
      <h2 className="font-extrabold text-3xl m-5 text-left w-full">{heading1}</h2>
      <div className="flex w-full justify-center">
        <img src="/images/Image.png" alt="Logo" className="w-full object-cover max-w-2xl" />
      </div>
      <div className="text-justify m-0 w-full max-w-2xl">
        <p className="text-[#7306e0] font-bold m-5">emmanuelijet • 1 Jan 2025</p>
        <p className="font-semibold m-5">Title of the post</p>
        <p className="font-light m-5">A brief, engaging summary of the post.</p>
        <img src="/images/Categories.png" alt="Logo" className="m-5" />
      </div>
    </div>

    <div className="bg-white text-justify flex flex-col items-center justify-center w-full lg:w-1/2 py-10">
      <button className="border-2 border-[#7306e0] text-[#7306e0] py-2 px-5 rounded-full m-5 ">view all articles</button>
      <div className="flex w-full justify-center">
        <img src="/images/Image.png" alt="Logo" className="w-full object-cover max-w-2xl" />
      </div>
      <div className="text-justify m-0 w-full max-w-2xl">
        <p className="text-[#7306e0] font-bold m-5">emmanuelijet • 1 Jan 2025</p>
        <p className="font-semibold m-5">Title of the post</p>
        <p className="font-light m-5">A brief, engaging summary of the post.</p>
        <img src="/images/Categories.png" alt="Logo" className="m-5" />
      </div>
    </div>

  </div>
</div>

    );
};

export default Section4;