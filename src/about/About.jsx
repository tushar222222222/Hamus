import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function AboutUs() {
  return (
    <>
    <Navbar/>
    <section className="bg-gray-100 min-h-screen py-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800">
            About Us
          </h1>
          <p className="mt-4 text-lg text-gray-600">
            Learn more about who we are and what we do.
          </p>
        </div>
        <div className="grid md:grid-cols-2 gap-10 items-center">
          <div>
            <img
              src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=700"
              alt="About Us"
              className="rounded-2xl shadow-lg w-full"
            />
          </div>
          <div>
            <h2 className="text-3xl font-bold text-gray-800 mb-4">
              Welcome to MyWebsite
            </h2>

            <p className="text-gray-600 leading-7 mb-4">
              We are passionate about creating modern, responsive, and
              user-friendly web applications using the latest technologies.
              Our goal is to provide high-quality digital solutions that help
              businesses and individuals succeed online.
            </p>

            <p className="text-gray-600 leading-7 mb-6">
              Our team focuses on clean design, performance, and a great user
              experience. Whether it's a personal portfolio, business website,
              or a full-stack web application, we are committed to delivering
              outstanding results.
            </p>

            <button className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition duration-300">
              Learn More
            </button>
          </div>
        </div>
        <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-6 rounded-xl shadow-md text-center">
            <h3 className="text-2xl font-semibold text-blue-600"> Vision</h3>
            <p className="mt-3 text-gray-600">
              To build innovative and reliable digital solutions that empower
              businesses worldwide.
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-md text-center">
            <h3 className="text-2xl font-semibold text-blue-600"> Mission</h3>
            <p className="mt-3 text-gray-600">
              Deliver high-quality websites and applications with modern
              technologies and exceptional user experiences.
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-md text-center">
            <h3 className="text-2xl font-semibold text-blue-600"> Values</h3>
            <p className="mt-3 text-gray-600">
              Quality, innovation, integrity, and customer satisfaction are at
              the core of everything we do.
            </p>
          </div>
        </div>
      </div>
    </section>
    <Footer/>
    </>
  );
};

