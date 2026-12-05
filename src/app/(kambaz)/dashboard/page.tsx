"use client";

import {useState, useEffect} from "react";
import axios from "axios";
import CourseCard from "./CourseCard";
// import * as db from "../database";
// sorganize data to store
import type {Course} from "../store/coursesStore";
// import { useEnrollmentsStore } from "../store/enrollmentsStore";
import * as client from "../courses/client";
import { useAccountContext } from "../account/AccountContext";

const HTTP_SERVER = process.env.NEXT_PUBLIC_HTTP_SERVER;
const COURSE_API = `${HTTP_SERVER}/api/courses`;
const axiosWithCredentials = axios.create({ withCredentials: true });

const emptyCourse: Course = {
  _id: "0",
  term: "New Term",
  name: "New Course",
  number: "New Number",
  startDate: "2023-09-10",
  endDate: "2023-12-15",
  department: "D123",
  credits: 4,
  description: "New description",
  image: "/images/reactjs.jpg",
};

export default function Dashboard() {
  // const courses = db.courses;
  const [courses, setCourses] = useState<Course[]>([]);
  const [course, setCourse] = useState<Course>(emptyCourse);
  const [showAllCourses, setShowAllCourses] = useState(false);

  // const courses = useCoursesStore((state) => state.courses);
  // const setCourses = useCoursesStore((state) => state.setCourses);
  // const addCourse = useCoursesStore((state) => state.addCourse);
  // const updateCourse = useCoursesStore((state) => state.updateCourse);
  // const deleteCourse = useCoursesStore((state) => state.deleteCourse);

  // const onAddCourse = async () => {
  //   const newCourse = await client.createCourse(course);
  //   addCourse(newCourse);
  //  }
  // const onDeleteCourse = async (courseId: string) => {
  //   await client.deleteCourse(courseId);
  //   deleteCourse(courseId);
  // }
  // const onUpdateCourse = async () => {
  //   const saved = await client.updateCourse(course);
  //   updateCourse(saved);
  // }

  // const enrollments = useEnrollmentsStore((state) => state.enrollments);
  // const enroll = useEnrollmentsStore((state) => state.enroll);
  // const unenroll = useEnrollmentsStore((state) => state.unenroll);
  const { currentUser } = useAccountContext();

  // enrollments now come from the server (MongoDB) instead of the local store
  const [myCourseIds, setMyCourseIds] = useState<string[]>([]);

  // const isEnrolled = (courseId: string) =>
  //   enrollments.some(
  //     (e) => e.user === currentUser?._id && e.course === courseId,
  //   );
  const isEnrolled = (courseId: string) => myCourseIds.includes(courseId);

  async function loadMyCourses(){
    if (!currentUser) {
      setMyCourseIds([]);
      return;
    }
    try {
      const mine = (await client.findMyCourses()) as Course[];
      setMyCourseIds(mine.map((c) => c._id));
    } catch {
      setMyCourseIds([]);
    }
  }

  async function enroll(userId: string, courseId: string){
    await client.enrollIntoCourse(userId, courseId);
    await loadMyCourses();
  }

  async function unenroll(userId: string, courseId: string){
    await client.unenrollFromCourse(userId, courseId);
    await loadMyCourses();
  }
  const visibleCourses =
    showAllCourses || !currentUser
      ? courses
      : courses.filter((c) => isEnrolled(c._id));

  //after every item is finished, reflash the website

  async function loadCourses(){
    try {
      const { data} = await axiosWithCredentials.get(COURSE_API);
      setCourses(data);
    } catch {
      setCourses([]);
    }
  }

  // useEffect(() => {
  //   const load = async () => {
  //     setCourses(await client.findMyCourses());
  //   };
  //   load();
  // }, [currentUser]);

  useEffect(() => {
    void loadCourses();
  }, []);

  useEffect(() => {
    void loadMyCourses();
  }, [currentUser]);

  async function addCourse(){
    try {
      await axiosWithCredentials.post(`${HTTP_SERVER}/api/users/current/courses`, course);
      await loadCourses();
      await loadMyCourses();
    } catch {

    }
  }

  async function updateCourse(){
    await axiosWithCredentials.put(`${COURSE_API}/${course._id}`,course);
    await loadCourses()
  }

  async function deleteCourse(courseId: string){
    await axiosWithCredentials.delete(`${COURSE_API}/${courseId}`);
    await loadCourses();
  }

  return (
    <div id="wd-dashboard">
      <h1 id="wd-dashboard-title">Dashboard</h1> <hr />
      <h5 className="flex flex-wrap items-center gap-2">
        New Course
        <button
          type="button"
          className="rounded bg-neutral-700 px-3 py-1.5 text-sm font-medium text-white"
          id="wd-enrollments-toggle"
          onClick={() => setShowAllCourses(!showAllCourses)}
        >
          Enrollments
        </button>
        <button
          type="button"
          className="rounded bg-blue-600 px-3 py-1.5 text-sm font-medium text-white"
          id="wd-add-new-course-click"
          onClick={addCourse}
        >
          Add
        </button>
        <button
          type="button"
          className="rounded bg-yellow-400 px-3 py-1.5 text-sm font-medium"
          id="wd-update-course-click"
          onClick={updateCourse}
        >
          Update
        </button>
      </h5>
       <input
        className="mb-2 mt-2 block w-full max-w-xl rounded border border-neutral-300 px-3 py-1.5"
        value={course.name}
        onChange={(e) => setCourse({ ...course, name: e.target.value })}
        id="wd-course-name"
      />
      <textarea
        className="mb-3 block w-full max-w-xl rounded border border-neutral-300 px-3 py-1.5"
        rows={3}
        value={course.description}
        onChange={(e) =>
          setCourse({ ...course, description: e.target.value })
        }
        id="wd-course-description"
      />

      <input
        className="mb-2 mt-2 block w-full max-w-xl rounded border border-neutral-300 px-3 py-1.5"
        value={course.startDate}
        onChange={(e) => setCourse({ ...course, startDate: e.target.value })}
        id="wd-course-startDate"
      />
      <input
        className="mb-3 block w-full max-w-xl rounded border border-neutral-300 px-3 py-1.5"
        value={course.number}
        onChange={(e) => setCourse({ ...course, number: e.target.value })}
        id="wd-course-number"
      />
      <hr />
       <h2 id="wd-dashboard-published">Published Courses ({visibleCourses.length})</h2>
      <hr />


      {/*trun the dash board from horizontal to grid*/}
      <div id="wd-dashboard-courses" 
        className="grid grid-cols-1 gap-8 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4"
      >
        {visibleCourses.map(
          (a)=>(<CourseCard 
            key={a._id} 
            course={a}
            onEdit={() => setCourse(a)}
            enrolled={isEnrolled(a._id)}
            onToggleEnroll={
              showAllCourses && currentUser
                ? () =>
                    isEnrolled(a._id)
                      ? unenroll(currentUser._id, a._id)
                      : enroll(currentUser._id, a._id)
                : undefined
            }
            />)
        )}
        {/*<CourseCard
          id="1234"
          title="CS1234 React JS"
          subtitle="Full Stack software developer"
          image="/images/reactjs.jpg"
        />
        <CourseCard
          id="2345"
          title="CS2345 Node JS"
          subtitle="Server side JavaScript"
          image="/images/nodejs.jpg"
        />
        <CourseCard
          id="3456"
          title="CS3456 MongoDB"
          subtitle="NoSQL Databases"
          image="/images/mongodb.jpg"
        />
        <CourseCard
          id="6789"
          title="CS5610 Full Stack"
          subtitle="Web Application"
          image="/images/fullstack.jpg"
        />
        <CourseCard
          id="CS9999"
          title="CS9999 Sample Course"
          subtitle="Assistant-generated sample — not my course"
          image="/images/reactjs.jpg"
        />*/}
      </div>
    </div>
  );
}