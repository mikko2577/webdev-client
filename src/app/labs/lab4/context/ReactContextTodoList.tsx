"use client";

import {useState} from "react";

import {TodosProvider, useTodosContext} from "./todosContext";

function TodoList(){
	const {todos, addTodo, editTodo, deleteTodo} = useTodosContext();
	const [title, setTitle] = useState("");

	return (
		<div id="my-todolist">
			<h2>My todo list context</h2>
			<input
				value={title}
				onChange={e => setTitle(e.target.value)}
				placeholder="enterTodo"
				className="mb-2 block rounded px-3 py-1.5 
				text-center text-sm font-medium text-white no-underline"
			>

			</input>
			<button
				type="button"
				className="me-2 rounded bg-green-600 px-3 py-1.5 
				text-sm font-medium text-white"
				onClick={()=>{addTodo(title);
				setTitle("");
			}}
			>
				Add
			</button>
			<ul>
				{todos.map(
					todo => (
						<li key={todo.id}>
							{todo.title}
							<button 
								type="button"
								onClick={()=>deleteTodo(todo.id)}
								className="me-2 rounded bg-red-600 px-3 
								py-1.5 text-sm font-medium text-white"
							>
								Delete
							</button>
						</li>
					)
				)}
			</ul>
		</div>
	)
}

export default function ReactContextTodoList(){
	return (
		<TodosProvider>
			<TodoList/>
		</TodosProvider>
	)
}