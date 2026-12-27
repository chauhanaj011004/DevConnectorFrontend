import React, { useEffect } from "react";
import { BASE_URL } from "../../utill/const";
import axios from "axios";
import { useDispatch, useSelector, useStore } from "react-redux";
import { addRequest, removeRequest } from "../../app/requestSlice";

const Request = () => {
  const dispatch = useDispatch();
  const requests = useSelector((store) => store.requests);

  const fetchRequest = async () => {
    try {
      const res = await axios.get(BASE_URL + "/user/request/received", {
        withCredentials: true,
      });
      dispatch(addRequest(res?.data?.data));
      // console.log(res?.data?.data);
    } catch (err) {
      console.log("Error fron request : ", err.message);
    }
  };
  const reviewRequest = async (status, _id) => {
    try {
      const res = await axios.post(
        BASE_URL + "/request/receive/" + status + "/" + _id,
        {},
        { withCredentials: true },
      );
      dispatch(removeRequest(_id));
    } catch (err) {
      console.log("Error during review request: ", err.message);
    }
  };

  useEffect(() => {
    fetchRequest();
  }, []);

  if (!requests) return;
  if (requests.length === 0) {
    return <h1 className="text-center">No request found</h1>;
  }
  return (
    <div className="min-h-screen bg-base-200 px-4 py-8 sm:px-6">
      <h1 className="mb-8 text-center text-2xl sm:text-3xl font-bold">
        My Connections
      </h1>

      <div className="mx-auto flex max-w-3xl flex-col gap-5">
        {requests.map((request) => {
          const { _id, firstName, lastName, age, photoUrl, gender, about } =
            request.sender;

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

              <div className="shrink-0 ">
                <button
                  className="btn btn-secondary btn-sm sm:btn-md w-full sm:w-auto mx-2"
                  onClick={() => reviewRequest("accepted", request._id)}
                >
                  Accept
                </button>
                <button
                  className="btn btn-primary btn-sm sm:btn-md w-full sm:w-auto"
                  onClick={() => reviewRequest("rejected", request._id)}
                >
                  Reject
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Request;
