// import { LOGO_URL } from '../utils/constants';

// const Header = () => {
//     return (
//         <div className="header">
//             <div className="logo-container">
//                 <img src={LOGO_URL} alt="App Logo" className="logo" />
//             </div>
//             <div className="nav-items">
//                 <ul>
//                     <li>Home</li>
//                     <li>About Us</li>
//                     <li>Contact Us</li>
//                     <li>Cart</li>
//                 </ul>
//             </div>
//         </div>
//     );
// };

// export default Header;


import React, { useState } from 'react'
import {LOGO_URL} from "../utils/constants";
const Header = () => {
    const [status,setStatus]=useState(false)

    let style = status?"login-btn":"logout-btn";
  return (
    <div>
      <div className='Navbar-style'> 
        <div className='Nav-logo'> 
            <img src={LOGO_URL} alt="" className='logo' />
        </div>
        <div className='Nav-items'> 
             <ul >
                <li>Home</li>
                <li>About Us</li>
                <li>Contact Us</li>
                <li>Cart</li>
                <button className={style} onClick={()=>{
                    setStatus(!status) 
                }}>{status?"LogOut":"Login"}</button>
            </ul>
        </div>
      </div> 
    </div> 
  )
}

export default Header
