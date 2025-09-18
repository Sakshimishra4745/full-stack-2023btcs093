import React from 'react'

const Card = ({ name, email, description, img, color }) => {
  return (
    <div className={`rounded-xl shadow-xl p-6 w-72 m-4 ${color === 'orange' ? 'bg-orange-500 text-black' : 'bg-black text-orange-500'} transition`}>
      <img src={img} alt={name} className="h-24 w-24 rounded-full mx-auto mb-4 border-4 border-white object-cover" />
      <h1 className="text-xl font-bold text-center mb-2">{name}</h1>
      <h2 className="text-sm text-center mb-2">{email}</h2>
      <p className="text-center">{description}</p>
    </div>
  )
}

export default Card