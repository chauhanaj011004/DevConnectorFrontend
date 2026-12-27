import { useState } from "react";

import "./App.css";
import Nav from "./component/Nav";
import { BrowserRouter, Route, Routes } from "react-router";
import Login from "./component/pages/Login";
import Body from "./component/Body";
import Profile from "./component/pages/Profile";
import store from "./app/store";
import { Provider } from "react-redux";
import Feed from "./component/pages/Feed";
import Connections from "./component/pages/Connections";
import Request from "./component/pages/Request";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function App() {
  return (
    <>
      <Provider store={store}>
        <BrowserRouter basename="/">
          <ToastContainer position="top-right" autoClose={2000} />
          <Routes>
            <Route path="/" element={<Body />}>
              <Route path="/" element={<Feed />} />
              <Route path="/login" element={<Login />} />
              <Route path="/profile" element={<Profile />} />
              <Route path="/connections" element={<Connections />} />
              <Route path="/request" element={<Request />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </Provider>
    </>
  );
}

export default App;
