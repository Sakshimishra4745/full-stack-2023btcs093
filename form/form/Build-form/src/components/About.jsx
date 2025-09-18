import React from 'react'

const About = () => {
  return (
    <div className="flex flex-col md:flex-row items-center justify-center mx-auto my-16 px-8 py-16 bg-black rounded-xl shadow-2xl border-2 border-orange-500 max-w-5xl">
      <div className="md:w-1/2 mb-8 md:mb-0 md:pr-10 flex flex-col items-center md:items-start">
        <h1 className="text-4xl md:text-5xl font-extrabold mb-4 text-orange-500 drop-shadow-lg text-center md:text-left">About our community</h1>
        <p className="text-gray-200 mb-6 text-base md:text-lg shadow-sm text-center md:text-left">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptatem voluptas illo neque ea quo ratione nostrum nulla iste id culpa. Sequi deleniti quam cupiditate reprehenderit, eum repudiandae fuga aut quidem?
        </p>
        <div className="flex gap-4 justify-center md:justify-start">
          <button className="px-6 py-2 bg-orange-500 text-black rounded-lg shadow-lg hover:bg-orange-600 transition duration-200 font-semibold ring-2 ring-orange-400">
            Connect
          </button>
          <button className="px-6 py-2 bg-black text-orange-500 rounded-lg shadow-lg hover:bg-orange-500 hover:text-black transition duration-200 border border-orange-500 font-semibold ring-2 ring-orange-400">
            Explore more
          </button>
        </div>
      </div>
      <div className="md:w-1/2 flex justify-center">
        <div className="rounded-xl border-4 border-orange-500 shadow-2xl ring-4 ring-orange-400">
          <img
            src="https://i.pinimg.com/1200x/29/8a/4d/298a4dd7865add740eb6eab743f7e669.jpg"
            alt="Community"
            className="h-64 w-64 md:h-80 md:w-96 object-cover rounded-xl"
          />
        </div>
      </div>
    </div>
  )
}

export default About