import React from "react";

export default function Hero() {
  return (
    <section className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white mt-5">
      <div className="max-w-7xl mx-auto px-6 py-24 flex flex-col-reverse md:flex-row items-center justify-between gap-10">
        <div className="md:w-1/2 text-center md:text-left">
          <h1 className="text-4xl md:text-6xl font-bold leading-tight">
            Welcome to <span className="text-yellow-300">MyWebsite</span>
          </h1>

          <p className="mt-6 text-lg text-gray-200">
            Build modern, responsive, and beautiful websites with React and
            Tailwind CSS. Create fast and user-friendly web applications with
            ease.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <a
              href="/about"
              className="bg-yellow-400 text-black px-6 py-3 rounded-lg font-semibold hover:bg-yellow-300 transition duration-300"
            >
              Learn More
            </a>

            <a
              href="/contact"
              className="border border-white px-6 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-700 transition duration-300"
            >
              Contact Us
            </a>
          </div>
        </div>
        <div className="md:w-1/2 flex justify-center">
          <img
            src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=700"
            alt="Hero"
            className="rounded-2xl shadow-2xl w-full max-w-md"
          />
        </div>
      </div>
    </section>
  );
};

