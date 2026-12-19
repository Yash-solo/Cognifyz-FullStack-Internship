import './App.css'
import { BrowserRouter } from 'react-router-dom'
import Navbar from './Componants/Navbar'
import Routing from './Routes/Routing'

function App() {

  return (
    <>
      <div className='w-full h-full flex md:flex-row flex-col'>
        <BrowserRouter>
          <Navbar />
          <Routing />
        </BrowserRouter>
      </div>
    </>
  )
}

export default App
