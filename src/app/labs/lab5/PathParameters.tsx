"use client";

import {useState} from "react";

export default function PathParatmeters(){
	//NEXT_PUBLIC_HTTP_SERVER= http://localhost:4000
	const HTTP_SERVER = process.env.NEXT_PUBLIC_HTTP_SERVER;
	//a/b initial : 34/23
	const [a, setA] = useState("34");
	const [b, setB] = useState("23");

	return(
		<div>
			{/*<button
				type="button"
				className="bg-blue-600 text-white p-3 mt-2 mr-2 rounded-lg"
				onClick={()=>setA(value=>value+"1")}
			
				increment
			</button>
			>*/}

			<a id="wd-path-parameter-add"
				className="bg-blue-600 text-white p-3 mt-2 mr-2 rounded-lg"
				href={`${HTTP_SERVER}/lab5/add/${a}/${b}`}>
				Add {a} + {b}
			</a>
			<a id="wd-path-parameter-subtract"
				className="bg-red-600 text-white p-3 mt-2 mr-2 rounded-lg"
				href={`${HTTP_SERVER}/lab5/subtract/${a}/${b}`}>
				Subtract {a} - {b}
			</a>
			<a id="wd-path-parameter-multiply"
				className="bg-green-700 text-white p-3 mt-2 mr-2 rounded-lg"
				href={`${HTTP_SERVER}/lab5/multiply/${a}/${b}`}>
				Multiply {a} * {b}
			</a>
			<a id="wd-path-parameter-Divide"
				className="bg-orange-500 text-white p-3 mt-2 mr-2 rounded-lg"
				href={`${HTTP_SERVER}/lab5/divide/${a}/${b}`}>
				Divide {a} &divide; {b}
			</a>
		</div>
	)
}
/*
Mangodb
Express
React
Node
*/