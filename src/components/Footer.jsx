import React from "react";


export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white mt-5">
      <div className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <h2 className="text-2xl font-bold mb-4">MyWebsite</h2>
          <p className="text-gray-400">
            Building modern and responsive websites with React and Tailwind CSS.
          </p>
        </div>
        <div>
          <h3 className="text-xl font-semibold mb-4">Quick Links</h3>
          <ul className="space-y-2">
            <li>
              <a href="/" className="text-gray-400 hover:text-white">
                Home
              </a>
            </li>
            <li>
              <a href="/about" className="text-gray-400 hover:text-white">
                About Us
              </a>
            </li>
            <li>
              <a href="/contact" className="text-gray-400 hover:text-white">
                Contact
              </a>
            </li>
            <li>
              <a href="/login" className="text-gray-400 hover:text-white">
                Login
              </a>
            </li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="text-xl font-semibold mb-4">Contact</h3>
          <p className="text-gray-400"> Sunsari, Nepal</p>
          <p className="text-gray-400"> +977 9812345678</p>
          <p className="text-gray-400"> tushar@mywebsite.com</p>
        </div>
      </div>

      <div className="border-t border-gray-700">
        <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm">
            © {new Date().getFullYear()} MyWebsite. All rights reserved.
          </p>

          <div className="flex space-x-4 mt-3 md:mt-0">
            <a href="#" className="hover:text-blue-400">
              Facebook
            </a>
            <a href="#" className="hover:text-sky-400">
              Twitter
            </a>
            <a href="#" className="hover:text-pink-400">
              Instagram
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};


