import React from 'react'

const Footer = () => {
  return (
    <footer className=" text-black py-12 px-6 mt-12 rounded-t-2xl shadow-lg">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10">
     
        <div>
          <h1 className="text-2xl font-extrabold mb-4">Brand Name</h1>
          <p className="text-black text-sm">
            Lorem, ipsum dolor sit amet consectetur adipisicing elit. Saepe quos corrupti animi cupiditate sint ipsa sapiente totam magnam consectetur illum! Dolor quaerat, nostrum esse velit explicabo porro excepturi? Aperiam, consequuntur!
            Unde magni cupiditate nemo beatae nisi reprehenderit neque cum illo cumque quod explicabo atque dolorum, adipisci, at magnam placeat rem sint doloremque veritatis corporis possimus tenetur. Eveniet rem accusantium praesentium!
          </p>
        </div>
    
        <div>
          <h2 className="text-xl font-bold mb-3">Services</h2>
          <ul className="space-y-2">
            <li>Planning</li>
            <li>Research</li>
            <li>Company</li>
            <li>Analyze</li>
          </ul>
        </div>
     
        <div>
          <h2 className="text-xl font-bold mb-3">Menu</h2>
          <ul className="space-y-2">
            <li>Planning</li>
            <li>Research</li>
            <li>Company</li>
            <li>Analyze</li>
          </ul>
        </div>
      
        <div>
          <h2 className="text-xl font-bold mb-3">More Services</h2>
          <ul className="space-y-2">
            <li>Planning</li>
            <li>Research</li>
            <li>Company</li>
            <li>Analyze</li>
          </ul>
        </div>
      </div>
      
    </footer>
  )
}

export default Footer