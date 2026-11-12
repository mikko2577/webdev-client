"use client";

import{CounterProvider} from "./CounterContext";
import ContextConterRead from "./ContextCounterRead";
import ContextCounterWrite from "./ContextCounterWrite";

export default function ContextExamples(){
	return(
		<div id="wd-context-examples">
			<h2>React Context</h2>
			<p>Two siblings share one counter without the parent passing props
        	through the middle.
        	</p>
        	<CounterProvider>
        		<ContextConterRead/>
        		<ContextCounterWrite/>
        	</CounterProvider>
        	<hr />
		</div>
	);
}