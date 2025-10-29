import React from "react";

const Footer = () => {
  return (
    <div>
      <footer className="bg-[#6d6d6d] text-white py-10 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* <!-- Logo and Contact Info --> */}
          <div>
            <div className="flex items-center mb-4">
              <img src="logo.svg" alt="Larva Logo" className="w-40 h-10 mr-2" />
            </div>

            <h3 className="text-white font-semibold mb-2">Join us at:</h3>
            <p className="text-sm leading-6">
              Ibadan Address: NO 5, Akinsehínwa Street, Beside Adis Hotel, Off
              Favos bus stop, New Bodija, Ibadan.
            </p>

            <div className="mt-4 space-y-3">
              <div className="flex items-center gap-2">
                <img src="whatsapp.svg" alt="Whatsapp Icon" />
                <p>
                  <span className="font-semibold text-white">
                    Call/WhatsApp:
                  </span>{" "}
                  09158476665
                </p>
              </div>
              <div className="flex items-center gap-2">
                <img src="mail.svg" alt="mailIcon" />
                <p>
                  <span className="font-semibold text-white">Email</span>{" "}
                  Larvanigeria@gmail.com
                </p>
              </div>
            </div>
          </div>

          {/* <!-- Company --> */}
          <div>
            <h3 className="text-white font-semibold mb-3">Company</h3>
            <ul className="space-y-2">
              <li>
                <a href="#" className="hover:text-orange-400">
                  About Larva Coding Academy
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-orange-400">
                  News
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-orange-400">
                  Certification
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-orange-400">
                  Our Partners
                </a>
              </li>
            </ul>
          </div>

          {/* <!-- Courses --> */}
          <div>
            <h3 className="text-white font-semibold mb-3">Courses</h3>
            <ul className="space-y-2">
              <li>
                <a href="#" className="hover:text-orange-400">
                  Full Stack Development
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-orange-400">
                  Front End Development
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-orange-400">
                  Back End Development
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-orange-400">
                  UI/UX Design
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-orange-400">
                  Cyber Security
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-orange-400">
                  See More...
                </a>
              </li>
            </ul>
          </div>

          {/* <!-- Support --> */}
          <div>
            <h3 className="text-white font-semibold mb-3">Support</h3>
            <ul className="space-y-2">
              <li>
                <a href="#" className="hover:text-orange-400">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-orange-400">
                  Terms of Use
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-orange-400">
                  FAQ
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-orange-400">
                  Contact Us
                </a>
              </li>
            </ul>

            {/* <!-- Social Icons --> */}
            <div className="flex gap-4 mt-4 md:mt-14">
              <a href="#">
                <img src="instagram(2).svg" alt="instagram" />
              </a>
              <a href="#">
                <img src="twitter(2).svg" alt="twitter" />
              </a>
              <a href="#">
                <img src="facebook(2).svg" alt="facebook" />{" "}
              </a>
              <a href="#">
                <img src="linkedin(2).svg" alt="linkedin" />{" "}
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Footer;
