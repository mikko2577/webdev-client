"use client";

import {useState, useEffect} from "react";
import * as client from "./client";

export default function HelloRoute(){
	const [hello, setHello] = useState<{ message?:string}>({});
	
	useEffect(()=>{
		//take the response.data from this website
	fetch("/api/lab5/hello")
	.then((response)=>response.json())
	.then(setHello);
	}, []);

	return (
		<div>
			{JSON.stringify(hello, null, 2)}
		</div>
	)
}
