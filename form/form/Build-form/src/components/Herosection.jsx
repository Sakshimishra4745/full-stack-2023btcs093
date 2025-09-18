import React from "react";
import { ArrowRight } from "lucide-react";

const HeroSection = () => {
  return (
    <div className="w-full bg-white rounded-2xl shadow-xl overflow-hidden py-12">
      <div className="container mx-auto flex flex-col md:flex-row items-center justify-center gap-10 px-6">
       
        <div className="flex-1 max-w-lg text-center md:text-left">
          <span className="text-orange-500 font-semibold text-sm uppercase tracking-wide">
            Excellence in IT Solutions
          </span>
          <h1 className="mt-3 text-2xl md:text-4xl font-extrabold text-gray-900 leading-snug">
            Where Creativity <br />
            Meets Cutting-Edge <br />
            Technology
          </h1>
          <p className="mt-3 text-gray-600 text-sm md:text-base">
            Join a community of innovators and thinkers. 
            Build smarter, faster, and more creative solutions with us.
          </p>
       
          <div className="mt-5 flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <button className="px-5 py-2 bg-orange-500 text-white rounded-lg font-semibold shadow-md hover:bg-orange-600 transition flex items-center gap-2">
              Explore More
              <ArrowRight className="w-4 h-4" />
            </button>
            <button className="px-5 py-2 border border-gray-400 text-gray-700 rounded-lg font-medium hover:bg-gray-100 transition">
              View Services
            </button>
          </div>
        </div>
        
        <div className="flex-1 relative flex items-center justify-center min-h-[22rem] rounded-2xl overflow-hidden">
     
          <img
            src="https://i.pinimg.com/736x/20/d5/d1/20d5d1bb7dbafff58104eac1fa46e90f.jpg"
            alt="Team working"
            className="absolute inset-0 w-full h-full object-cover"
            style={{ zIndex: 10 }}
          />
         
          <div className="absolute inset-0 w-full h-full bg-orange-500/60 backdrop-blur-sm" style={{ zIndex: 20 }}></div>
       
          <div className="relative z-30 flex flex-col items-center justify-center w-full h-full">
            <h2 className="text-white text-2xl md:text-4xl font-extrabold text-center drop-shadow-lg mb-4">
              Empowering Teams <br /> With Innovation
            </h2>
            <p className="text-white text-base md:text-lg text-center drop-shadow mb-6 max-w-md">
              Discover how our creative minds and cutting-edge technology can help you achieve more.
            </p>
            <button className="px-6 py-2 bg-white text-orange-500 font-bold rounded-lg shadow hover:bg-orange-600 hover:text-white transition flex items-center gap-2">
              Get Started
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;