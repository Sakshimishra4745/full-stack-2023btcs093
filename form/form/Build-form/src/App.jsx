import { createBrowserRouter,RouterProvider } from 'react-router-dom'
import Home from './pages/Home'
import Contact from './pages/Contact'
import Navbar from './components/Navbar'



const App = () => {
    const router = createBrowserRouter([
        {
            path:"/",
            element:(
                <div>
                  <Navbar/>
                 <Home/>
                </div>
            )
        },
        {
            path:"/contact",
            element :(
                <div>
                  <Navbar/>
               <Contact/>     
                </div>
            )
        }
    ])
  return (
    <div>
      <RouterProvider router = {router}/>
    </div>
  )
}
export default App;