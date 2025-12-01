import './HomePage.css';
import data from '../data/homeScreen';
import { useEffect, useState } from 'react';
import { useNavigate } from "react-router-dom";

const HomePage = () => {
  
  const navigate = useNavigate();

  const [events,setEvents] = useState([]);
  //  const slotlits = Object.values(data);

  useEffect(() => {

    const getEvents = async() => {
      
      try{
         const res = await fetch('http://localhost:3000/v1/events/');
         const data = await res.json();
         setEvents(data);
      }
      catch(err){
        console.log(err);
      }
       
    }
    getEvents();

  },[]);
 
const handleEventClick = (id) => {
    navigate(`/event/${id}`);
}


  return (
    <div className='grid-container'>
     {
        events.map((item) => {
          return  <div 
                 key={item.id}
                  onClick={() => handleEventClick(item.id)}
                  className='grid-items'>
                 <img src={item.imageUrl} />
                 <h3>{item.headline}</h3>
                <p>{item.body}</p>
                </div>
        })
     }
     
    </div>
  )
}

export default HomePage;
