
import axios from "axios";
import React, { useEffect } from "react";
import { BASE_URL } from "../../utill/const";
import { useDispatch, useSelector } from "react-redux";
import Feedcard from "./Feedcard";
import { addFeed } from "../../app/feedSlice";

const Feed = () => {
  const feed = useSelector((store) => store.feed);
  const dispatch = useDispatch();

  
  const getFeed = async () => {
    // if (feed?.length > 0) return;

    try {
      const res = await axios.get(BASE_URL + "/feed", {
        withCredentials: true,
      });

      console.log("API RESPONSE:", res.data);

      dispatch(addFeed(res.data));
    } catch (err) {
      console.error("Feed API Error:", err);
    }
  };

  useEffect(() => {
    getFeed();
  }, []);
  if (!feed) return;

    if(feed.length <= 0){
      return <div className=" flex justify-center my-5">
        <span className="text-2xl badge bg-green-500">No more New user found!!</span>
      </div>
    }
  return (
    <div>
      {feed  && <Feedcard user={feed[0]} />}
    </div>
  );
};

export default Feed;

