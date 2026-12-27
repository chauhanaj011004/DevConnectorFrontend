import axios, { Axios } from "axios";
import React from "react";
import { BASE_URL } from "../../utill/const";
import { useDispatch } from "react-redux";
import { removeFeed } from "../../app/feedSlice";
import { ToastContainer, toast } from 'react-toastify';
import "react-toastify/dist/ReactToastify.css";

const Feedcard = ({ user }) => {
  if (!user) return null;
  const dispatch =useDispatch();

  const { firstName, lastName, age, gender, photoUrl, about } = user;

  const sendResConnection = async (status, _id) => {
    try {
      const res = await axios.post(
        BASE_URL + "/request/send/" + status + "/" + _id,
        {},
        { withCredentials: true },
      );
      dispatch(removeFeed(_id))
      if (status === "interested") {
        toast.success(`Request sent to ${firstName}!`, { autoClose: 2000 });
      } else {
        toast.info(`Not interested in ${firstName}`, { autoClose: 2000 });
      }
    } catch (err) {
      console.log("Error while sending connection: ", err.message);
    }
  };

  const notify = () => toast({message});

  return (
    <div className="flex justify-center items-center min-h-[80vh] px-4 py-8">
      <div className="card bg-base-300 w-full max-w-sm shadow-2xl border border-base-300 overflow-hidden">
        <figure className="h-80 bg-base-300">
          <img
            src={photoUrl}
            alt={`${firstName} ${lastName}`}
            className="w-full h-full object-cover"
          />
        </figure>

        <div className="card-body gap-3">
          <div>
            <h2 className="text-2xl font-bold">
            {  `${firstName} ${lastName}`}
            </h2>

            <p className="text-sm text-base-content/60 mt-1">
              {age} years old • {gender}
            </p>
          </div>

          <div className="divider my-0"></div>

          <div>
            <h3 className="font-semibold text-sm mb-1">About</h3>
            <p className="text-base-content/80 text-sm leading-relaxed">
              {about || "No description available."}
            </p>
          </div>

          {/* Action Buttons */}
          <div className="card-actions flex-nowrap justify-center gap-4 mt-3" onClick={(status, _id) => sendResConnection("ignore",user._id)}>
            <button className="btn btn-outline btn-error flex-1">Ignore</button>

            <button
              className="btn btn-primary flex-1"
              onClick={(status, _id) => sendResConnection("interested",user._id)}
            >
              Interested
            </button>
          </div>
          <ToastContainer position="top-right" />
        </div>
      </div>
    </div>
  );
};

export default Feedcard;
