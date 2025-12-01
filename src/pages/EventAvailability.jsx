import React, { useEffect, useState } from 'react'
import './EventAvailability.css';
import { useParams ,useNavigate} from 'react-router-dom';

const EventAvailability = () => {
   const navigate = useNavigate();
    const { id } = useParams();
   
    const[event,setEvent] = useState(null);

    useEffect(() => {
     
        const fetchEventData = async() => {
           
            try{
               const res = await fetch(`http://localhost:3000/v1/events/${id}`);
               const data = await res.json();
               setEvent(data);
               console.log('data > ' , data);
               console.log('eventdata >' , event);
            }
            catch(err){
                console.log(err);
            }
        }
     
        fetchEventData();
    },[]);

const handleBookTicket = (date) => {
   navigate(`/seats/${id}/${date}`)
}


    if (!event) {
  return <h2>Loading...</h2>;
}

  return (
    <div className='slots-container'>
        {
            
            event.availableDates.map((date) => {
                return   <div 
                              key={date}
                             className='date-slots'>
                            <div className='info'>
                                <h2>{date}</h2>
                                <h2>{event.headline}</h2>
                                <h3>{event.venue}</h3>
                            </div>
                            <div >
                            <button 
                            className='btn'
                            onClick={() => handleBookTicket(date)}>Book Ticket</button>
                            </div>
                        </div>
            })
        }
    </div>
  )
}

export default EventAvailability;



  