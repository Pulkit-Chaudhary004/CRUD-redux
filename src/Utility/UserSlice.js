import { createSlice } from "@reduxjs/toolkit";
import { createAsyncThunk } from "@reduxjs/toolkit";
// import { build } from "vite";
import axios from "axios";


export const addUser = createAsyncThunk("addUser", async(user)=>{
  try {
     const res= await axios.post("https://699473d8fade7a9ec0f56e6e.mockapi.io/11AmEcommerce",user);
     return(res.data)
    } 
    catch (error) {
     console.log(error.message)
  }
})

//get all user from api fun
 export const getAllUser = createAsyncThunk("getAllUser", async()=>{
     try {
         let res = await axios.get(`https://699473d8fade7a9ec0f56e6e.mockapi.io/11AmEcommerce`);
       return(res.data) ;

        
     } catch (error) {
        console.log(error)
     }   
});
      
            //delete user from api fun
export const deleteUser = createAsyncThunk("deleteUser", async(id)=>{
    try {
        let res = await axios.delete(`https://699473d8fade7a9ec0f56e6e.mockapi.io/11AmEcommerce/${id}`);
        return id
    } catch (error) {
        console.log(error.message)
    }
})
   
     //get SingleUser from api
export const getSingleUser = createAsyncThunk("getSingleUser", async(id)=>{
    try {
        let res = await axios.get(`https://699473d8fade7a9ec0f56e6e.mockapi.io/11AmEcommerce/${id}`);
        return res.data
    } catch (error) {}
})

        //update SingleUser from api fun
     export const editUser = createAsyncThunk("editUser", async(user)=>{
        try {
        let res = await axios.put(`https://699473d8fade7a9ec0f56e6e.mockapi.io/11AmEcommerce/${user.id}`,user);
        return res.data

    } catch (error) {
        console.log(error.message)
    }
})
const userSLice =createSlice({
    name:"userSlice",
    initialState:{
        userList:[],
        user:{
            name:"",
            age:"",
            email:"",
            address:"",
            contact:"",
            password:"",
            image:"",
        },
        emptyUser:{
            name:"",
            age:"",
            email:"",
            address:"",
            contact:"",
            password:"",
            image:"",
        },
        show:false,
        checkFormType:"add",
    },
    reducers:{
            handleFormInput:(state,action)=>{
                state.user={...state.user, ...action.payload}
            },
            handleFormOpen:(state,action)=>{
                state.user=state.emptyUser
                state.show=action.payload.show
                state.checkFormType=action.payload.formType
            },
            handleModelBtn:(state,action)=>{
                console.log("add user button working")
                addUser(action.payload)
            }
           
    },
    extraReducers:(builder)=>{
            builder.addCase(getAllUser.fulfilled,(state,action)=>{state.userList=action.payload
            })
            .addCase(addUser.fulfilled,(state,action)=>{
                state.userList=[...state.userList,action.payload]
            })
            .addCase(deleteUser.fulfilled,(state,action)=>{
                state.userList=state.userList.filter((elm)=>elm.id!=action.payload)
            })
            .addCase(getSingleUser.fulfilled,(state,action)=>{
               state.user = action.payload
            })
            .addCase(editUser.fulfilled,(state,action)=>{
              let index= state.userList.findIndex((elm)=> elm.id==action.payload.id)
              state.userList[index] = action.payload
            })
},
});

export const {handleFormInput, handleFormOpen}=userSLice.actions
export default userSLice.reducer


