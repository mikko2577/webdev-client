"use client";

import {useState} from "react";
import axios from "axios";

export default function HttpClient(){
  const HTTP_SERVER = process.env.NEXT_PUBLIC_HTTP_SERVER;
const [welcomeOnClick, setWelcomeOnClick] = useState("");

const fetchWelcomeOnClick = async () => {
  const response = await axios.get(`${HTTP_SERVER}/lab5/welcome`);
  setWelcomeOnClick(response.data);
};
return (
  <div>
    <button type="button" 
      className="rounded bg-blue-600 px-3 py-1.5 text-sm text-white me-2 inline-block mt-2"
      onClick={fetchWelcomeOnClick}>Fetch Welcome</button>
    <p>Response from server: <b>{welcomeOnClick}</b></p>
  </div>
)
}

