import Users from "./Users";

const HTTP_SERVER = process.env.NEXT_PUBLIC_HTTP_SERVER;

export default function Lab6(){
	return(
	<div id="wd-lab6" className="p-4">
		<h1 className="text-3xl font-bold">Lab 6: MongoDB</h1>

		<h2 id="wd-lab6-connection" className="mt-6 text-2xl font-semibold">Connection</h2>
		<p>The Node server stores its data in MongoDB through Mongoose.</p>
		<a id="wd-lab6-status-link" href={`${HTTP_SERVER}/lab6/status`}
			className="text-blue-700 underline">
			Check Mongo connection status
		</a>

		<h2 id="wd-lab6-todos" className="mt-6 text-2xl font-semibold">Todos</h2>
		<ul className="list-disc ps-6">
			<li>
				<a id="wd-lab6-todos-link" href={`${HTTP_SERVER}/lab6/todos`}
					className="text-blue-700 underline">All todos</a>
			</li>
			<li>
				<a id="wd-lab6-todos-completed-link" href={`${HTTP_SERVER}/lab6/todos?completed=true`}
					className="text-blue-700 underline">Completed todos</a>
			</li>
		</ul>

		<h2 id="wd-lab6-users-heading" className="mt-6 text-2xl font-semibold">Users</h2>
		<a id="wd-lab6-users-link" href={`${HTTP_SERVER}/api/users`}
			className="text-blue-700 underline">All users (JSON)</a>
		<Users/>
	</div>);
}
