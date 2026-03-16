import React from 'react'
import { MdOutlineMailOutline } from "react-icons/md";
// import { useContext } from "react";
// import {DataProvider} from './SaraKaam'
import { useSelector } from 'react-redux';

const UserDetails = () => {
  const {user:{name,age,image,email,contact,address}} = useSelector((state)=>state.userSlice);
  return (
    <>
    
      <div className="row g-0 border rounded overflow-hidden flex-md-row mb-4 shadow-sm h-md-250 position-relative">
          
          <div className="col-md-8 p-4 d-flex flex-column position-static">
            
            <strong className="d-inline-block mb-2 text-primary-emphasis">
             <MdOutlineMailOutline/> : `{email}`
            </strong>
            <h3 className="mb-0">Name:`{name}`</h3>
            <div className="mb-1 text-body-secondary">`Age:  {age}`</div>
            <p className="card-text mb-auto text-truncate">
              Address: `{address}
            </p>
            <a href={`https://wa.me/${contact}`} 
            target="_blank"
            className="icon-link gap-1 icon-link-hover stretched-link">
              {contact}
             
            </a>
          </div>
          <div className="col-md-4 d-flex self-align-center  ">
            
          <img src={image} alt="" className="bd-placeholder-img img-fluid p-2 "
              height="250px"
              style={{backgroundSize:"contain"}}/>
          </div>
        </div>
        
    </>
  )
}

export default UserDetails