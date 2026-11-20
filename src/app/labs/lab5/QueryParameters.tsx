"use client";

import {useState} from "react";

export default function Query(){
	const HTTP_SERVER = process.env.NEXT_PUBLIC_HTTP_SERVER;
	const [a, setA] = useState(7);
	const [b, setB] = useState(8);
	return (
		<div>
			<h1>Query parameters</h1><br/>
			<a id="wd-query-parameter-add"
				className="bg-blue-600 text-white p-3 mt-2 mr-2 rounded-lg"
				href={`${HTTP_SERVER}/lab5/calculator?operation=add&a=${a}&b=${b}`}>
				Add {a} + {b}
			</a>
		</div>
	)
	

}




