"use client";

import {useState, useEffect} from "react";
import axios from "axios";
import * as client from "./client";


export default function HttpClient(){
  const HTTP_SERVER = process.env.NEXT_PUBLIC_HTTP_SERVER;
  const [welcomeOnClick, setWelcomeOnClick] = useState("");
  const [welcomeOnLoad, setWelcomeOnLoad] = useState("");
  const fetchWelcomeOnClick = async () => {
                            //response.data
  const message = await client.fetchWelcomeMessage();
setWelcomeOnClick(message);
}
const fetchWelcomeOnLoad = async()=>{
  const welcome = await client.fetchWelcomeMessage();
  setWelcomeOnLoad(welcome);
};
                //var1: function / var2: list
useEffect(()=>{ fetchWelcomeOnLoad(); }, []);


return (
  <div>
    <button type="button" 
      className="rounded bg-blue-600 px-3 py-1.5 text-sm text-white me-2 inline-block mt-2"
      onClick={fetchWelcomeOnClick}>Fetch Welcome</button>
    <p>Response from server: <b>{welcomeOnClick}</b></p>
    <h4>Requesting on Load</h4>
    <p>Response from server: <b>{welcomeOnLoad}</b></p>

  </div>
)
}


