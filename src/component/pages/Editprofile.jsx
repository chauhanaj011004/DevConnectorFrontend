import React, { useState } from "react";
import Feedcard from "./Feedcard";
import axios from "axios";
import { useDispatch } from "react-redux";
import { addUser } from "../../app/userSlice";
import { BASE_URL } from "../../utill/const";
import { toast} from "react-toastify";

const Editprofile = ({ user }) => {
  const [firstName, setFirstName] = useState(user?.firstName || "");
  const [lastName, setLastName] = useState(user?.lastName || "");
  const [photoUrl, setPhotoUrl] = useState(user?.photoUrl || "");
  const [age, setAge] = useState(user?.age ?? "");
  const [gender, setGender] = useState(user?.gender || "");
  const [about, setAbout] = useState(user?.about || "");
   const [errormessage,setErrormessage]=useState("");
  const dispatch = useDispatch();

  const updateProfile = async () => {
    setErrormessage("");
    try {
      const res = await axios.patch(
        BASE_URL + "/profile/edit",
        {
          firstName,
          lastName,
          age,
          gender,
          photoUrl,
          about,
        },
        { withCredentials: true },
      );
      dispatch(addUser(res?.data?.data));
      toast.success(`your profile update sucessfully ${firstName}`,{autoClose:1000})
    } catch (err) {
      console.error(err.message);
      setErrormessage(err.message)
      toast.error(err.message,{autoClose:1000})
    }
  };

  return (
    <div className="flex justify-center w-full h-full object-cover">
      <div>
        <div className="flex justify-center my-auto">
          <div className="card bg-base-300 w-96 shadow-sm">
            <div className="card-body">
            {/* <ToastContainer position="top-left" autoClose={2000}/> */}
              <h2 className="card-title flex justify-center py-4">
                Edit Profile:
              </h2>
              <fieldset className="fieldset">
                <legend className="fieldset-legend my-2">First Name:</legend>
                <input
                  type="text"
                  id="firstName"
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
                <legend className="fieldset-legend my-2">PhotoUrl:</legend>
                <input
                  type="url"
                  className="input"
                  value={photoUrl}
                  onChange={(e) => setPhotoUrl(e.target.value)}
                />
              </fieldset>
              <fieldset className="fieldset">
                <legend className="fieldset-legend my-2">Age:</legend>
                <input
                  type="number"
                  id="age"
                  className="input"
                  value={age}
                  onChange={(e) => setAge(e.target.value)}
                />
              </fieldset>
              <fieldset className="fieldset">
                <legend className="fieldset-legend my-2">Gender:</legend>
                <select
                  className="select "
                  value={gender}
                  onChange={(e)=>setGender(e.target.value)}
                >
                  <option disabled={true} value="">Choose Gender</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </fieldset>
              <fieldset className="fieldset">
                <legend className="fieldset-legend my-2">About:</legend>
                <input
                  type="text"
                  id="about"
                  className="input"
                  value={about}
                  onChange={(e) => setAbout(e.target.value)}
                />
              </fieldset>
              <p className="text-red-600">{errormessage}</p>
              <div className="card-actions justify-center my-3">
                <button className="btn btn-primary" onClick={updateProfile}>
                  Save Profile
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Feedcard user={{ firstName, lastName, age, gender, photoUrl, about }} />
    </div>
  );
};

export default Editprofile;
