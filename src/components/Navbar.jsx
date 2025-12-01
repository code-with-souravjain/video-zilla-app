import React, { useEffect, useState } from "react";
import Button from "../components/Button";
import { Link } from "react-router-dom";
import Gallery from "../pages/Gallery";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div
      className={`
        navbar px-2 md:px-[50px] shadow-sm transition-all duration-600 z-99
        ${isScrolled ? "fixed top-0 left-0 w-full bg-white shadow-md translate-y-0" : "bg-[#f9f0f3] relative translate-y-0"}
      `}
    >
      {/* LEFT - LOGO */}
      <div className="navbar-start">
        <Link href="/">
          <h1 className="text-2xl font-bold">
            <span className="text-pink-500">Video</span>
            <span className="bg-gradient-to-r from-pink-500 to-purple-500 text-white px-2 py-1 rounded-md ml-2">
            Zilla
            </span>
          </h1>
        </Link>
      </div>

      {/* CENTER - DESKTOP MENU */}
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1">
          <li><Link>Home</Link></li>
          <li><Link>About Us</Link></li>
          <li><Link to="/gallery">Gallery</Link></li>

          <li>
            <details>
              <summary>Services</summary>
              <ul className="p-2 w-50 bg-white">
                <li><Link>Web-Dev</Link></li>
                <li><Link>DevOps</Link></li>
              </ul>
            </details>
          </li>

          <li><Link>Blogs</Link></li>
          <li><Link to="/contact-us">Contact Us</Link></li>
        </ul>
      </div>

      {/* RIGHT - MOBILE MENU + BUTTON */}
      <div className="navbar-end flex items-center gap-2">

        {/* Desktop Button */}
        <div className="hidden lg:block">
          <Button title="Get A Quote" />
        </div>

        {/* Mobile Dropdown */}
        <div className="dropdown dropdown-end lg:hidden">
          <div tabIndex={0} role="button" className="btn btn-black">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </div>

          <ul
            tabIndex={0}
            className="menu menu-sm dropdown-content mt-3 z-[999] p-2 shadow bg-white rounded-box w-52"
          >
            <li><Link>Home</Link></li>
            <li><Link>About Us</Link></li>
            <li><Link>Gallery</Link></li>
            <li><Link>Blogs</Link></li>
            <li><Link>Portfolio</Link></li>

            <li>
              <details>
                <summary>Services</summary>
                <ul className="p-2 bg-white">
                  <li><Link>Web-Dev</Link></li>
                  <li><Link>DevOps</Link></li>
                </ul>
              </details>
            </li>

            <li><Link>Contact Us</Link></li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
