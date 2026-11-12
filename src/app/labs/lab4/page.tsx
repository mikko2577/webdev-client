"use client";

import ClickEvent from "./ClickEvent";
import PassingDataOnEvent from "./PassingDataOnEvent";
import PassingFunctions from "./PassingFunctions";
import CounterBroken from "./CounterBroken";
import Counter from "./Counter";
import BooleanStateVariables from "./BooleanStateVariables";
import StringStateVariables from "./StringStateVariables";
import DateStateVariable from "./DateStateVariable";
import ObjectStateVariable from "./ObjectStateVariable";
import ArrayStateVariable from "./ArrayStateVariable";
import Profile from "./profile/ProfileForm";
import ParentStateComponent from "./ParentStateComponent";
import PropDrilling from "./PropDrilling";
import Link from "next/link";
import UrlEncoding from "./UrlEncoding";
import ContextExamples from "./context/ContextExamples";
import ReactContextTodoList from "./context/ReactContextTodoList";
import ContextProfileForm from "./context/ContextProfileForm";
import ZustandExamples from "./zustand/ZustandExamples";
import ZustandProfileForm from "./zustand/ZustandProfileForm"
import MyRedux from "./redux/page";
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
