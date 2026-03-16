import React from "react";
// import { useState } from "react";
import Button from "react-bootstrap/Button";
import Modal from "react-bootstrap/Modal";
// import { useContext } from "react";
import UserDetails from "./UserDetails";
import { useDispatch, useSelector } from "react-redux";
import {addUser, handleFormOpen, handleFormInput, editUser} from "../Utility/UserSlice"


const ModalForm = () => {
 const dispatch =useDispatch()
  const {user, checkFormType, show } =useSelector((state)=>state.userSlice)
  const {name,age,email,address,contact,password,image} = user;
  const handleModelBtn =(user)=>{
    if(checkFormType=="Add"){
      dispatch(addUser(user))
    }
    else if(checkFormType=="Edit"){
      dispatch(editUser(user))
    }
    
    dispatch(handleFormOpen({show:false,formType:""}))
  }

  return (
    <>
      

      <Modal show={show} onHide={() => dispatch(handleFormOpen({show:false, formType:" "}))}>
        <Modal.Header closeButton>
          <Modal.Title>{checkFormType} Form </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <div className="container">
            {checkFormType == "Read" ? <UserDetails/> : 
            <form action=""> 

               
              <div className="form-floating mb-3">
                <input
                  type="text"
                  className="form-control"
                  id="floatingInputName"
                  placeholder="name"
                  name="name"
                  value={name}
                  onChange={(e)=> dispatch(handleFormInput({[e.target.name]:e.target.value}))
            }
                />
                <label htmlFor="floatingInput">Name</label>
              </div>


         
              <div className="form-floating mb-3">
                <input
                  type="email"
                  className="form-control"
                  id="floatingInputEmail"
                  placeholder="name@example.com"
                  name="email"
                  value={email}
                  onChange={(e)=> dispatch(handleFormInput({[e.target.name]:e.target.value}))
            }
                />
                <label htmlFor="floatingInput">Email address</label>
              </div>

         
              <div className="form-floating mb-3">
                <input
                  type="number"
                  className="form-control"
                  id="floatingInputAge"
                  placeholder=""
                  name="age"
                  value={age}
                 onChange={(e)=> dispatch(handleFormInput({[e.target.name]:e.target.value}))
            }
                />
                <label htmlFor="floatingInput">Age</label>
              </div>

              
              <div className="form-floating mb-3">
                <input
                  type="text"
                  className="form-control"
                  id="floatingInputAddress"
                  placeholder=""
                  name="address"
                  value={address}
                 onChange={(e)=> dispatch(handleFormInput({[e.target.name]:e.target.value}))
            }
                />
                <label htmlFor="floatingInput">Address</label>
              </div>

          
              <div className="form-floating mb-3">
                <input
                  type="number"
                  className="form-control"
                  id="floatingInputContact"
                  placeholder=""
                  name="contact"
                  value={contact}
                  onChange={(e)=> dispatch(handleFormInput({[e.target.name]:e.target.value}))
            }
                />
                <label htmlFor="floatingInput">Contact</label>
              </div>

             {checkFormType=="Add"  && 
             <div className="form-floating mb-3">
                <input
                  type="password"
                  className="form-control"
                  id="floatingInputPassword"
                  placeholder=""
                  name="password"
                  value={password}
                  onChange={(e)=> dispatch(handleFormInput({[e.target.name]:e.target.value}))
            }
                />
                <label htmlFor="floatingInputPassword">Password</label>
              </div>}

              <div className="form-floating mb-3">
                <input
                  type="text"
                  className="form-control"
                  id="floatingInputImage"
                  placeholder=""
                  name="image"
                  value={image}
                 onChange={(e)=> dispatch(handleFormInput({[e.target.name]:e.target.value}))
            }
                />
                <label htmlFor="floatingInput">Image</label>
              </div>

              <div className="text-center my-2">
                <Button type="button" className="mx-3" variant="info"
                 onClick={()=>handleModelBtn(user)} >
                {checkFormType}
              </Button>
              </div>
              
            </form>}
          </div>
        </Modal.Body>
      </Modal>
    </>
  );
};

export default ModalForm;

