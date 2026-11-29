"use client";

import {useState} from "react";


export default function CalculatorNextWebApiClient(){
	const [a, setA] = useState(0);
	const [b, setB] = useState(0);
	const [error, setError] = useState("");
	const [result, setResult] = useState(null);
	const [operator, setOperator] = useState("add");
	const handleCalculate = async()=>{
		const url = `HTTP://localhost:3000/api/lab5/calculator?a=${a}&b=${b}&operation=${operator}`
		const response = await fetch(url);
		const data = await response.json();
		if(!response.ok){
			setError(operator === "divide" && b === 0 ? "can not divide by 0" : data.error)
			return; 
		}
		console.log(data)
		console.log(data.result)
		setResult(data.result);
	};
	return( 
		<div>
			<h1>
				Calculator(Nextjs Web API)
			</h1>
			<label>A:</label>
			<input
				type="number"
				className="text-black rounded px-3 py-1.5 text-sm me-2 border border-gray-500"
				onChange={(e)=>setA(Number(e.target.value))}
				value={a}
			></input>
			<br />
			<label>B:</label>
			<input
				type="number"
				className="text-black rounded px-3 py-1.5 text-sm me-2 border border-gray-500"
				onChange={(e)=>setB(Number(e.target.value))}
				value={b}
			></input>
			<br />
			<label>Operation:</label>
			<select
				
				className="rounded px-3 py-1.5 text-sm text-black me-2 border border-gray-500"
				value={operator}
				onChange={(e)=>setOperator(e.target.value)}
			>
				<option
				value="add"
				>+
				</option>
				<option
				value="subtract"
				>-
				</option>
				<option
				value="multiply"
				>*
				</option>
				<option
				value="divide"
				>/
				</option>
			</select>
			<button
				type="button"
				className="ounded bg-blue-100 px-3 py-2 text-red-800"
				onClick={handleCalculate}
			>Calculate</button>
				{result !== null && <p>
					{a} {operator} {b} = {result}
				</p>}
				{error && <p 
					className="text-red-500">
					{error}	
				</p>}
		</div>

	)
}