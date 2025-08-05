import './App.css'
import Hotels from './components/Hotels'
import HotelTitle from './components/HotelTitle'
import AddHotel from './components/AddHotel'

function App() {
  

  return (
    <>
     <AddHotel />
     <Hotels />
     <HotelTitle title = "Sunset Resort" />
    </>
  )
}

export default App
