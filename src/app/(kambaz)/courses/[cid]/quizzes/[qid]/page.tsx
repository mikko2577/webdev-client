"use client";

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { useAccountContext } from "../../../../account/AccountContext";
import * as client from "../client";
// import DetailsEditor from "./DetailsEditor";
import QuizTaking from "./QuizTaking";

export default function QuizDetails() {
  const { cid, qid } = useParams<{
    cid: string;
    qid: string;
  }>();

  const { currentUser } = useAccountContext();
  const isFaculty = currentUser?.role === "FACULTY";

  const [quiz, setQuiz] = useState<any>(null);
  const [error, setError] = useState("");
  const [takingQuiz, setTakingQuiz] = useState(false);
  const [latestAttempt, setLatestAttempt] = useState<any>(null);
  const [attemptError, setAttemptError] = useState("");
  const [loadingAttempt, setLoadingAttempt] = useState(true);

  const QUIZZES_PATH = `/courses/${cid}/quizzes`;

  useEffect(() => {
    const load = async () => {
      try {
        setError("");
        setQuiz(await client.findQuizById(qid));
      } catch {
        setError("Unable to load quiz.");
      }
    };

    load();
  }, [qid]);
  useEffect(() => {
  if (!currentUser || isFaculty || takingQuiz) {
    return;
  }

  const loadLatestAttempt = async () => {
    try {
      setLoadingAttempt(true);
      setAttemptError("");
      setLatestAttempt(null);

      const attempt = await client.findLatestQuizAttempt(qid);

      setLatestAttempt(attempt);
    } catch {
      setAttemptError("Unable to load quiz results.");
    } finally {
      setLoadingAttempt(false);
    }
  };

  loadLatestAttempt();
}, [qid, currentUser, isFaculty, takingQuiz]);

  const formatDate = (date: string) => {
    if (!date) return "-";

    return new Date(date).toLocaleString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
      hour: "numeric",
      minute: "2-digit",
    });
  };

  const yesNo = (value: boolean) => {
    return value ? "Yes" : "No";
  };

  if (error) {
    return <div className="text-red-600">{error}</div>;
  }

  if (!quiz) {
    return <div>Loading quiz...</div>;
  }
  const allowedAttempts = quiz.allowMultiple
  ? Number(quiz.howManyAttempts)
  : 1;

  const usedAttempts = latestAttempt?.attemptNumber || 0;

  const canTakeQuiz = usedAttempts < allowedAttempts;

  const details = [
    ["Quiz Type", quiz.quizType],
    ["Points", quiz.totalScore],
    ["Assignment Group", quiz.assignmentGroup],
    ["Shuffle Answers", yesNo(quiz.shuffleAnswers)],
    [
      "Time Limit",
      quiz.timeLimit ? `${quiz.quizTime} Minutes` : "None",
    ],
    ["Multiple Attempts", yesNo(quiz.allowMultiple)],
    [
      "How Many Attempts",
      quiz.allowMultiple ? quiz.howManyAttempts : 1,
    ],
    ["Show Correct Answers", quiz.showCorrectAnswers],
    ["Access Code", quiz.accessCode || "-"],
    ["One Question at a Time", yesNo(quiz.oneQuestionAtATime)],
    ["Webcam Required", yesNo(quiz.webCamRequired)],
    [
      "Lock Questions After Answering",
      yesNo(quiz.lockQuestionsAfterAnswering),
    ],
    ["Due Date", formatDate(quiz.quizDue)],
    ["Available Date", formatDate(quiz.available)],
    ["Until Date", formatDate(quiz.until)],
  ];

  return (
    <div id="wd-quiz-details">

      {/* Faculty Controls */}
      {isFaculty && !takingQuiz && (
        <div className="mb-3 flex flex-wrap items-center justify-end gap-2">

          <span
            className={
              quiz.published
                ? "font-semibold text-green-600"
                : "font-semibold text-gray-500"
            }
          >
            {quiz.published ? "✓ Published" : "⊘ Unpublished"}
          </span>

          <button
            id="wd-preview-quiz"
            onClick={() => setTakingQuiz(true)}
            className="rounded border border-gray-300 bg-gray-100 px-4 py-2 hover:bg-gray-200"
          >
            Preview
          </button>

          <Link
            id="wd-edit-quiz"
            href={`${QUIZZES_PATH}/${qid}/editor`}
            className="rounded border border-gray-300 bg-gray-100 px-4 py-2 hover:bg-gray-200"
          >
            Edit
          </Link>

        </div>
      )}

      <hr className="mb-4 border-gray-300" />

      {/* Quiz Title */}
      <h1
        id="wd-quiz-title"
        className="mb-4 text-2xl font-bold"
      >
        {quiz.quizName}
      </h1>

      {/* Faculty Preview / Student Taking Quiz */}
      {takingQuiz ? (
        <QuizTaking
          quiz={quiz}
          isFaculty={isFaculty}
          onClose={() => setTakingQuiz(false)}
        />
      ) : isFaculty ? (

        /* Faculty Quiz Details */
        <div>

          <table className="mb-4 text-sm">
            <tbody>
              {details.map(([label, value]) => (
                <tr key={label}>

                  <td className="px-4 py-2 text-right font-bold">
                    {label}
                  </td>

                  <td className="px-4 py-2">
                    {value}
                  </td>

                </tr>
              ))}
            </tbody>
          </table>

        </div>

      ) : (

        /* Student View */
        <div id="wd-student-quiz-details">

  {/* Quiz Information */}
  <div className="mb-4 flex flex-wrap gap-6 border-b border-gray-300 py-3">

    <span>
      <strong>Points:</strong> {quiz.totalScore}
    </span>

    <span>
      <strong>Questions:</strong> {quiz.questions?.length || 0}
    </span>

    <span>
      <strong>Time Limit:</strong>{" "}
      {quiz.timeLimit ? `${quiz.quizTime} Minutes` : "None"}
    </span>

    <span>
      <strong>Allowed Attempts:</strong> {allowedAttempts}
    </span>

  </div>

  {/* Loading and Error */}
  {loadingAttempt && (
    <p className="mb-4 text-gray-500">
      Loading quiz results...
    </p>
  )}

  {attemptError && (
    <p className="mb-4 text-red-600">
      {attemptError}
    </p>
  )}

  {/* Latest Attempt */}
  {latestAttempt && (
    <div className="mb-5">

      <h2 className="mb-3 text-xl font-semibold">
        Latest Attempt
      </h2>

      <table className="mb-5 w-full border-collapse">

        <tbody>

          <tr className="border-b border-gray-300">
            <td className="p-3 font-semibold">Attempt</td>
            <td className="p-3">
              {latestAttempt.attemptNumber}
            </td>
          </tr>

          {latestAttempt.score != null &&
            latestAttempt.totalScore != null && (
              <tr className="border-b border-gray-300">
                <td className="p-3 font-semibold">Score</td>
                <td className="p-3">
                  {latestAttempt.score} out of{" "}
                  {latestAttempt.totalScore}
                </td>
              </tr>
            )}

          {latestAttempt.timeSpent != null && (
            <tr className="border-b border-gray-300">
              <td className="p-3 font-semibold">Time Spent</td>
              <td className="p-3">
                {Math.floor(latestAttempt.timeSpent / 60)} Minutes,{" "}
                {latestAttempt.timeSpent % 60} Seconds
              </td>
            </tr>
          )}

          <tr className="border-b border-gray-300">
            <td className="p-3 font-semibold">Submitted</td>
            <td className="p-3">
              {formatDate(latestAttempt.submittedAt)}
            </td>
          </tr>

        </tbody>

      </table>

      {/* Question Results */}
      {latestAttempt.answers?.length > 0 && (
        <h2 className="mb-3 text-xl font-semibold">
          Quiz Results
        </h2>
      )}

      {latestAttempt.answers?.map(
        (gradedAnswer: any, index: number) => {

          const question = quiz.questions?.find(
            (q: any) => q._id === gradedAnswer.questionId
          );

          return (
            <div
              key={gradedAnswer.questionId}
              className="mb-4 rounded border border-gray-300"
            >

              {/* Question Header */}
              <div className="flex items-center justify-between border-b border-gray-300 bg-gray-100 p-3">

                <span className="font-semibold">
                  {question?.qtitle || `Question ${index + 1}`}
                </span>

                {gradedAnswer.pointsEarned != null && (
                  <span>
                    {gradedAnswer.pointsEarned} /{" "}
                    {question?.qscore ?? "-"} pts
                  </span>
                )}

              </div>

              {/* Question Content */}
              <div className="space-y-2 p-4">

                <p>
                  {(question?.qdescription || "").replace(
                    /<[^>]*>/g,
                    ""
                  )}
                </p>

                <p>
                  Your Answer:{" "}
                  <strong>
                    {gradedAnswer.answer || "Not answered"}
                  </strong>
                </p>

                {gradedAnswer.isCorrect === true && (
                  <p className="font-semibold text-green-600">
                    ✓ Correct
                  </p>
                )}

                {gradedAnswer.isCorrect === false && (
                  <p className="font-semibold text-red-600">
                    ✗ Incorrect
                  </p>
                )}

              </div>

            </div>
          );
        }
      )}

    </div>
  )}

  {/* Take Quiz Button */}
  {!loadingAttempt && !attemptError && (
    <div className="my-6 text-center">

      {canTakeQuiz ? (
        <button
          id="wd-take-quiz"
          onClick={() => setTakingQuiz(true)}
          className="rounded bg-red-600 px-4 py-2 text-white hover:bg-red-700"
        >
          {latestAttempt
            ? "Take the Quiz Again"
            : "Take the Quiz"}
        </button>
      ) : (
        <p className="font-semibold text-gray-600">
          You have no remaining attempts.
        </p>
      )}

    </div>
  )}

</div>

      )}

      <hr className="my-4 border-gray-300" />

      <Link
        href={QUIZZES_PATH}
        className="text-red-600 hover:underline"
      >
        Back to Quizzes
      </Link>

    </div>
  );
}