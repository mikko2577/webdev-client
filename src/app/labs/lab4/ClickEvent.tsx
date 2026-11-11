"use client";

const hello = () => {
	alert("Hello World!");

};

const goodbye = () => {
	alert("Goodbye World!");
};

const hiJiachanLi = () => {
	alert("Hi Jiachan Li!");
};

export default function ClickEvent(){
	return (
		<div id="wd-click-event">
			<h2>Click Event</h2>
			<button
				type="button"
				onClick={hello}
				id="wd-onclick-hello"
				className="me-2 rounded bg-red-600 px-3 py-1.5 text-sm font-medium text-white"
			>
				Click Hello
			</button>
			<button
				type="button"
				onClick={goodbye}
				id="wd-onclick-goodbye"
				className="rounded bg-pink-300 px-3 py-1.5 text-sm font-medium text-black"
			>
				Click Goodbye
			</button>
			<br />
			<br />
			<button 
				type="button"
				onClick={hiJiachanLi}
				id="wd-onclick-hijiachanLi"
				className="rounded bg-blue-600 px-3 py-1.5"
			>
				Click Hi Jiachan Li
			</button>
			<hr />
		</div>
	)
}
