"use client";

import {
  useState,
  useEffect,
  useRef,
  useCallback,
} from "react";
import * as client from "../client";

export default function QuizTaking({
  quiz,
  isFaculty,
  onClose,
}: {
  quiz: any;
  isFaculty: boolean;
  onClose: () => void;
}) {
  const [accessCode, setAccessCode] = useState("");
  const [attempt, setAttempt] = useState<any>(null);
  const [started, setStarted] = useState(false);

  const [questions, setQuestions] = useState<any[]>([]);

  const [answers, setAnswers] = useState<
    Record<string, string>
  >({});

  const [currentIndex, setCurrentIndex] = useState(0);
  const [lockedQuestions, setLockedQuestions] =
    useState<string[]>([]);

  const [deadline, setDeadline] = useState<number | null>(
    null
  );

  const [remainingTime, setRemainingTime] =
    useState<number | null>(null);

  const [result, setResult] = useState<any>(null);
  const [error, setError] = useState("");
  const [starting, setStarting] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const submissionLock = useRef(false);
  const autoSubmitted = useRef(false);

  // Prepare questions and shuffle answer choices
  const prepareQuestions = () => {
    return (quiz.questions || []).map((question: any) => {
      let choices =
        question.qtype === "True false question"
          ? ["True", "False"]
          : [...(question.qanswers || [])];

      if (
        quiz.shuffleAnswers &&
        question.qtype === "Multiple Choice"
      ) {
        for (let i = choices.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));

          [choices[i], choices[j]] = [
            choices[j],
            choices[i],
          ];
        }
      }

      return {
        ...question,
        qanswers: choices,
      };
    });
  };

  // Start faculty preview or student attempt
  const startQuiz = async () => {
    try {
      setStarting(true);
      setError("");

      let startedAt = Date.now();

      if (!isFaculty) {
        const newAttempt = await client.startQuizAttempt(
          quiz._id,
          accessCode
        );

        setAttempt(newAttempt);

        startedAt = new Date(
          newAttempt.startedAt
        ).getTime();
      }

      setQuestions(prepareQuestions());
      setAnswers({});
      setCurrentIndex(0);
      setLockedQuestions([]);
      setResult(null);

      autoSubmitted.current = false;

      if (quiz.timeLimit) {
        const endTime =
          startedAt + Number(quiz.quizTime) * 60 * 1000;

        setDeadline(endTime);

        setRemainingTime(
          Math.max(
            0,
            Math.ceil((endTime - Date.now()) / 1000)
          )
        );
      } else {
        setDeadline(null);
        setRemainingTime(null);
      }

      setStarted(true);
    } catch (err: any) {
      const message = err.response?.data?.message;

      setError(
        typeof message === "string"
          ? message
          : "Unable to start quiz."
      );
    } finally {
      setStarting(false);
    }
  };

  // Update a student's answer
  const updateAnswer = (
    questionId: string,
    answer: string
  ) => {
    if (
      lockedQuestions.includes(questionId) ||
      submitting ||
      remainingTime === 0
    ) {
      return;
    }

    setAnswers((previous) => ({
      ...previous,
      [questionId]: answer,
    }));
  };

  // Submit answers for backend grading
  const submitQuiz = useCallback(async () => {
    if (
      !started ||
      result ||
      submissionLock.current
    ) {
      return;
    }

    if (!isFaculty && !attempt?._id) {
      setError("Quiz attempt was not started.");
      return;
    }

    submissionLock.current = true;

    try {
      setSubmitting(true);
      setError("");

      const submittedAnswers: client.QuizAnswer[] =
        questions.map((question: any) => ({
          questionId: question._id,
          answer: answers[question._id] || "",
        }));

      let submittedResult;

      if (isFaculty) {
        submittedResult = await client.previewQuiz(
          quiz._id,
          submittedAnswers
        );
      } else {
        submittedResult = await client.submitQuizAttempt(
          quiz._id,
          attempt._id,
          submittedAnswers
        );
      }

      setResult(submittedResult);
    } catch (err: any) {
      const message = err.response?.data?.message;

      setError(
        typeof message === "string"
          ? message
          : "Unable to submit quiz. Please try again."
      );
    } finally {
      setSubmitting(false);
      submissionLock.current = false;
    }
  }, [
    started,
    result,
    isFaculty,
    attempt,
    questions,
    answers,
    quiz._id,
  ]);

  // Countdown timer
  useEffect(() => {
    if (!started || result || deadline === null) {
      return;
    }

    const updateTimer = () => {
      setRemainingTime(
        Math.max(
          0,
          Math.ceil((deadline - Date.now()) / 1000)
        )
      );
    };

    updateTimer();

    const timer = setInterval(updateTimer, 1000);

    return () => clearInterval(timer);
  }, [started, result, deadline]);

  // Automatically submit when time expires
  useEffect(() => {
    if (
      started &&
      remainingTime === 0 &&
      !result &&
      !submitting &&
      !autoSubmitted.current
    ) {
      autoSubmitted.current = true;
      void submitQuiz();
    }
  }, [
    started,
    remainingTime,
    result,
    submitting,
    submitQuiz,
  ]);

  // Move to the next question
  const nextQuestion = () => {
    if (currentIndex >= questions.length - 1) {
      return;
    }

    if (quiz.lockQuestionsAfterAnswering) {
      const questionId = questions[currentIndex]._id;

      setLockedQuestions((previous) => [
        ...previous,
        questionId,
      ]);
    }

    setCurrentIndex(currentIndex + 1);
  };

  // Move to the previous question
  const previousQuestion = () => {
    if (
      currentIndex > 0 &&
      !quiz.lockQuestionsAfterAnswering
    ) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  // Format countdown and time spent
  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;

    return `${minutes}:${String(
      remainingSeconds
    ).padStart(2, "0")}`;
  };

  // Temporarily display rich-text content as plain text
  const plainText = (value: string) => {
    return (value || "").replace(/<[^>]*>/g, "");
  };

  // Count answered questions
  const answeredCount = questions.filter(
    (question: any) =>
      (answers[question._id] || "").trim() !== ""
  ).length;

  // Display one question
  const renderQuestion = (
    question: any,
    index: number
  ) => {
    const questionId = question._id;

    const disabled =
      lockedQuestions.includes(questionId) ||
      submitting ||
      remainingTime === 0;

    return (
      <div
        key={questionId}
        className="mb-5 rounded border border-gray-300"
      >

        {/* Question Header */}
        <div className="flex items-center justify-between border-b border-gray-300 bg-gray-100 p-3">

          <span className="font-semibold">
            {question.qtitle || `Question ${index + 1}`}
          </span>

          <span className="font-semibold">
            {question.qscore} pts
          </span>

        </div>

        {/* Question Content */}
        <div className="p-4">

          <div className="mb-4 whitespace-pre-wrap">
            {plainText(question.qdescription)}
          </div>

          {/* Multiple Choice and True/False */}
          {(question.qtype === "Multiple Choice" ||
            question.qtype === "True false question") && (
            <div className="space-y-3">

              {question.qanswers.map(
                (answer: string, answerIndex: number) => (
                  <label
                    key={answerIndex}
                    className="flex items-center gap-3 border-t border-gray-200 pt-3"
                  >

                    <input
                      type="radio"
                      name={`question-${questionId}`}
                      value={answer}
                      checked={
                        answers[questionId] === answer
                      }
                      disabled={disabled}
                      onChange={() =>
                        updateAnswer(questionId, answer)
                      }
                    />

                    <span>{answer}</span>

                  </label>
                )
              )}

            </div>
          )}

          {/* Fill in the Blank */}
          {question.qtype === "Fill in blanks" && (
            <input
              type="text"
              value={answers[questionId] || ""}
              placeholder="Enter your answer"
              disabled={disabled}
              onChange={(e) =>
                updateAnswer(
                  questionId,
                  e.target.value
                )
              }
              className="w-full rounded border border-gray-300 p-2 disabled:bg-gray-100"
            />
          )}

        </div>

      </div>
    );
  };

  // Quiz Results
  if (result) {
    return (
      <div id="wd-quiz-results">

        <h2 className="mb-4 text-2xl font-bold">
          {isFaculty ? "Preview Results" : "Quiz Results"}
        </h2>

        <div className="mb-5 rounded border border-gray-300 p-4">

          <h3 className="mb-3 text-xl font-semibold">
            {quiz.quizName}
          </h3>

          {result.score != null &&
            result.totalScore != null && (
              <p className="mb-2 text-lg">
                Score:{" "}
                <strong>
                  {result.score} / {result.totalScore}
                </strong>
              </p>
            )}

          {result.attemptNumber != null && (
            <p className="mb-2">
              Attempt: {result.attemptNumber}
            </p>
          )}

          {result.timeSpent != null && (
            <p className="mb-2">
              Time Spent: {formatTime(result.timeSpent)}
            </p>
          )}

          {result.submittedAt && (
            <p className="mb-2">
              Submitted:{" "}
              {new Date(
                result.submittedAt
              ).toLocaleString()}
            </p>
          )}

          {isFaculty && (
            <p className="mt-3 text-sm text-gray-500">
              This is a preview. No attempt was saved.
            </p>
          )}

        </div>

        {/* Graded Answers */}
        {result.answers?.map(
          (gradedAnswer: any, index: number) => {
            const question = questions.find(
              (q: any) =>
                q._id === gradedAnswer.questionId
            );

            return (
              <div
                key={gradedAnswer.questionId || index}
                className="mb-4 rounded border border-gray-300"
              >

                <div className="flex items-center justify-between border-b border-gray-300 bg-gray-100 p-3">

                  <span className="font-semibold">
                    {question?.qtitle ||
                      `Question ${index + 1}`}
                  </span>

                  {gradedAnswer.pointsEarned != null && (
                    <span>
                      {gradedAnswer.pointsEarned} /{" "}
                      {question?.qscore ?? "-"} pts
                    </span>
                  )}

                </div>

                <div className="space-y-2 p-4">

                  <p>
                    {plainText(
                      question?.qdescription || ""
                    )}
                  </p>

                  <p>
                    Your Answer:{" "}
                    <strong>
                      {gradedAnswer.answer ||
                        "Not answered"}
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

        <div className="flex justify-end">

          <button
            onClick={onClose}
            className="rounded bg-red-600 px-4 py-2 text-white hover:bg-red-700"
          >
            {isFaculty ? "Exit Preview" : "Back to Quiz"}
          </button>

        </div>

      </div>
    );
  }

  // Before starting the quiz
  if (!started) {
    return (
      <div id="wd-quiz-start">

        {isFaculty && (
          <div className="mb-4 rounded border border-yellow-300 bg-yellow-50 p-3">
            You are previewing this quiz as faculty.
          </div>
        )}

        <h2 className="mb-4 text-xl font-semibold">
          {isFaculty ? "Quiz Preview" : "Quiz Instructions"}
        </h2>

        <div className="mb-4 whitespace-pre-wrap">
          {plainText(quiz.instructions)}
        </div>

        <div className="mb-5 space-y-2">

          <p>
            <strong>Points:</strong> {quiz.totalScore}
          </p>

          <p>
            <strong>Questions:</strong>{" "}
            {quiz.questions?.length || 0}
          </p>

          <p>
            <strong>Time Limit:</strong>{" "}
            {quiz.timeLimit
              ? `${quiz.quizTime} Minutes`
              : "None"}
          </p>

          <p>
            <strong>Allowed Attempts:</strong>{" "}
            {quiz.allowMultiple
              ? quiz.howManyAttempts
              : 1}
          </p>

        </div>

        {/* Access Code */}
        {!isFaculty &&
          quiz.requiresAccessCode !== false && (
            <div className="mb-4">

              <label
                htmlFor="wd-attempt-access-code"
                className="mb-2 block font-semibold"
              >
                Access Code
                {quiz.requiresAccessCode !== true &&
                  " (if required)"}
              </label>

              <input
                id="wd-attempt-access-code"
                type="password"
                value={accessCode}
                onChange={(e) =>
                  setAccessCode(e.target.value)
                }
                className="rounded border border-gray-300 p-2"
              />

            </div>
          )}

        {error && (
          <div className="mb-4 text-red-600">
            {error}
          </div>
        )}

        <div className="flex flex-wrap gap-2">

          <button
            onClick={onClose}
            disabled={starting}
            className="rounded border border-gray-300 bg-gray-100 px-4 py-2 hover:bg-gray-200"
          >
            Cancel
          </button>

          <button
            id="wd-start-quiz"
            onClick={startQuiz}
            disabled={starting}
            className="rounded bg-red-600 px-4 py-2 text-white hover:bg-red-700 disabled:opacity-50"
          >
            {starting
              ? "Starting..."
              : isFaculty
                ? "Start Preview"
                : "Start Quiz"}
          </button>

        </div>

      </div>
    );
  }

  // Quiz Taking Interface
  return (
    <div id="wd-quiz-taking">

      {/* Faculty Preview Banner */}
      {isFaculty && (
        <div className="mb-4 rounded border border-yellow-300 bg-yellow-50 p-3">
          This is a preview of the published quiz.
          Your answers will not be saved.
        </div>
      )}

      {/* Instructions and Timer */}
      <div className="mb-5">

        <div className="mb-3 flex flex-wrap items-center justify-between gap-3">

          <h2 className="text-xl font-semibold">
            Quiz Instructions
          </h2>

          {remainingTime !== null && (
            <div
              className={`rounded border px-3 py-2 font-semibold ${
                remainingTime <= 60
                  ? "border-red-300 bg-red-50 text-red-600"
                  : "border-gray-300 bg-gray-100"
              }`}
            >
              Time Remaining: {formatTime(remainingTime)}
            </div>
          )}

        </div>

        <div className="whitespace-pre-wrap">
          {plainText(quiz.instructions)}
        </div>

      </div>

      <hr className="mb-5 border-gray-300" />

      {/* Display Questions */}
      {quiz.oneQuestionAtATime ? (
        <div>

          <p className="mb-3 text-sm text-gray-500">
            Question {currentIndex + 1} of{" "}
            {questions.length}
          </p>

          {questions[currentIndex] &&
            renderQuestion(
              questions[currentIndex],
              currentIndex
            )}

          {/* Question Navigation */}
          <div className="mb-5 flex justify-between">

            <button
              onClick={previousQuestion}
              disabled={
                currentIndex === 0 ||
                quiz.lockQuestionsAfterAnswering ||
                submitting ||
                remainingTime === 0
              }
              className="rounded border border-gray-300 bg-gray-100 px-4 py-2 hover:bg-gray-200 disabled:opacity-50"
            >
              Previous
            </button>

            <button
              onClick={nextQuestion}
              disabled={
                currentIndex >= questions.length - 1 ||
                submitting ||
                remainingTime === 0
              }
              className="rounded border border-gray-300 bg-gray-100 px-4 py-2 hover:bg-gray-200 disabled:opacity-50"
            >
              Next
            </button>

          </div>

        </div>
      ) : (
        <div>
          {questions.map(
            (question: any, index: number) =>
              renderQuestion(question, index)
          )}
        </div>
      )}

      {/* Error Message */}
      {error && (
        <div className="mb-4 text-red-600">
          {error}
        </div>
      )}

      {/* Submit Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded border border-gray-300 p-4">

        <span className="text-sm text-gray-500">
          {answeredCount} of {questions.length} questions
          answered
        </span>

        <div className="flex gap-2">

          {isFaculty && (
            <button
              onClick={onClose}
              disabled={submitting}
              className="rounded border border-gray-300 bg-gray-100 px-4 py-2 hover:bg-gray-200"
            >
              Exit Preview
            </button>
          )}

          <button
            id="wd-submit-quiz"
            onClick={() => void submitQuiz()}
            disabled={submitting}
            className="rounded bg-red-600 px-4 py-2 text-white hover:bg-red-700 disabled:opacity-50"
          >
            {submitting ? "Submitting..." : "Submit Quiz"}
          </button>

        </div>

      </div>

    </div>
  );
}