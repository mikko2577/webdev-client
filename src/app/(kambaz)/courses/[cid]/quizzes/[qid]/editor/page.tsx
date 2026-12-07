"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { useAccountContext } from "../../../../../account/AccountContext";
import * as client from "../../client";
import DetailsEditor from "./DetailsEditor";
import QuestionsEditor from "./QuestionsEditor";

export default function QuizEditor() {
  const { cid, qid } = useParams<{
    cid: string;
    qid: string;
  }>();

  const router = useRouter();
  const { currentUser } = useAccountContext();
  const isFaculty = currentUser?.role === "FACULTY";

  const [quiz, setQuiz] = useState<any>(null);
  const [activeTab, setActiveTab] = useState("Details");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  const QUIZZES_PATH = `/courses/${cid}/quizzes`;

  useEffect(() => {
    const load = async () => {
      try {
        setQuiz(await client.findQuizById(qid));
      } catch {
        setError("Unable to load quiz.");
      }
    };

    if (isFaculty) {
      load();
    }
  }, [qid, isFaculty]);

  const saveQuiz = async (publish: boolean) => {
    try {
      setSaving(true);
      setError("");

      const totalScore = quiz.questions.reduce(
        (total: number, question: any) =>
          total + Number(question.qscore),
        0
      );

      const updatedQuiz = {
        ...quiz,
        totalScore,
      };

      await client.updateQuiz(updatedQuiz);

      if (publish) {
        await client.publishQuiz(qid, true);
        router.push(QUIZZES_PATH);
      } else {
        router.push(`${QUIZZES_PATH}/${qid}`);
      }
    } catch {
      setError("Unable to save quiz.");
    } finally {
      setSaving(false);
    }
  };

  const cancel = () => {
    router.push(QUIZZES_PATH);
  };

  if (!isFaculty) {
    return (
      <div className="text-red-600">
        Only faculty can edit quizzes.
      </div>
    );
  }

  if (!quiz) {
    return <div>{error || "Loading quiz..."}</div>;
  }

  const totalScore = quiz.questions.reduce(
    (total: number, question: any) =>
      total + Number(question.qscore),
    0
  );

  return (
    <div id="wd-quiz-editor">

      {/* Quiz Status and Points */}
      <div className="mb-3 flex items-center justify-end gap-4">

        <span className="font-semibold">
          Points {totalScore}
        </span>

        <span
          className={
            quiz.published
              ? "font-semibold text-green-600"
              : "font-semibold text-gray-500"
          }
        >
          {quiz.published ? "✓ Published" : "⊘ Unpublished"}
        </span>

      </div>

      <hr className="mb-4 border-gray-300" />

      {/* Details and Questions Tabs */}
      <div className="mb-4 flex border-b border-gray-300">

        <button
          id="wd-details-tab"
          onClick={() => setActiveTab("Details")}
          className={`px-4 py-2 ${
            activeTab === "Details"
              ? "border-b-2 border-black font-semibold"
              : "text-red-600"
          }`}
        >
          Details
        </button>

        <button
          id="wd-questions-tab"
          onClick={() => setActiveTab("Questions")}
          className={`px-4 py-2 ${
            activeTab === "Questions"
              ? "border-b-2 border-black font-semibold"
              : "text-red-600"
          }`}
        >
          Questions
        </button>

      </div>

      {/* Error Message */}
      {error && (
        <div className="mb-4 text-red-600">
          {error}
        </div>
      )}

      {/* Tab Content */}
      
          {activeTab === "Details" ? (
            <DetailsEditor
              quiz={quiz}
              setQuiz={setQuiz}
            />
          ) : (
           <QuestionsEditor
              quiz={quiz}
              setQuiz={setQuiz}
            />
    
      )}

      <hr className="my-4 border-gray-300" />

      {/* Editor Controls */}
      <div className="flex flex-wrap justify-end gap-2">

        <button
          id="wd-cancel-quiz"
          onClick={cancel}
          disabled={saving}
          className="rounded border border-gray-300 bg-gray-100 px-4 py-2 hover:bg-gray-200 disabled:opacity-50"
        >
          Cancel
        </button>

        <button
          id="wd-save-publish-quiz"
          onClick={() => saveQuiz(true)}
          disabled={saving}
          className="rounded border border-gray-300 bg-gray-100 px-4 py-2 hover:bg-gray-200 disabled:opacity-50"
        >
          Save & Publish
        </button>

        <button
          id="wd-save-quiz"
          onClick={() => saveQuiz(false)}
          disabled={saving}
          className="rounded bg-red-600 px-4 py-2 text-white hover:bg-red-700 disabled:opacity-50"
        >
          Save
        </button>

      </div>

    </div>
  );
}