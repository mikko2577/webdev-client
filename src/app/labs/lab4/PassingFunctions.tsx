export default function PassingFunctions({
	message,
	theFunction,
	theOtherFunction,

}:{
	message: string;
	theFunction: (message: string) => void;
	theOtherFunction: () => void;

}) {
	return (
		<div id="wd-passing-functions">
			<h2>PassingFunctions</h2>
			<button
				type="button"
				onClick={()=>theFunction(`From parent: ${message}`)}
				id="wd-pass-functions-click"
				className="rounded bg-green-600 px-3 py-1.5 text-sm font-medium text-white"
			>
				Invoke the function
			</button>

			<button
				type="button"
				onClick={()=>theFunction(`my button: ${message}`)}
				id="wd-pass-functions-click"
				className="rounded bg-pink-300 px-3 py-1.5 text-sm font-medium text-black"
			>
				on my own function
			</button>
			<button
				type="button"
				onClick={theOtherFunction}
				id="wd-pass-functions-other-click"
				className="rounded bg-green-600 px-3 py-1.5 text-sm font-medium text-white"
			>
				Invoke the other function
			</button>
			<hr />
		</div>
	);
}
