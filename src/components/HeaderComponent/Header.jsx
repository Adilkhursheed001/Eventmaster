import React from 'react'
import './Header.css';
import '@fortawesome/fontawesome-free/css/all.min.css';
import { useNavigate } from 'react-router-dom';

const Header = () => {
 
  const navigate = useNavigate();

 const handleBookedEvents = () => {
    navigate(`/booked`);
 }

  return (
    <div className='navbar'>
       <div className='navbar-left'>
         <h2 className='title'>Eventmaster</h2>
       </div>

       <div className='navbar-center'>

        <div className='links'>
            <h3>Concerts</h3>
        </div>

          <div className='links'>
            <h3>Conferences</h3>
          </div>

          <div className='links'>
            <h3
            onClick={handleBookedEvents}
            >Booked events</h3>
          </div>


       </div>

       <div className='navbar-right'>
          <i class="fa-regular fa-user"></i>
          <div>Sign In / Register</div>
       </div>
    </div>
  )
}

export default Header;
