import React, { useEffect } from "react";
import Nav from "./Nav";
import {  Outlet, useNavigate } from "react-router";
import Footer from "./pages/Footer";
import { BASE_URL } from "../utill/const";
import { useDispatch, useSelector } from "react-redux";
import { addUser } from "../app/userSlice";
import axios from "axios";

const Body = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const userData = useSelector((store)=>store.user);

  const fetchUser = async () => {
    if(userData) return;
    try {
      const res = await axios.get(BASE_URL + "/profile/view", {
        withCredentials: true,
      });
      dispatch(addUser(res.data));
      // console.log(res.data.user)
    
    } catch (err) {
      if (err.status === 401) {
        navigate("/login");
      }
      else{

        console.error(err);
      }
    }
  };
  useEffect(() => {
    if(!userData)
    {
      fetchUser();
    }
  }, []);

  return (
    <div>
      <Nav />
      <Outlet />
      <Footer />
      
    </div>
  );
};

export default Body;
