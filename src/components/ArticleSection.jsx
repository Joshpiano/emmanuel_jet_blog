import React from "react";

const ArticleSection = () => {
    return (
        <div className="m-10">
  <div className=" flex flex-col md:flex-row items-center justify-center gap-2 md:gap-12">
    
    
    <div className="p-6 md:p-10">
    
      <h1 className="text-6xl pb-3 font-bold bg-gradient-to-r from-[#9044db] to-[#e68c05] bg-clip-text text-transparent">
       All Articles
      </h1>
    </div>

    
    <div className="p-6 pt-30 max-w-xl">
      <p className="text-gray-800 text-justify">
       Here you can find a complete list of every article I've written, from the most recent to the very first. Dive in and explore the archive.
      </p>
    </div>

  </div>
</div>

    );
};

export default ArticleSection ;
