"use client";

import {useState, useEffect} from "react";
//create a name for every function as "client"
import * as client from "./client";

export default function WorkingWithRemoteObjectsAsynchronously(){
	const [assignment, setAssignment] = useState<any>({});
	const fetchAssignment = async () =>{
		setAssignment(await client.fetchAssignment());
	};
	const updateTitle = async () =>{
		setAssignment(await client.updateTitle(assignment.title));
	};
	useEffect(()=>{fetchAssignment();} ,[]);
	return (
		<div>
			<h1 
				className="font-bold text-2xl"

			>Working with Objects Asynchronously</h1>
			<h4
				className="font-bold text-xl"
			>Assignment</h4>
			<br />
			<input
				id="wd-assignment-title"
				onChange={(e)=>setAssignment({...assignment, title: e.target.value})}
				className="w-full border border-gray-300 rounded-md"
				
			/>
			<br/>
			<textarea
				id="wd-assignment-description"
				
				rows={3}
				className="w-full border border-gray-300 rounded-md mt-4"
			/>
			<input
				type="date"
				className="border  border-gray-300 rounded-md mt-4 me-2"
			/>
			<br/>
			<div 
				className="flex gap-2 items-center">
			<input
				id="wd-assignment-completed"
				type="checkbox"
			/>
			<label
				htmlFor="wd-assignment-completed"
				className="me-2 inline-block "
			>Competed</label>
			</div>
			<button
				type="button"
				className="rounded bg-blue-600 px-3 py-1.5 text-sm text-white me-2 inline-block mt-2"
				onClick={()=>{updateTitle()}}
			>Update Title</button>
			<br />
			<pre>
			{/* pre: code-> english stringify: object -> string*/}
			{JSON.stringify(assignment, ["completed"], 2)}
			</pre>
		</div>
	)
}


