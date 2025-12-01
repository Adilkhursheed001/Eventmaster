import React from 'react'
import './SeatsPage.css';
import { useState, useEffect} from "react";
import { useParams } from "react-router-dom";

const SeatsPage = () => {

    const { id , date } = useParams();
  const [event, setEvent] = useState(null);
  const [selectedSeats, setSelectedSeats] = useState([]);
  
   

  useEffect(() => {
    const fetchEvent = async () => {
       try{  
            console.log('ID >' , id); 
            const res = await fetch(`http://localhost:3000/v1/events/${id}`);
            const data = await res.json();
            setEvent(data);
            console.log('data >' ,data);
       } 
      catch(err){
        console.log(err);
      }
    };
    fetchEvent();
  }, []);

  const handleSeat = (seat) => {
     setSelectedSeats(prev => 
        prev.includes(seat) ? prev.filter((s) => s!== seat)
        : [...prev,seat]
     );
  }

  const handlePayment = async() => {
  const res = await fetch("http://localhost:3000/v1/payment/create-checkout-session", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      date : date, 
      venue : event.venue,
      amount: event.price ,
      seatsQuantity : selectedSeats.length,              
      eventName: event.headline,
      seats: selectedSeats
    }),
  });

  const data = await res.json();
  window.location.href = data.url;
  }

   
  if (!event) {
    return <h2>Loading...</h2>;
  }

  return (
    <div className='seat-page'>  
          <h2>{event.headline}</h2>
          <h3>{event.venue}</h3>
          <h3>{date}</h3>
          <div className='seats'>
      {    
        
          event.seats.map((seat) => {
       
            const isSelected = selectedSeats.includes(seat.seatNumber);

          return  <div 
                 onClick={() => handleSeat(seat.seatNumber)}
                className={`seat 
             ${seat.isBooked ? "booked" : ""} 
             ${isSelected ? "selected" : ""}`} key={seat.seatNumber}>
               {seat.seatNumber}
            </div>
             
          })
      }
          </div>
          <h3>Price / Seat: ₹{event.price}</h3>
          {
            selectedSeats.length !== 0 ? <h3>Total Price : {event.price * selectedSeats.length}</h3>
            : ''
          }
          
          {
            selectedSeats.length !== 0 ? 
            <button 
          onClick={handlePayment}
          className='payNow'>Pay now</button> :
           ''
          }
          
    </div>
  )
}

export default SeatsPage;
