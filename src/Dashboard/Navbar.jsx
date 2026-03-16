import React, { useContext,useReducer,useEffect,useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { DataProvider } from "./SaraKaam";
import { Button } from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import { handleInp,handleSearch } from "../Utility/ProductSlice";
import { handleFormOpen} from "../Utility/UserSlice"

const Navbar = () => {
  const dispatch= useDispatch()
  const {inpVal}= useSelector((state)=>state.productSlice)
 
 
  return (
    <nav className="navbar navbar-expand-lg bg-success" data-bs-theme="dark">
      <div className="container-fluid">
        <Link className="navbar-brand" to="/">
          Logo
        </Link>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarSupportedContent"
          aria-controls="navbarSupportedContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarSupportedContent">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <Link className="nav-link " aria-current="page" to="/">
                Home
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/dashboard">
                Dashboard
              </Link>
            </li>
            <li className="nav-item dropdown">
              <Link
                className="nav-link dropdown-toggle"
                to="#"
                role="button"
                data-bs-toggle="dropdown"
                aria-expanded="false"
              >
                Dropdown
              </Link>
              <ul className="dropdown-menu">
                <li>
                  <Link className="dropdown-item" to="#">
                    Action
                  </Link>
                </li>
                <li>
                  <Link className="dropdown-item" to="#">
                    Another action
                  </Link>
                </li>
                <li>
                  <Link className="dropdown-divider"></Link>
                </li>
                <li>
                  <Link className="dropdown-item" to="#">
                    Something else here
                  </Link>
                </li>
              </ul>
            </li>
          </ul>

           <div>
              {/* <Button className="mx-3" variant="info" onClick={() => {handleFormOpen({show:true,checkForm:"SignUp"}) }}>
                Sign up
              </Button> */}

              <Button type="button" className="mx-3" variant="info"
                   onClick={()=> dispatch(handleFormOpen({show:true,formType:"Add"}))} >
                  SignIn
                     </Button>
            </div>
               
          <form className="d-flex" role="search">
            <input
              className="form-control me-2 bg-white text-dark"
              type="search"
              placeholder="Search"
              aria-label="Search"
              value={inpVal}
              onChange={(e)=>dispatch(handleInp(e.target.value))}
            />
           
            <button
              className="btn btn-outline-warning "
              type="button"
              onClick={()=>dispatch(handleSearch())}
            >
              Search
            </button>
          </form>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
