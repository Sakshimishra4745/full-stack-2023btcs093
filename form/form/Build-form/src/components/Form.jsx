import React, { useEffect, useState } from "react";
import { Mail, User, Lock, Send, MessageSquare } from "lucide-react";
import AOS from "aos";
import 'aos/dist/aos.css'

const Form = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: ""
  });

  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      setMessage("Passwords do not match!");
      return;
    }

    try {
      const response = await fetch("http://localhost:5000/api/users/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          password: formData.password,
          confirmPassword: formData.confirmPassword   
        })
      });

      const data = await response.json();
      setMessage(data.message || "Account created!");
      setFormData({ name: "", email: "", password: "", confirmPassword: "" });
    } catch (error) {
      setMessage("Error creating account");
      console.error(error);
    }
  };
useEffect(()=>{
  AOS.init({duration:1000});
},[]);
  return (
    <div className="flex flex-col md:flex-row justify-center items-center min-h-screen  px-4 py-16">
    
      <div className="flex flex-col items-center justify-center p-10 mb-10 md:mb-0 md:mr-10 w-full md:w-1/2 max-w-lg">
        <h1 className="text-4xl font-extrabold text-orange-500 text-center mb-4 flex items-center gap-3">
          <MessageSquare className="w-8 h-8 text-orange-400" />
          Reach out to us
        </h1>
        <p className="text-black text-center mb-6 flex items-center gap-2">
          <Mail className="w-5 h-5 text-black" />
          We love hearing from you! Whether you have a question, feedback, or just want to say hello, our team is here for you.
        </p>
        <div className="flex gap-4">
          <button className="flex items-center gap-2 px-6 py-2 bg-black text-orange-500 font-semibold rounded-lg shadow hover:bg-orange-600 hover:text-black transition duration-200">
            <Mail className="w-5 h-5" />
            Contact
          </button>
          <button className="flex items-center gap-2 px-6 py-2 bg-black text-orange-500 font-semibold rounded-lg shadow hover:bg-orange-600 hover:text-black transition duration-200">
            <MessageSquare className="w-5 h-5" />
            Chat
          </button>
        </div>
      </div>
   
      <form
        onSubmit={handleSubmit} data-aos="fade-left"
        className="flex flex-col space-y-6 w-full md:w-1/2 max-w-lg bg-orange-500 bg-opacity-90 p-10 rounded-2xl shadow-2xl"
      >
        <h2 className="text-3xl font-extrabold text-black text-center mb-6 flex items-center justify-center gap-2">
          <User className="w-8 h-8 text-orange-700" />
          Create Account
        </h2>

        <div className="relative">
          <User className="absolute left-3 top-3 w-5 h-5 text-orange-400" />
          <input
            type="text"
            name="name"
            placeholder="Name"
            value={formData.name}
            onChange={handleChange}
            className="pl-10 border border-black rounded-lg px-4 py-3 bg-black text-orange-500 placeholder-orange-300 focus:outline-none focus:ring-2 focus:ring-orange-600 w-full"
          />
        </div>

        <div className="relative">
          <Mail className="absolute left-3 top-3 w-5 h-5 text-orange-400" />
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            className="pl-10 border border-black rounded-lg px-4 py-3 bg-black text-orange-500 placeholder-orange-300 focus:outline-none focus:ring-2 focus:ring-orange-600 w-full"
          />
        </div>

        <div className="relative">
          <Lock className="absolute left-3 top-3 w-5 h-5 text-orange-400" />
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            className="pl-10 border border-black rounded-lg px-4 py-3 bg-black text-orange-500 placeholder-orange-300 focus:outline-none focus:ring-2 focus:ring-orange-600 w-full"
          />
        </div>

        <div className="relative">
          <Lock className="absolute left-3 top-3 w-5 h-5 text-orange-400" />
          <input
            type="password"
            name="confirmPassword"
            placeholder="Confirm Password"
            value={formData.confirmPassword}
            onChange={handleChange}
            className="pl-10 border border-black rounded-lg px-4 py-3 bg-black text-orange-500 placeholder-orange-300 focus:outline-none focus:ring-2 focus:ring-orange-600 w-full"
          />
        </div>

        <button
          type="submit"
          className="flex items-center gap-2 justify-center bg-black text-orange-500 font-semibold py-3 rounded-lg hover:bg-orange-600 hover:text-black transition text-lg shadow-lg"
        >
          <Send className="w-5 h-5" />
          Sign Up
        </button>

        {message && <p className="text-center text-black font-bold mt-2">{message}</p>}
      </form>
    </div>
  );
};

export default Form;