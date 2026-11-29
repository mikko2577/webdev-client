"use client";

import {useState} from "react";

export default function WorkingWithRemoteObjects(){
	//HTTP_SERVER: localhost:4000
	//${HTTP_SERVER}/lab5/assignment: ${localhost:4000}/lab5/assignment
	const HTTP_SERVER = process.env.NEXT_PUBLIC_HTTP_SERVER;
	const [assignment, setAssignment] = useState({
		id: 1,
		title: "NodeJS Assignment",
		description: "Create a NodeJS server with ExpressJS",
		due: "2021-10-10", 
		completed: false, 
		score: 0,
	});
	const [module, setModule] = useState({
		"_id": "M101",
	    "name": "Introduction to Rocket Propulsion",
	    "description": "Basic principles of rocket propulsion and rocket engines.",
	    "course": "RS101",
	    "lessons": [
					    {
					        "_id": "L101",
					        "name": "History of Rocketry",
					        "description": "A brief history of rocketry and space exploration.",
					        "module": "M101"
					    },
					]
	})
	const ASSIGNMENT_API_URL =`${HTTP_SERVER}/lab5/assignment`;
	
	return(
		<div>
			<h1
				className="font-bold"
			>Working With Objects</h1>
			<br />

			<h4
				className="font-bold">Retrieving Objects</h4>
			<br/>
			<a id="wd-retrieve-assignments"
			className="rounded bg-blue-600 px-3 py-1.5 text-sm text-whith text-white mb-4"
			href={`${HTTP_SERVER}/lab5/assignment`}>
			Get Assignment
			</a>
			<br/> <br/>

			<h4
				className="font-bold">Retreving Properties</h4>
			<br/>
			<a id="wd-retrieve-assignment-title"
				className="rounded bg-blue-600 px-3 py-1.5 text-sm text-white text-whith"
				href={`${HTTP_SERVER}/lab5/assignment/title`}>
				Get Title
			</a>
			<br/><br/>

			<h4 className="font-bold">Modifying Properties</h4>
			<a id="wd-update-assignment-title"
				className="rounded bg-blue-600 px-3 py-1.5 text-sm text-white text-whith me-2"
				href={`${ASSIGNMENT_API_URL}/title/${assignment.title}`}>
				Update Title
			</a>
			{/*<label htmlFor="wd-assignment-title">
				Edit title
			</label>*/}
			<input id="wd-assignment-title"
				value={assignment.title}
				style={{border: "1px solid grey"}}
				onChange={(e)=>setAssignment({...assignment, title: e.target.value})}/>
			<br/>

			<a
				id="wd-update-assignment-score"
				className="rounded bg-blue-600 px-3 py-1.5 text-sm text-white me-2 inline-block mt-2"
				href={`${ASSIGNMENT_API_URL}/score/${assignment.score}`}
			>
				Update Score
			</a>
			<input
				id="wd-assignment-score"
				value={assignment.score}
				style={{border: "1px solid grey"}}
				onChange={(e)=>setAssignment({...assignment, score: Number(e.target.value)})}

			/>
			<br /> 

			<a id="wd-update-assignment-completed"
				className="rounded bg-blue-600 px-3 py-1.5 text-sm text-white me-2 inline-block mt-2"
				href={`${ASSIGNMENT_API_URL}/completed/${assignment.completed}`}
			>
				Update Completed
			</a>
			<input id="wd-assignment-completed"
				type="checkbox"
				checked={assignment.completed}
				onChange={(e)=>setAssignment({...assignment, completed: e.target.checked})}/>
			<br />
			<br />
			<h4 className="font-bold"
			>Module (On Your Own)</h4>
			<a id="wd-module-assignments"
				className="rounded bg-blue-600 px-3 py-1.5 text-sm text-white me-2"
				href={`${HTTP_SERVER}/lab5/module`}>
				Get Module
			</a>
			<a id="wd-module-assignment-moduleName"
				className="rounded bg-blue-600 px-3 py-1.5 text-sm text-white me-2 inline-block mt-2"
				href={`${HTTP_SERVER}/lab5/module/name`}
			>
				Get Module Name
			</a>
			<br/>
			<a id="wd-update-assignment-moduleName"
				className="rounded bg-blue-600 px-3 py-1.5 text-sm text-white me-2 inline-block mt-2"
				href={`${HTTP_SERVER}/lab5/module/name/${module.name}`}
			>
				Update Module Name
			</a>
			<input id="wd-update-assignments-moduleName"
				value={module.name}
				style={{border: "1px solid grey"}}
				onChange={(e)=>setModule({...module, name: e.target.value})}/>
			<br />
			
			<a id="wd-update-assignment-moduleDescription"
				className="rounded bg-blue-600 px-3 py-1.5 text-sm text-white me-2 inline-block mt-2"
				href={`${HTTP_SERVER}/lab5/module/description/${module.description}`}
			>
				Update Module Description
			</a>
			<input id="wd-update-assignment-moduleDescription"
				value={module.description}
				style={{border:"1px solid grey"}}
				onChange={(e)=>setModule({...module, description: e.target.value})}
			></input>
		</div>
	)
}

