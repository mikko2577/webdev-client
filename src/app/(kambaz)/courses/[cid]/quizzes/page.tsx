"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { useAccountContext } from "../../../account/AccountContext";
import * as client from "./client";

export default function Quizzes(){
const { cid } = useParams<{ cid: string }>();
  const router = useRouter();
  const { currentUser } = useAccountContext();
  const isFaculty = currentUser?.role === "FACULTY";
  const [quizzes, setQuizzes] = useState<any[]>([]);
  const [openMenu, setOpenMenu] = useState("");
  const [sortBy, setSortBy] = useState("");
  const [latestAttempts, setLatestAttempts] = useState<
  Record<string, any>
  >({});
  const QUIZZES_PATH = `/courses/${cid}/quizzes`;
  useEffect(() => {
    const load = async () => {
      setQuizzes(await client.findQuizzesForCourse(cid));
    };
    load();
  }, [cid]);
  useEffect(() => {
  if (!currentUser || isFaculty || quizzes.length === 0) {
    setLatestAttempts({});
    return;
  }

  let cancelled = false;

  const loadLatestAttempts = async () => {
    setLatestAttempts({});

    const attempts: Record<string, any> = {};

    await Promise.all(
      quizzes.map(async (quiz: any) => {
        try {
          attempts[quiz._id] =
            await client.findLatestQuizAttempt(quiz._id);
        } catch {
          attempts[quiz._id] = undefined;
        }
      })
    );

    if (!cancelled) {
      setLatestAttempts(attempts);
    }
  };

  loadLatestAttempts();

  return () => {
    cancelled = true;
  };
}, [quizzes, currentUser, isFaculty]);
  const onAddQuiz = async () => {
    const quiz = await client.createQuiz(cid, {
      quizName: "Unnamed Quiz",
    });
    router.push(`${QUIZZES_PATH}/${quiz._id}/editor`);
  };
  const onDeleteQuiz = async (qid: string) => {
    await client.deleteQuiz(qid);
    setQuizzes(
      quizzes.filter((quiz) => quiz._id !== qid)
    );
    setOpenMenu("");
  };

  const onPublishQuiz = async (quiz: any) => {
    await client.publishQuiz(quiz._id, !quiz.published);
    setQuizzes(
      quizzes.map((q) =>
        q._id === quiz._id
          ? { ...q, published: !q.published }
          : q
      )
    );
    setOpenMenu("");
  };
  const formatDate = (date: string) => {
    if (!date) return "";
    return new Date(date).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
    });
  };

  const getAvailability = (quiz: any) => {
    const now = new Date();
    if (quiz.until && now > new Date(quiz.until)) {
      return "Closed";
    }
    if (quiz.available && now < new Date(quiz.available)) {
      return `Not available until ${formatDate(quiz.available)}`;
    }
    return "Available";
  };
  const sortedQuizzes = [...quizzes].sort((a, b) => {
    if (sortBy === "name") {
      return a.quizName.localeCompare(b.quizName);
    }
    if (sortBy === "due") {
      return (
        new Date(a.quizDue || 0).getTime() -
        new Date(b.quizDue || 0).getTime()
      );
    }
    if (sortBy === "available") {
      return (
        new Date(a.available || 0).getTime() -
        new Date(b.available || 0).getTime()
      );
    }
    return 0;
  });

  return(
  	<div id="wd-quizzes">
  		{isFaculty && (
        <div
          id="wd-quizzes-controls"
          className="mb-3 flex flex-wrap items-center justify-end gap-2"
        >
          <button
            id="wd-add-quiz"
            onClick={onAddQuiz}
            className="rounded bg-red-600 px-4 py-2 text-white hover:bg-red-700"
          >
            + Quiz
          </button>
        </div>
      )}
      <hr className="mb-4 border-gray-300" />

      <div className="border border-gray-300">
        <h2 className="bg-gray-200 p-3 text-lg font-bold">
          Quizzes
        </h2>
        {sortedQuizzes.length === 0 && (
          <div className="p-4 text-center text-gray-500">
            {isFaculty
              ? "No quizzes yet. Click + Quiz to add a quiz."
              : "No quizzes available."}
          </div>
        )}
        <ul
          id="wd-quizzes-list"
          className="m-0 list-none p-0"
        >
          {sortedQuizzes.map((quiz) => (
            <li
              key={quiz._id}
              className="flex items-center justify-between gap-3 border-b border-gray-300 border-l-4 border-l-green-600 p-4"
            >
              {/* Quiz Information */}
              <div className="flex-1">
                <Link
                  href={`${QUIZZES_PATH}/${quiz._id}`}
                  className="font-bold text-gray-800 hover:underline"
                >
                  {quiz.quizName}
                </Link>
                <div className="mt-1 flex flex-wrap items-center gap-2 text-sm text-gray-600">
                  <span className="font-semibold">
                    {getAvailability(quiz)}
                  </span>
        		{quiz.quizDue && (
                    <>
                      <span>|</span>
                      <span>
                        <strong>Due</strong>{" "}
                        {formatDate(quiz.quizDue)}
                      </span>
                    </>
                  )}
                  <span>|</span>
                  <span>
                    {quiz.totalScore || 0} pts
                  </span>
                  <span>|</span>
                  <span>
                    {quiz.questions?.length || 0} Questions
                  </span>
                  {!isFaculty &&
                  latestAttempts[quiz._id]?.score != null && (
                    <span>
                      | Score:{" "}
                      {latestAttempts[quiz._id].score}/
                      {latestAttempts[quiz._id].totalScore}
                    </span>
                  )}
                </div>
              </div>
              {isFaculty && (
                <div className="flex items-center gap-3">
                  {/* Publish / Unpublish */}
                  <button
                    onClick={() => onPublishQuiz(quiz)}
                    title={
                      quiz.published
                        ? "Unpublish"
                        : "Publish"
                    }
                    className={`text-xl ${
                      quiz.published
                        ? "text-green-600"
                        : "text-gray-500"
                    }`}
                  >
                    {quiz.published ? "✓" : "⊘"}
                  </button>
                  <div className="relative">
                    <button
                      onClick={() =>
                        setOpenMenu(
                          openMenu === quiz._id
                            ? ""
                            : quiz._id
                        )
                      }
                      className="px-2 text-xl font-bold"
                      title="Quiz options"
                    >
                      ⋮
                    </button>
                    {openMenu === quiz._id && (
                      <div className="absolute right-0 z-10 w-44 rounded border border-gray-300 bg-white shadow-md">
                        <Link
                          href={`${QUIZZES_PATH}/${quiz._id}`}
                          className="block px-4 py-2 hover:bg-gray-100"
                        >
                          Edit
                        </Link>
                		<button
                          onClick={() => onDeleteQuiz(quiz._id)}
                          className="block w-full px-4 py-2 text-left hover:bg-gray-100"
                        >
                          Delete
                        </button>
                        <button
                          onClick={() => onPublishQuiz(quiz)}
                          className="block w-full px-4 py-2 text-left hover:bg-gray-100"
                        >
                          {quiz.published
                            ? "Unpublish"
                            : "Publish"}
                        </button>
                        <hr className="border-gray-200" />
                        <div className="px-4 py-2 text-sm font-semibold">
                          Sort by
                        </div>

                       <button
                          onClick={() => {
                            setSortBy("name");
                            setOpenMenu("");
                          }}
                          className="block w-full px-4 py-2 text-left hover:bg-gray-100"
                        >
                          Name
                        </button>
                        <button
                          onClick={() => {
                            setSortBy("due");
                            setOpenMenu("");
                          }}
                          className="block w-full px-4 py-2 text-left hover:bg-gray-100"
                        >
                          Due Date
                        </button>
                        <button
                          onClick={() => {
                            setSortBy("available");
                            setOpenMenu("");
                          }}
                          className="block w-full px-4 py-2 text-left hover:bg-gray-100"
                        >
                          Available Date
                        </button>
                      </div>
                    )}
                    </div>
                </div>
              )}
            </li>
          ))}
        </ul>
      </div>

  	</div>
  )
}