
import axios from "axios";
import React, { useEffect } from "react";
import { BASE_URL } from "../../utill/const";
import { useDispatch, useSelector } from "react-redux";
import { addConnections } from "../../app/connectionSlice";

const Connections = () => {
  const dispatch = useDispatch();
  const connections = useSelector((store) => store.connections);

  const fetchConnection = async () => {
    try {
      const res = await axios.get(BASE_URL + "/user/connection", {
        withCredentials: true,
      });

      dispatch(addConnections(res.data.data));
      // console.log("API connections:", res.data.data);
    } catch (err) {
      console.log("Connection error:", err.message);
    }
  };

  useEffect(() => {
    fetchConnection();
  }, []);

  if (!connections) return null;

  if (connections.length === 0) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center px-4">
        <h1 className="text-xl sm:text-2xl font-semibold text-gray-500">
          No connections found
        </h1>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-base-200 px-4 py-8 sm:px-6">
      <h1 className="mb-8 text-center text-2xl sm:text-3xl font-bold">
        My Connections
      </h1>

      <div className="mx-auto flex max-w-3xl flex-col gap-5">
        {connections.map((user) => {
          const {
            _id,
            firstName,
            lastName,
            age,
            photoUrl,
            gender,
            about,
          } = user;

          return (
            <div
              key={_id}
              className="flex flex-col sm:flex-row items-center gap-5
                         rounded-2xl bg-base-100 p-5 shadow-md
                         transition-all duration-300 hover:shadow-xl"
            >
            
              <div className="shrink-0">
                <img
                  src={photoUrl}
                  alt={`${firstName} ${lastName}`}
                  className="h-28 w-28 rounded-4xl border-2 border-primary
                             object-cover sm:h-32 sm:w-32"
                />
              </div>

              
              <div className="min-w-0 flex-1 text-center sm:text-left">
                <h2 className="text-xl sm:text-2xl font-bold text-shadow-white">
                  {firstName} {lastName}
                </h2>

                <p className="mt-1 text-sm sm:text-base text-gray-500 capitalize">
                  {age} years old · {gender}
                </p>

                <p className="mt-3  text-sm sm:text-base text-base-content/80">
                  {about || "No bio available"}
                </p>
              </div>

              <div className="shrink-0">
                <button className="btn btn-primary btn-sm sm:btn-md w-full sm:w-auto">
                  Message
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Connections;

