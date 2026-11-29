"use client";

import {useState, useEffect} from "react";
import { useParams } from "next/navigation";
import Module from "./Module";
import Lesson from "./Lesson";
import ModulesControls from "./ModulesControls";
import { useModulesStore } from "../../../store/modulesStore";
import * as client from "../../client";
// import * as db from "../../../database";


export default function Modules() {
  const {cid} = useParams<{cid: string}>();
  const allModules = useModulesStore((state) => state.modules);
  const modules = allModules.filter((modules) => modules.course === cid);
  const setModules = useModulesStore((state) => state.setModules);
  const addModule = useModulesStore((state) => state.addModule);
  const deleteModule = useModulesStore((state) => state.deleteModule);
  const updateModule = useModulesStore((state) => state.updateModule);

  //http://localhost:3000/courses/RS102/modules -> cid is RS102

  useEffect(() => {
    const load = async() => {
      setModules(await client.findModulesForCourse(cid));
    };
    load();
  }, [cid]);

  const onAddModule = async(moduleName: string) => {
    const create = await client.createModuleForCourse(cid, {
      name: moduleName,
    })
    addModule(create);
  }
  
  const onRemoveModule = async(moduleId: string) =>{
    await client.deleteModule(moduleId);
    deleteModule(moduleId);
  };
  const onUpdateModule = async(module: any) =>{
    const saved = await client.updateModule(module);
    updateModule(saved);
  }

  return (
    <div className="mb-3 flex flex-wrap items-center gap-2">
      <ModulesControls />
      <ul id="wd-modules"  className="m-0 list-none p-0">
        {
          modules.map(
            (m)=>
            (<Module key={m._id} title={m.name} moduleId={m._id} editing={m.editing} >
              {m.lessons?.map(
                (l)=>(
                  <Lesson key={l._id} title={l.name} />
                )
              )
              }
              </Module>
              )
          )
        }
        </ul>
      {/*
      <ul id="wd-modules"  className="m-0 list-none p-0">
        <Module title="Week 1, Lecture 1 - Course Introduction, Syllabus, Agenda">
          <Lesson title="LEARNING OBJECTIVES">
            <li className="wd-content-item">Introduction to the course</li>
            <li className="wd-content-item">Learn what is Web Development</li>
          </Lesson>
          <Lesson title="READING">
            <li className="wd-content-item">
              Full Stack Developer - Chapter 1 - Introduction
            </li>
            <li className="wd-content-item">
              Full Stack Developer - Chapter 2 - Creating User Interfaces
            </li>
          </Lesson>
          {/*function call*
          <Lesson title="SLIDES">
            <li className="wd-content-item">Introduction to Web Development</li>
            <li className="wd-content-item">
              Creating an HTTP server with Node.js
            </li>
            <li className="wd-content-item">Creating a React Application</li>
          </Lesson>
          {/*capital means mine, lower case means build in*
          <Lesson title="My Lesson">
            <li className="wd-content-item">Build in function parameters
            </li>
            <li className="wd-content-item">React structrue
            </li>
           
          </Lesson>
        </Module>
        <Module title="Week 2">{/* Expand lessons on your own *</Module>
        <Module title="Week 3" />
        <Module title="Sample module (AI)">
          <Lesson title="Sample lesson (AI)">
            <li className="wd-content-item">Sample content item</li>
          </Lesson>
        </Module>
      </ul>*/}
    </div>
  );
}