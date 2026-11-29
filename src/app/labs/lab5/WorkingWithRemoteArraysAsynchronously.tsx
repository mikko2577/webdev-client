"use client";

import {useState, useEffect} from "react";
import * as client from "./client";
import { FaTrash } from "react-icons/fa";
import { FaPlusCircle } from "react-icons/fa";
import {TiDelete} from "react-icons/ti";
import { FaPencilAlt } from "react-icons/fa";
import axios from "axios";


export default function WorkingWithRemoteArraysAsynchronously(){
	const [todos, setTodos] = useState<any[]>([]);
	// const [errorMessage, setErrorMessage] = useState(null);
	const [errorMessage, setErrorMessage] = useState<string | null>(null);

	const fetchTodos = async () => {
		setTodos(await client.fetchTodos());
	};
	const removeTodo = async (todo: any) =>{
	setTodos(await client.removeTodo(todo));
	};

	const createNewTodo = async () =>{
		setTodos(await client.createNewTodo());
	};
	const postNewTodo = async () => {
		const newTodo = await client.postNewTodo({
			title: " New Posted Todo",
			completed: false,
		})
		setTodos([...todos, newTodo]);
	};

	const deleteTodo = async (todo: any) => {
		try{
			await client.deleteTodo(todo);
			setTodos(todos.filter((t)=>t.id !== todo.id));
		} catch (error) {
			if (axios.isAxiosError(error)) {
		    setErrorMessage(error.response?.data?.message || error.message);
		} else {
		    setErrorMessage("An unexpected error occurred");
			}
		}
	};


	const editTodo = (todo: any) => {
		setTodos(todos.map((t) => (t.id === todo.id ? {
			...todo, editing: true} : t)));
	}

	const updateTodo = async (todo: any)=>{
		await client.updateTodo(todo);//put
		setTodos(todos.map((t) => (t.id === todo.id ? todo : t)));

	}
	

	//reflash website, need to be at bottom
	useEffect(()=>{ fetchTodos();},[]);


	return(
		<div>
			{/*{JSON.stringify(todos, null ,2 )}*/}
			{todos.map((todo)=>(
			// JSON.stringify(todo, null ,2 )
				<li key={todo.id}
					//flex: if have gaps, flexible same row
					className="flex gap-3">
					<input type="checkbox" defaultChecked={todo.completed} />
					<span className={todo.completed ? "line-through" : ""}>{todo.title}
					</span>
					<FaTrash 
					onClick={() => removeTodo(todo)} 
					id="wd-remove-todo"
					className="corsor-pointer text-red-600" />

					<FaPlusCircle 
					onClick={postNewTodo} 
					id="wd-post-todo"
					className="cursor-pointer text-green-600" />

					<TiDelete 
						onClick={()=>deleteTodo(todo)}
						id="wd-delete-todo"
						className="cursor-pointer text-2xl text-red-600" />
					<FaPencilAlt onClick={() => editTodo(todo)}
						className="corsor-pointer text-blue-600"/>
					<input type="checkbox" 
						checked={todo.completed}
						onChange={(e)=> updateTodo({...todo, completed: e.target.checked})}/>

					{errorMessage && (
						<p id="wd-todo-error-message"
							className="rounded bg-red-100 px-3 py-2 text-red-800">
							{errorMessage}
						</p>

						)}
				</li>
				))}
		</div>
	)
}