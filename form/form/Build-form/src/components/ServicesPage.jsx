import React from "react";
import { Code2, Palette, Server, Smartphone, Database, Cloud, Shield, Cpu } from "lucide-react";


const servicesData = [
  {
    icon: <Code2 className="w-10 h-10 text-orange-500" />,
    title: "Web Development",
    desc: "We build modern, scalable, and high-performance websites tailored to your needs."
  },
  {
    icon: <Smartphone className="w-10 h-10 text-orange-500" />,
    title: "Mobile App Development",
    desc: "Cross-platform mobile apps with seamless user experience and modern UI."
  },
  {
    icon: <Server className="w-10 h-10 text-orange-500" />,
    title: "Backend Solutions",
    desc: "Powerful APIs, databases, and backend systems to support your applications."
  },
  {
    icon: <Palette className="w-10 h-10 text-orange-500" />,
    title: "UI/UX Design",
    desc: "Creative, user-friendly designs that enhance brand value and customer engagement."
  },
  {
    icon: <Database className="w-10 h-10 text-orange-500" />,
    title: "Database Management",
    desc: "Secure, optimized, and reliable database solutions for your business."
  },
  {
    icon: <Cloud className="w-10 h-10 text-orange-500" />,
    title: "Cloud Services",
    desc: "Scalable and cost-effective cloud solutions to keep your business running smoothly."
  },
  {
    icon: <Shield className="w-10 h-10 text-orange-500" />,
    title: "Cyber Security",
    desc: "Protecting your applications and infrastructure with cutting-edge security solutions."
  },
  {
    icon: <Cpu className="w-10 h-10 text-orange-500" />,
    title: "AI & Machine Learning",
    desc: "Smart AI-driven solutions to automate workflows and improve efficiency."
  }
];

const ServicesPage = () => {
  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-6 text-center">
      
        <h1 className="text-3xl md:text-5xl font-bold text-gray-900 mb-6">
          Our <span className="text-orange-500">Services</span>
        </h1>
        <p className="text-gray-600 max-w-2xl mx-auto mb-12">
          Explore the wide range of services we provide to help your business 
          grow, transform, and succeed in the digital era.
        </p>

     
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {servicesData.map((service, index) => (
            <div
              key={index}
              className="p-6 bg-white rounded-xl shadow-md hover:shadow-xl transition duration-300 border border-gray-100"
            >
              <div className="flex justify-center mb-4">{service.icon}</div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                {service.title}
              </h3>
              <p className="text-sm text-gray-600">{service.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesPage;
