import React from 'react'
import './BookedEventsPage.css';
import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";


const BookedEventsPage = () => {

  const [booking, setBooking] = useState(null);
  const location = useLocation();
  const sessionId = new URLSearchParams(location.search).get("session_id");
  console.log('Booking Obj > ' , booking);


  useEffect(() => {
    const fetchSession = async () => {
      const res = await fetch(`http://localhost:3000/v1/payment/session/${sessionId}`);
      const data = await res.json();
      setBooking(data);
      console.log('CheckData > ' , data);
    };
    fetchSession();
  }, [sessionId]);


    
   

  if (!booking) return <p>No events to show</p>;

  return (
    <div className='booking-container'>

        {
           booking !== null ? 
           <div className='booking'>
            <h1>Booking Successful!</h1>
      <p>Event: {booking.eventName}</p>
      <p>Date: {booking.date}</p>
      <p>Venue: {booking.venue}</p>
      <p>Seats: {booking.seats.join(", ")}</p>
      <p>Total Paid: ₹{booking.amount}</p>
      </div> 
       : '' 
        }
     
    </div>
  );
};


export default BookedEventsPage;
