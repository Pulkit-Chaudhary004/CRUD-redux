import axios from "axios";
import React, { createContext, useReducer } from "react";
export const DataProvider = createContext();
let initialState = {
  productList: [],
  allProductList: [],
  searchInpVal: "",
  userList: [],
  show: false,
  isLoading: true,
  checkFormType: "SignUp",
  user: {
    name: "",
    age: "",
    email: "",
    address: "",
    contact: "",
    image: "",
  },

  emptyUser: {
    name: "",
    age: "",
    email: "",
    address: "",
    contact: "",
    image: "",
  },
};
const reducerFun = (state, action) => {
  let updatedState = state;

  if (action.type == "getAllProducts") {
    updatedState = {
      ...state,
      productList: action.payload,
      isLoading: false,
      allProductList: action.payload,
    };
  } else if (action.type == "searchInp") {
    updatedState = { ...state, searchInpVal: action.payload };
  } else if (action.type == "searchBtn") {
    let afterFilter = state.allProductList.filter((elm) =>
      elm.title.toLowerCase().includes(state.searchInpVal.toLowerCase()),
    );
    updatedState = {
      ...state,
      searchInpVal: "",
      productList: afterFilter,
      isLoading: false,
    };
  } else if (action.type == "getAllUsers") {
    updatedState = { ...state, userList: action.payload };
  } else if (action.type == "model") {
    updatedState = {
      ...state,
      show: action.payload.show,
      checkFormType: action.payload.checkForm,
    };
  } else if (action.type == "formInp") {
    updatedState = { ...state, user: { ...state.user, ...action.payload } };
  } else if (action.type == "clearForm") {
    updatedState = { ...state, user: action.payload };
  }
  // else if(action.type == "setFormType"){
  //   updatedState = {...state, checkFormType:action.payload}
  // }
  else if (action.type == "SingleUser") {
    updatedState = { ...state, user: action.payload };
  }

  return updatedState;
};

const SaraKaam = ({ children }) => {
  const [state, dispatch] = useReducer(reducerFun, initialState);
  const getAllProducts = async () => {
    let res = await axios.get("https://fakestoreapi.com/products");
    dispatch({ type: "getAllProducts", payload: res.data });
  };

  //get all users by APi Fun

  const getAllUsers = async () => {
    let res = await axios.get(
      "https://699473d8fade7a9ec0f56e6e.mockapi.io/11AmEcommerce",
    );
    dispatch({ type: "getAllUsers", payload: res.data });
  };

  //addUser in api Fun
  const addUser = async (user) => {
    await axios.post(
      "https://699473d8fade7a9ec0f56e6e.mockapi.io/11AmEcommerce",
      user,
    );
    getAllUsers();
  };
  //Delete user by Api FUn
  const deleteUser = async (id) => {
    await axios.delete(
      `https://699473d8fade7a9ec0f56e6e.mockapi.io/11AmEcommerce/${id}`
    );
    getAllUsers();
  };

  //get single data by api Fun
  const getSingleUser = async (id) => {
    let singleData = await axios.get(
      `https://699473d8fade7a9ec0f56e6e.mockapi.io/11AmEcommerce/${id}`
    );
    dispatch({ type: "SingleUser", payload: singleData.data });
  };

  const editUser = async(user)=>{
    await axios.put(`https://699473d8fade7a9ec0f56e6e.mockapi.io/11AmEcommerce/${user.id}`, user);
    getAllUsers();
  }

  const handleSearchInput = (val) => {
    dispatch({ type: "searchInp", payload: val });
  };

  const handleSearch = () => {
    dispatch({ type: "searchBtn", payload: "" });
  };

  const handleFormOpen = (openFormObj) => {
    (dispatch({ type: "clearForm", payload: state.emptyUser }),
      dispatch({ type: "model", payload: openFormObj }));
  };
  const handleFormInp = (obj) => {
    dispatch({ type: "formInp", payload: obj });
  };

   const handleAddUser = (user)=>{
      addUser(user);
      handleFormOpen(false);
   };
  const handleDelete = (id) => {
    deleteUser(id);
  };
  //  const setFormType =(type)=>{
  //   dispatch({type:"setFormType", payload:type})

  //  }
  const handleEditBtn = (id) => {
    handleFormOpen({ show: true, checkForm: "Edit" });
    getSingleUser(id);
    //  handleFormOpen(true);
    //  getSingleUser(id);
  };
  const handleModelBtn =  (user) => {

    if (state.checkFormType == "SignUp") {
          addUser(user);
    } else if (state.checkFormType == "Edit") {
      console.log(user)
           editUser(user);
     }

    handleFormOpen({ show: false, checkForm: "" });
  };

    const handleReadBtn = (id)=>{
      handleFormOpen({show:true,checkForm:"Read"})
      getSingleUser(id)
    }


  return (
    <DataProvider
      value={{
        state,
        dispatch,
        getAllProducts,
        handleSearchInput,
        handleSearch,
        getAllUsers,
        handleFormOpen,
        handleFormInp,
        handleAddUser,
        handleDelete,
        getSingleUser,
        handleEditBtn,
        handleModelBtn,
        handleReadBtn,
      }}
    >
      {children}
    </DataProvider>
  );
};

export default SaraKaam;
