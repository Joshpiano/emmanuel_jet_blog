import React from 'react'

const Footer = () => {
    return (
        <div className='p-20 bg-[#D6D7E112]'>

            {/* TOP SECTION: CENTERED CONTENT */}
            <div className="flex flex-col lg:flex-row justify-center items-start gap-100">

                {/* LEFT — LOGO + SOCIAL ICONS */}
                <div className="flex flex-col items-start gap-4">
                    <img src="/public\images\emmanueljet-lockup-white 1.png" alt="logo" />

                    <div>
                        <img src="/public\images\Social Media.png" alt="social icons" />
                    </div>
                </div>

                {/* RIGHT — FORM (center-right but not far right) */}
                <div>
                    <form className="max-w-sm p-4 rounded-lg space-y-2">
                        <label htmlFor="email" className="block text-gray-800 font-medium">
                            Subscribe to our Newsletter
                        </label>

                        <div className="flex items-center space-x-2">
                            <input
                                type="email"
                                id="email"
                                placeholder="Enter your email address"
                                className="flex-grow px-3 py-2 border rounded-lg 
                    "
                            />

                            <button
                                type="submit"
                                className="px-3 py-2 bg-[#e68c05] text-white text-sm rounded-full
                     "
                            >
                                Subscribe
                            </button>
                        </div>
                    </form>
                </div>

            </div>

            {/* BOTTOM IMAGE */}
            <div className="mt-20 flex items-center justify-center ">
                <img src="/public\images\Bottom Footer.png" alt="footer bottom" />
            </div>

        </div>


    )
}

export default Footer