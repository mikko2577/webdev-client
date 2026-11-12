"use client";

import { ReactNode, useState } from "react";
import {useParams} from "next/navigation";
import { FaAlignJustify} from "react-icons/fa6";
import CourseNavigation from "./Navigation";
import Breadcrumb from "./Breadcrumb";
// import { courses } from "../../database";
import {useCoursesStore} from "../../store/coursesStore";

export default function CoursesLayout({
  children,
  // params,
}: Readonly<{
  children: ReactNode;
  // params: Promise<{ cid: string }>;
}>) {
  // const { cid } = await params;
  const {cid} = useParams();
  const courseId = typeof cid === "string" ? cid : "";
  const courses = useCoursesStore((state) => state.courses);
  const course = courses.find((c) => c._id === cid);
  const [showCourseNav, setShowCourseNav] = useState(true);

  return (
    <div>
      <div id="wd-courses">
        <h2 className="text-2xl font-semibold text-red-600">
          <FaAlignJustify 
            // className="me-4 mb-1 inline text-xl"
            className="me-4 mb-1 inline cursor-pointer text-xl"
            onClick={()=> setShowCourseNav(!showCourseNav)}
            title="Toggle course navigation"
          />
          <Breadcrumb course={course} />
          {/*<span className="ms-2 text-sm">({course?._id})</span>*/}
        </h2>
        <hr className="my-3" />
        <div className="flex gap-4">
          {showCourseNav ? (
          <div className="hidden w-[140px] shrink-0 md:block">
            <CourseNavigation cid={courseId} />
          </div>
           ) : null}
          <div className="min-w-0 flex-1">{children}</div>
        </div>
      </div>
      {/*<div id="wd-courses">
      <h2>Courses {cid}</h2>
      <hr />
      <table>
        <tbody>
          <tr>
            <td valign="top" width="200">
              <CourseNavigation cid={cid} />
            </td>
            <td valign="top" width="100%">
              {children}
            </td>
          </tr>
        </tbody>
      </table>
    </div>*/}
    </div>
    
  );
}
