import React from 'react'
import { assets } from "../assets/assets";

const Footer = () => {
  return (
    <div className="px-6 md:p-16 lg:px-24 xl:px-32 mt-20 text-sm text-gray-500">
      <div className="flex flex-wrap justify-between  items-start gap-8 pb-6 border-borderColor border-b md:gap-6">
        <div>
          <img src={assets.logo} alt="logo" className="h-[40px] md:h-9" />
          <p className="max-w-80 mt-3">
            Premium car rentals for discerning travelers. Experience luxury,
            comfort, and style with our exclusive fleet of vehicles tailored to
            elevate your journey.
          </p>
          <div className="flex items-center gap-3 mt-6">
            <a href="#">
              <img
                src={assets.facebook_logo}
                alt="facebook"
                className="h-5 w-5 cursor-pointer"
              />
            </a>
            <a href="#">
              {" "}
              <img
                src={assets.twitter_logo}
                alt="twitter"
                className="h-5 w-5 cursor-pointer"
              />
            </a>
            <a href="#">
              {" "}
              <img
                src={assets.instagram_logo}
                alt="instagram"
                className="h-5 w-5 cursor-pointer"
              />
            </a>
            <a href="#">
              {" "}
              <img
                src={assets.gmail_logo}
                alt="linkedin"
                className="h-5 cursor-pointer"
              />
            </a>
          </div>
        </div>

        <div>
          <h2 className="text-base font-medium uppercase text-gray-800">
            Quick Links
          </h2>
          <ul className="mt-3 flex flex-col gap-1.5">
            <li>
              <a href="#">Home</a>
            </li>
            <li>
              <a href="#">Browse Cars</a>
            </li>
            <li>
              <a href="#">List Your Car</a>
            </li>
            <li>
              <a href="#">About Us</a>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="text-base font-medium uppercase text-gray-800">
            Resources
          </h2>
          <ul className="mt-3 flex flex-col gap-1.5">
            <li>
              <a href="#">Help Center</a>
            </li>
            <li>
              <a href="#"> Terms & Service</a>
            </li>
            <li>
              <a href="#"> Privacy Policy</a>
            </li>
            <li>
              <a href="#"> Insurance</a>
            </li>
          </ul>
        </div>
        <div>
          <h2 className="text-base font-medium uppercase text-gray-800">
            Contact
          </h2>
          <ul className="mt-3 flex flex-col gap-1.5">
            <li>1234 Luxury Deals</li>
            <li>San Francisco,CA</li>
            <li>+91 75280 11234</li>
            <li>info@example.com</li>
          </ul>
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-2 items-center justify-between py-5">
        <p>© {new Date().getFullYear()} All rights reserved.</p>
        <ul className="flex items-center gap-4">
          <li>
            <a href="#">Privacy</a>
          </li>
          <li>|</li>
          <li>
            <a href="#">Terms</a>
          </li>
          <li>|</li>
          <li>
            <a href="#">Cookies</a>
          </li>
        </ul>
      </div>
    </div>
  );
}

export default Footer