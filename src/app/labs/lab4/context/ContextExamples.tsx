"use client";

import{CounterProvider} from "./CounterContext.tsx";
import ContextConterRead from "./ContextCounterRead.tsx";
import ContextCounterWrite from "./ContextCounterWrite.tsx";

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