import Environment from "./Environment";
import PathParameters from "./PathParameters";
import QueryParameters from "./QueryParameters";
import WorkingWithRemoteObjects from "./WorkingWithRemoteObjects";
import WorkingWithRemoteArrays from "./WorkingWithRemoteArrays";
import HttpClient from "./HttpClient";
import WorkingWithRemoteObjectsAsynchronously from "./WorkingWithRemoteObjectsAsynchronously";
import WorkingWithRemoteArraysAsynchronously from "./WorkingWithRemoteArraysAsynchronously";
import HelloRoute from "./HelloRoute";
import Calculator from "./Calculator";



export default function Lab5() {
  const HTTP_SERVER = process.env.NEXT_PUBLIC_HTTP_SERVER;
  return (
    <div id="wd-lab5">
      <h1 style={{fontSize: "40px", fontWeight: "bold", color:"pink"}}>This is client</h1>
      <h2>Lab 5</h2>
      <a id="wd-welcome-link" href={`${HTTP_SERVER}/lab5/welcome`}>
        Welcome 
      </a>
      <Environment/>
      <br/>
      <PathParameters/>
      <br/>
      <QueryParameters/>
      <br/>
      <WorkingWithRemoteObjects/>
      <br/>
      <WorkingWithRemoteArrays/>
      <br />
      <HttpClient/>
      <br />
      <WorkingWithRemoteObjectsAsynchronously/>
      <br />
      <WorkingWithRemoteArraysAsynchronously/>
      <br />
      <HelloRoute />
      <br />
      <Calculator />
      <br/>
    </div>
  );
}
