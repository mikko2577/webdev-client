import {Provider} from "react-redux";
import HelloRedux from "./HelloRedux";
import {store} from "./store";
import CounterRedux from "./CounterRedux.tsx"
import AddRedux from "./AddRedux.tsx";
import ReduxExamples from "./ReduxExamples";

export default function MyRedux(){
	return (
		<div>
			{/*redux: pass variable*/}
			<h2>my redux</h2>
			{/*root parent*/}
			<Provider store={store}>
				{/*child*/}
				<HelloRedux/>
				<CounterRedux/>
				<AddRedux/>
				<ReduxExamples/>
			</Provider>
		</div>
	)
}