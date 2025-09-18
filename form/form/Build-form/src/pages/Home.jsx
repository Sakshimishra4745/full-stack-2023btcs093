import React from 'react'
import Form from '../components/Form'
import Herosection from '../components/Herosection'
import About from '../components/About'
import Footer from '../components/footer'
import Card from '../components/Card'
import ServicesPage from '../components/ServicesPage'

const cardData = [
  {
    name: "Sakshi Mishra",
    email: "sakshi@email.com",
    description: "Creative designer and developer.",
    img: "https://randomuser.me/api/portraits/women/1.jpg",
    color: "orange"
  },
  {
    name: "Aman Gupta",
    email: "aman@email.com",
    description: "Backend specialist and team player.",
    img: "https://randomuser.me/api/portraits/men/2.jpg",
    color: "black"
  },
  {
    name: "Priya Singh",
    email: "priya@email.com",
    description: "Frontend wizard and UI/UX lover.",
    img: "https://randomuser.me/api/portraits/women/3.jpg",
    color: "orange"
  },
  {
    name: "Rahul Verma",
    email: "rahul@email.com",
    description: "Fullstack enthusiast and mentor.",
    img: "https://randomuser.me/api/portraits/men/4.jpg",
    color: "black"
  }
]

const Home = () => {
  return (
    <div >
      <Herosection/>
      <About/>
      <div className="flex flex-wrap justify-center items-center py-10">
        {cardData.map((card, idx) => (
          <Card
            key={idx}
            name={card.name}
            email={card.email}
            description={card.description}
            img={card.img}
            color={card.color}
          />
        ))}
      </div>
      <ServicesPage/>
      <Form/>
      <Footer/>
    </div>
  )
}

export default Home