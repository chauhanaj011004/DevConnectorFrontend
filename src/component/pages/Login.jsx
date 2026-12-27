import React, { use, useState } from "react";
import axios from "axios";
import { useDispatch } from "react-redux";
import { addUser } from "../../app/userSlice";
import { useNavigate } from "react-router";
import { BASE_URL } from "../../utill/const";

const Login = () => {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [gender, setGender] = useState("");
  const [emailId, setEmailId] = useState("");
  const [password, setPassword] = useState("");
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [errormessage, setErrormessage] = useState("");
  const [isLogin, setLogin] = useState(false);
  const handelLogin = async () => {
    try {
      const res = await axios.post(
        BASE_URL + "/login",
        {
          emailId,
          password,
        },
        { withCredentials: true },
      );
      // console.log(res)
      dispatch(addUser(res.data.user));
      return navigate("/");
    } catch (err) {
      setErrormessage(err.message);
      console.error(err.message);
    }
  };
  const handleSignUp = async () => {
    try {
      const res = await axios.post(
        BASE_URL + "/signup",
        { firstName, lastName, emailId, password ,gender},
        { withCredentials: true },
      );
      console.log(res?.data);
      dispatch(addUser(res?.data?.data));
      return navigate("/profile")
    } catch (err) {
      console.log("Status:", err.response?.status);
      console.log("Backend Error:", err.response?.data);
      console.log("Error Message:", err.message);

      setErrormessage(err.response?.data?.message || err.message);
    }
  };
  console.log(firstName, lastName, gender);
  return (
    <div className="flex justify-center my-20">
      <div className="card bg-base-300 w-96 shadow-sm">
        <div className="card-body">
          <h2 className="card-title flex justify-center py-4">
            {isLogin ? "Login Page" : "SignUp Page"}
          </h2>
          {!isLogin && (
            <>
              <fieldset className="fieldset">
                <legend className="fieldset-legend my-2">First Name:</legend>
                <input
                  type="text"
                  id="text"
                  className="input"
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                />
              </fieldset>
              <fieldset className="fieldset">
                <legend className="fieldset-legend my-2">Last Name:</legend>
                <input
                  type="text"
                  id="lastName"
                  className="input"
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                />
              </fieldset>
              <fieldset className="fieldset">
                <legend className="fieldset-legend">Gender</legend>
                <select
                  className="select"
                  value={gender}
                  onChange={(e) => setGender(e.target.value)}
                >
                  <option value="" disabled>
                    Choose Gender
                  </option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
                <span className="label">Optional</span>
              </fieldset>
            </>
          )}
          <fieldset className="fieldset">
            <legend className="fieldset-legend my-2">Email ID:</legend>
            <input
              type="email"
              id="email"
              className="input"
              value={emailId}
              onChange={(e) => setEmailId(e.target.value)}
            />
          </fieldset>
          <fieldset className="fieldset">
            <legend className="fieldset-legend my-2">Password:</legend>
            <input
              type="password"
              id="password"
              className="input"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </fieldset>
          <p className="text-red-600">{errormessage}</p>
          <div className="card-actions justify-center my-3">
            <button
              className="btn btn-primary"
              onClick={isLogin ? handelLogin : handleSignUp}
            >
              {isLogin ? "Login" : "Sign"}
            </button>
          </div>
          <div className="text-center text-blue-500 underline cursor-pointer ">
            <p onClick={() => setLogin((prev) => !prev)}>
              {isLogin ? "New user, Signup now" : "Existing User Login"}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
