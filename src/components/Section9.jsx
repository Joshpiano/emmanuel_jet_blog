import React from "react";

const ArticleSection = () => {
    return (
        <div className="m-10">
  <div className=" flex flex-col md:flex-row items-center justify-center gap-2 md:gap-12">
    
    
    <div className="p-6 md:p-10">
    
      <h1 className="text-6xl pb-3 font-bold bg-gradient-to-r from-[#9044db] to-[#e68c05] bg-clip-text text-transparent">
        Explore by Tags
      </h1>
    </div>

    
    <div className="p-6 pt-30 max-w-xl">
      <p className="text-gray-800 text-justify">
       Looking for something specific? The tags below represent the granular topics, technologies, and concepts I discuss. Select a tag to see all related posts.
      </p>
    </div>

  </div>
</div>

    );
};

export default ArticleSection;
