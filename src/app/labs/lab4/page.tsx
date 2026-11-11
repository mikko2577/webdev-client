"use client";

import ClickEvent from "./ClickEvent.tsx";
import PassingDataOnEvent from "./PassingDataOnEvent.tsx";
import PassingFunctions from "./PassingFunctions.tsx";
import CounterBroken from "./CounterBroken.tsx";
import Counter from "./Counter.tsx";
import BooleanStateVariables from "./BooleanStateVariables.tsx";
import StringStateVariables from "./StringStateVariables.tsx";
import DateStateVariable from "./DateStateVariable.tsx";
import ObjectStateVariable from "./ObjectStateVariable.tsx";
import ArrayStateVariable from "./ArrayStateVariable.tsx";
import Profile from "./profile/ProfileForm.tsx";
import ParentStateComponent from "./ParentStateComponent.tsx";
import PropDrilling from "./PropDrilling.tsx";
import Link from "next/link";
import UrlEncoding from "./UrlEncoding.tsx";
import ContextExamples from "./context/ContextExamples.tsx";
import ReactContextTodoList from "./context/ReactContextTodoList.tsx";
import ContextProfileForm from "./context/ContextProfileForm.tsx";
import ZustandExamples from "./zustand/ZustandExamples.tsx";
import ZustandProfileForm from "./zustand/ZustandProfileForm.tsx"
import MyRedux from "./redux/page.tsx";
import Effect from "./Effect";
import Hookpage from "./hook/page";

const myName = (name: string) => {alert(name)}

export default function Lab4(){
	return (//component
		<div id="wd-lab4">
			<h2>Lab 4</h2>
		<ClickEvent/>
		<PassingDataOnEvent/>
		<PassingFunctions
			message="Jiachan Li"
			theFunction={myName}
			theOtherFunction={() => alert("Sample from parent")}
		/>
		<CounterBroken/>
		<Counter/>
		<BooleanStateVariables/>
		<StringStateVariables/>
		<DateStateVariable/>
		<ObjectStateVariable/>
		<ArrayStateVariable/>
		<Profile/>
		<ParentStateComponent/>
		<PropDrilling/>
		<Link
			href="http://localhost:3000/labs/lab4/url-encoding/query-params?a=5&b=10"
			className="text-blue-500 hover:underline"
		> 
			test query search parameter
		</Link>
		<UrlEncoding/>
		<ContextExamples/>
		<ReactContextTodoList/>
		<ContextProfileForm/>
		<ZustandExamples/>
		<ZustandProfileForm/>
		<MyRedux/>
		<Effect/>
		<Hookpage/>
		</div>
	);
}
