import React from "react";
import { Link } from "react-router";

const NavBar = () => {
    return (
        <nav className="bg-[#E0C5FB] text-black px-2 md:px-6 py-0 md:py-3 justify-between flex items-center">
            <div>
                <img src="/public/images/Logo.png" alt="Logo" />
            </div>
            <div className="hidden md:flex text-black font-semibold bg-white rounded-full px-6 py-3 flex items-center space-x-8">
                <Link to="/">HOME</Link>
                <Link to="/categories">CATEGORIES</Link>
                <Link to="/tags">TAGS</Link>
                <Link to="/articles">ARTICLES</Link>
                <Link to="/en">EN</Link>
                

                <img src="public\images\Icon.png" alt="" />
                <img src="public/images/Frame 1.png" alt="" /> 
                <button className="bg-gradient-to-r rounded-full px-5 py-2 text-white from-[#9044db] to-[#e68c05]"><Link to="/signup">SIGN UP</Link></button>
            </div>
        </nav>
    );
};

export default NavBar;
