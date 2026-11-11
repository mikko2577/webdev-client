"use client";

import PassingFunctions from "./PassingFunctions.tsx";

const hello = () => {
	alert("Hello World");
}

function helloWorld(msg: string){
	alert(msg);
}

//                   from lifeIs()  ->  alert()
const lifeIs = (good: string) => {alert(good);};

export default function PassingDataOnEvent(){
	return (
		<div id="wd-passing-data-on-enevt">
			<h2>Passing Data on Event</h2>
			<button
				type="button"
				onClick={hello}
				id="wd-pass-data-click"
				className="me-2 rounded bg-yellow-400 px-3 py-1.5 text-sm font-medium"
			>
				Pass Data
			</button>
			<button
				type="button"
				//clicked  ->   call lifeIs()     
				onClick={() => lifeIs("Life is Good!")}
				id="wd-pass-data-parameter-click"
				className="me-2 rounded bg-blue-600 px-3 py-1.5 text-sm font-medium text-white"
			>
			Pass Data Parameter
			</button>
			<button
				type="button"
				onClick={()=>(lifeIs("hi professor, you found me :)"))}
				id="wd-pass-data-parameter-click-onMyown"
				className="me-2 rounded bg-pink-300 px-3 py-1.5 text-sm font-medium text-black"
			>
			On My Own pass data
			</button>
			<button
				type="button"
				onClick={() => lifeIs("Web Development")}
				id="wd-pass-data-course-click"
				className="me-2 rounded bg-blue-600 px-3 py-1.5 text-sm font-medium text-white"
			>
				Pass Course Data
			</button>
	{/*		<PassingFunctions message="hola" theFunction={lifeIs}/>
			<PassingFunctions message="aloha" theFunction={helloWorld}/>*/}

		</div>
	)
}
