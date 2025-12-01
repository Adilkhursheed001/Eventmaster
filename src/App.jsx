
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'
import Header from './components/HeaderComponent/Header'
import HomePage from './pages/HomePage';
import EventAvailability from './pages/EventAvailability';
import SeatsPage from './pages/SeatsPage';
import BookedEventsPage from './pages/BookedEventsPage';

function App() {
 
  return (
    <>
     
      <BrowserRouter>
      <Header/>
       <Routes>
         <Route path='/' element={<HomePage/>}/> 
          <Route path='/event/:id' element={<EventAvailability/>}/> 
          <Route path="/seats/:id/:date" element={<SeatsPage/>} />
          <Route path="/booked/success" element={<BookedEventsPage/>} />
       </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
