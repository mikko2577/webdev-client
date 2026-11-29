"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { FaPlus, FaSearch } from "react-icons/fa";
import AssignmentItem from "./AssignmentItem";
import { useAssignmentsStore } from "../../../store/assignmentsStore";
import { useAccountContext } from "../../../account/AccountContext";
import * as client from "../../client";

export default function Assignments() {
  const { cid } = useParams<{ cid: string }>();
  const { currentUser } = useAccountContext();
  const isFaculty = currentUser?.role === "FACULTY";
  const allAssignments = useAssignmentsStore((state) => state.assignments);
  const deleteAssignment = useAssignmentsStore((state) => state.deleteAssignment,);
  const setAssignments = useAssignmentsStore((state) => state.setAssignments);
  const addAssignment = useAssignmentsStore((state) => state.addAssignment);
  const updateAssignment = useAssignmentsStore((state) => state.updateAssignment);
  const deleteAssignment = useAssignmentsStore((state) => state.deleteAssignment);
  
  const assignments = allAssignments.filter(
    (a) => (a.course === cid)
  )

  useEffect(() => {
    const load = async () => {
    setAssignments(await client.findAssignmentsForCourse(courseId));
  };
  load();
  }, [courseId]);
  ...
    const onAddAssignment = async () => {
    const created = await client.createAssignmentForCourse(courseId, draft);
    addAssignment(created);
  };
    const onUpdateAssignment = async (assignment) => {
    const saved = await client.updateAssignment(assignment);
    updateAssignment(saved);
  };
    const onDeleteAssignment = async (assignmentId: string) => {
    await client.deleteAssignment(assignmentId);
    deleteAssignment(assignmentId);

    return (
    <div id="wd-assignments">
      {/* search input, + Group, + Assignment */}
      {/* h3 wd-assignments-title */}
    <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
      <div className="relative">
      <FaSearch className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-neutral-500" />
      <input 
        id="wd-search-assignment" 
        placeholder="Search for Assignments" 
        className="rounded border py-1.5 pr-3 pl-9 text-sm"
      />
      </div>

      <button 
        id="wd-assignments-button1">+group</button>
      {isFaculty && (
        <Link
          id="wd-assignments-button2"
          href={`/courses/${cid}/assignments/new`}
          className="rounded bg-red-600 px-3 py-1 text-sm text-white no-underline"
        >
          +Assignment
        </Link>
      )}
    <h3
      id="wd-assignments-title"
      className="mb-3 flex items-center justify-between rounded bg-neutral-200 p-3 text-lg"
      >
      <span>ASSIGNMENTS 40% of Total</span>
      {isFaculty && (
        <Link
          href={`/courses/${cid}/assignments/new`}
          className="rounded border bg-white px-2 py-0.5 text-sm"
        >
          <FaPlus />
        </Link>
      )}
    </h3>
     <ul id="wd-assignment-list" className="m-0 list-none p-0">
        {assignments.map((assignment) => (
          <AssignmentItem
            key={assignment._id}
            cid={cid}
            aid={assignment._id}
            title={assignment.title}
            details={`Multiple Modules | Not available until ${assignment.available} | Due ${assignment.due} | ${assignment.points} pts`}
            onDelete={
              isFaculty
                ? () => {
                    if (confirm(`Delete assignment "${assignment.title}"?`)) {
                      deleteAssignment(assignment._id);
                    }
                  }
                : undefined
            }
          />
        ))}
      </ul>
      {/*<ul id="wd-assignment-list" className="m-0 list-none p-0">
        {/* at least three AssignmentItems using cid *
        <AssignmentItem 
          cid={cid} 
          aid="a1" 
          title="A1 - ENV + HTML"
          details="Multiple Modules | Not available until May 6 at 12:00am |
          Due september 30 at 11:59 100pts">
        </AssignmentItem>
        <AssignmentItem 
          cid={cid} 
          aid="a2" 
          title="A2 - CSS + TAILWIND"
          details="Multiple Modules | Not available until May 13 at 12:00am |
          Due september 30 at 11:59 100pts">
        </AssignmentItem>
        <AssignmentItem 
          cid={cid} 
          aid="a3" 
          title="A3 - JAVASCRIPT + REACT"
          details="Multiple Modules | Not available until May 20 at 12:00am |
          Due september 30 at 11:59 100pts">
        </AssignmentItem>

        <AssignmentItem
          cid={cid}
          aid="a3"
          title="A4 - My + ASSIGNMENT"
          details="Multiple Modules | Not available until May 20 at 12:00am |
          Due september 30 at 11:59 100pts">
        </AssignmentItem>
        <AssignmentItem
          cid={cid}
          aid="ai-a"
          title="A9 - Sample assignment"
          details="Multiple Modules | Not available until May 6 at 12:00am |
          Due september 30 at 11:59 100pts">
        </AssignmentItem>
      </ul>*/}
    
    </div>
  </div>
  );
}