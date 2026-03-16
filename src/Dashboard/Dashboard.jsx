import React, {useContext, useEffect } from "react";
import { CiEdit } from "react-icons/ci";
import { MdDeleteOutline } from "react-icons/md";
import { useSelector} from "react-redux";
import { FaReadme } from "react-icons/fa";
import { useDispatch } from "react-redux";
import { deleteUser, getAllUser, getSingleUser, handleFormOpen } from "../Utility/UserSlice.js";


const Dashboard = () => {
  const dispatch = useDispatch()
  const {userList}=useSelector((state)=>state.userSlice)
  const handleEditBtn = (id)=>{
    dispatch(getSingleUser(id))
    dispatch(handleFormOpen({show:true,formType:"Edit"}))
    
  }
  const handleReadBtn = (id) =>{
    dispatch(getSingleUser(id))
    dispatch(handleFormOpen({show:true, formType:"Read"}))
  }
  useEffect(()=>{
    dispatch(getAllUser());
  },[])
  return (
    <div>
      
      <table className="table align-middle text-center">
        <thead>
          <tr>
            <th scope="col">#</th>
            <th scope="col">Name</th>
            <th scope="col">Email</th>
            <th scope="col">Age</th>
            <th scope="col">Address</th>
            <th scope="col">Contact</th>
            <th scope="col">Photo</th>
            <th scope="col">Action</th>
          </tr>
        </thead>
        <tbody>
          {userList?.map((elm,ind)=>{
            const {name,email,age,address,contact,image,id}=elm

            return (
              <tr key={id}>
            <th scope="row">{ind+1}</th>
            <td>{name}</td>
            <td>{email}</td>
            <td>{age}</td>
            <td>{address}</td>
            <td>{contact}</td>
            
            <td>
              <img src={image} alt=""  style={{width:"100px", height:"100px"}}/>
            </td>
            <td>
              <div className="btn-group" role="group" aria-label="Basic example">
                <button type="button" 
                onClick={()=>handleEditBtn(id)} className="btn btn-success rounded"> 
                 <CiEdit />
                </button>
                <button type="button" className="btn btn-danger mx-2 rounded" onClick={()=>dispatch(deleteUser(id))}>
                  <MdDeleteOutline />
                </button>
                <button type="button" className="btn btn-warning rounded"
                onClick ={()=> handleReadBtn(id)}
                >
                  <FaReadme  />
                </button>
              </div>
            </td>
          </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

export default Dashboard;


