"use client";

import {useState} from "react"

export default function WorkingWithRemoteArrays(){
	const HTTP_SERVER = process.env.NEXT_PUBLIC_HTTP_SERVER;
	const API = `${HTTP_SERVER}/lab5/todos`;
	const [todo, setTodo] = useState({
		id: "1",
		title:"",
		completed:false});

	return(
		<div>
			<h1
			className="font-bold"
			>Working with Arrays</h1>
			<h4
			className="font-bold"
			>Retrieve Arrays</h4>
		<a id="wd-retrieve-todos"
			className="rounded bg-blue-600 px-3 py-1.5 text-sm text-white me-2 inline-block mt-2"
			href={API}
		>Get Todos</a>

		<h4 className="font-bold"
		>Retrieving an Item from an Array by ID</h4>
		<a id="wd-retrieve-todo-by-id" 
			className="rounded bg-blue-600 px-3 py-1.5 text-sm text-white me-2 inline-block mt-2"
			href={`${API}/${todo.id}`}>
		Get Todo by ID
		</a>
		<input
		id="wd-todo-id" value={todo.id}
		style={{border: "1px solid grey"}}
		onChange={(e)=>setTodo({...todo, id: e.target.value})}/>
		<br/>

		<h4 className="font-bold">
			Filtering Array Items
		</h4>
		<a id="wd-retrieve-completed-todos"
			className="rounded bg-blue-600 px-3 py-1.5 text-sm text-white me-2 inline-block mt-2"
			href={`${API}?completed=true`}
		>Get Completed Todos</a>

		<h4 className="font-bold"
		>Creating new Items in an Array</h4>
		<a id="wd-create-todo"
			className="rounded bg-blue-600 px-3 py-1.5 text-sm text-white me-2 inline-block mt-2"
			href={`${API}/create`}
		>Create Todo</a>
		<br />
		<h4 className="font-bold"
		>Removing from an Array</h4>
		<a id="wd-remove-todo"
			className="rounded bg-red-600 px-3 py-1.5 text-sm text-white me-2 inline-block mt-2"
			href={`${API}/${todo.id}/delete`}>
			Remove Todo with ID = {todo.id}
		</a>
		<h4 className="font-bold"
		>Updating an Item in an Array</h4>
		<a href={`${API}/${todo.id}/title/${todo.title}`}
			className="rounded bg-blue-600 px-3 py-1.5 text-sm text-white me-2 inline-block mt-2"
			id="wd-update-todo-title">Update Todo
		</a>
		<input value={todo.id}
			style={{border: "1px solid grey"}}
			onChange={(e)=>setTodo({ ...todo, id: e.target.value})} />
		<br />
		<a id="wd-complete-todo"
			className="rounded bg-blue-600 px-3 py-1.5 text-sm text-white me-2 inline-block mt-2"
			href={`${API}/${todo.id}/complete`}>
			Complete Todo with ID = {todo.id}
		</a>
		<input checked={todo.completed}
			type="checkbox"
			style={{border: "1px solid grey"}}
			onChange={(e)=>setTodo({ ...todo, completed: e.target.checked})} />
		<br/>
		<a id="wd-describe-todo"
			className="rounded bg-blue-600 px-3 py-1.5 text-sm text-white me-2 inline-block mt-2"
			href={`${API}/${todo.id}/describe`}>
			Describe Todo with ID = {todo.id}
		</a>
		<input value={todo.title}
			style={{border: "1px solid grey"}}
			onChange={(e)=>setTodo({ ...todo, title: e.target.value})}/>
		</div>
	)
	
}
