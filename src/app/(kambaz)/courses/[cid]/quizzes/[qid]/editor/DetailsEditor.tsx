"use client";

import { useEffect, useRef } from "react";

export default function DetailsEditor({
  quiz,
  setQuiz,
}: {
  quiz: any;
  setQuiz: (quiz: any) => void;
}) {
  const instructionsRef = useRef<HTMLDivElement>(null);

  const inputClass =
    "rounded border border-gray-300 p-2";

  const updateField = (field: string, value: any) => {
    setQuiz({
      ...quiz,
      [field]: value,
    });
  };

  useEffect(() => {
    if (instructionsRef.current) {
      instructionsRef.current.innerHTML =
        quiz.instructions || "";
    }
  }, []);

  const formatInstructions = (command: string) => {
    instructionsRef.current?.focus();
    document.execCommand(command, false);

    updateField(
      "instructions",
      instructionsRef.current?.innerHTML || ""
    );
  };

  const formatDate = (value: string) => {
    if (!value) return "";

    const date = new Date(value);

    if (Number.isNaN(date.getTime())) return "";

    const localDate = new Date(
      date.getTime() - date.getTimezoneOffset() * 60000
    );

    return localDate.toISOString().slice(0, 16);
  };

  const updateDate = (field: string, value: string) => {
    updateField(
      field,
      value ? new Date(value).toISOString() : null
    );
  };

  return (
    <div id="wd-quiz-details-editor">

      {/* Quiz Title */}
      <div className="mb-4">
        <input
          id="wd-quiz-name"
          type="text"
          placeholder="Unnamed Quiz"
          value={quiz.quizName}
          onChange={(e) =>
            updateField("quizName", e.target.value)
          }
          className={`${inputClass} w-full`}
        />
      </div>

      {/* Quiz Instructions */}
      <div className="mb-5">

        <label className="mb-2 block font-semibold">
          Quiz Instructions:
        </label>

        <div className="rounded border border-gray-300">

          {/* WYSIWYG Toolbar */}
          <div className="flex flex-wrap gap-2 border-b border-gray-300 bg-gray-100 p-2">

            <button
              type="button"
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => formatInstructions("bold")}
              className="rounded px-3 py-1 font-bold hover:bg-gray-200"
              title="Bold"
            >
              B
            </button>

            <button
              type="button"
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => formatInstructions("italic")}
              className="rounded px-3 py-1 italic hover:bg-gray-200"
              title="Italic"
            >
              I
            </button>

            <button
              type="button"
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => formatInstructions("underline")}
              className="rounded px-3 py-1 underline hover:bg-gray-200"
              title="Underline"
            >
              U
            </button>

            <button
              type="button"
              onMouseDown={(e) => e.preventDefault()}
              onClick={() =>
                formatInstructions("insertUnorderedList")
              }
              className="rounded px-3 py-1 hover:bg-gray-200"
            >
              Bullets
            </button>

            <button
              type="button"
              onMouseDown={(e) => e.preventDefault()}
              onClick={() =>
                formatInstructions("insertOrderedList")
              }
              className="rounded px-3 py-1 hover:bg-gray-200"
            >
              Numbering
            </button>

          </div>

          {/* Editable Instructions */}
          <div
            id="wd-quiz-instructions"
            ref={instructionsRef}
            contentEditable
            suppressContentEditableWarning
            role="textbox"
            aria-label="Quiz Instructions"
            aria-multiline="true"
            onInput={(e) =>
              updateField(
                "instructions",
                e.currentTarget.innerHTML
              )
            }
            className="min-h-40 p-3 outline-none [&_ol]:list-decimal [&_ol]:pl-6 [&_ul]:list-disc [&_ul]:pl-6"
          />

        </div>
      </div>

      {/* Quiz Type */}
      <div className="mb-4 flex flex-wrap items-center gap-3">

        <label
          htmlFor="wd-quiz-type"
          className="w-44 font-semibold"
        >
          Quiz Type
        </label>

        <select
          id="wd-quiz-type"
          value={quiz.quizType}
          onChange={(e) =>
            updateField("quizType", e.target.value)
          }
          className={`${inputClass} w-64`}
        >
          <option>Graded Quiz</option>
          <option>Practice Quiz</option>
          <option>Graded Survey</option>
          <option>Ungraded Survey</option>
        </select>

      </div>

      {/* Assignment Group */}
      <div className="mb-4 flex flex-wrap items-center gap-3">

        <label
          htmlFor="wd-assignment-group"
          className="w-44 font-semibold"
        >
          Assignment Group
        </label>

        <select
          id="wd-assignment-group"
          value={quiz.assignmentGroup}
          onChange={(e) =>
            updateField("assignmentGroup", e.target.value)
          }
          className={`${inputClass} w-64`}
        >
          <option>Quizzes</option>
          <option>Exams</option>
          <option>Assignments</option>
          <option>Project</option>
        </select>

      </div>

      {/* Quiz Options */}
      <div className="mb-5">

        <h3 className="mb-3 font-bold">Options</h3>

        <div className="space-y-4">

          {/* Shuffle Answers */}
          <label className="flex items-center gap-2">

            <input
              id="wd-shuffle-answers"
              type="checkbox"
              checked={quiz.shuffleAnswers}
              onChange={(e) =>
                updateField(
                  "shuffleAnswers",
                  e.target.checked
                )
              }
            />

            Shuffle Answers

          </label>

          {/* Time Limit */}
          <div className="flex flex-wrap items-center gap-2">

            <label className="flex items-center gap-2">

              <input
                id="wd-time-limit"
                type="checkbox"
                checked={quiz.timeLimit}
                onChange={(e) =>
                  updateField(
                    "timeLimit",
                    e.target.checked
                  )
                }
              />

              Time Limit

            </label>

            <input
              id="wd-quiz-time"
              type="number"
              min="1"
              value={quiz.quizTime}
              disabled={!quiz.timeLimit}
              onChange={(e) =>
                updateField(
                  "quizTime",
                  Number(e.target.value)
                )
              }
              className={`${inputClass} w-20 disabled:bg-gray-100`}
            />

            <span>Minutes</span>

          </div>

          {/* Multiple Attempts */}
          <label className="flex items-center gap-2">

            <input
              id="wd-allow-multiple"
              type="checkbox"
              checked={quiz.allowMultiple}
              onChange={(e) =>
                updateField(
                  "allowMultiple",
                  e.target.checked
                )
              }
            />

            Allow Multiple Attempts

          </label>

          {/* Number of Attempts */}
          {quiz.allowMultiple && (
            <div className="ml-6 flex flex-wrap items-center gap-3">

              <label htmlFor="wd-how-many-attempts">
                How Many Attempts
              </label>

              <input
                id="wd-how-many-attempts"
                type="number"
                min="1"
                value={quiz.howManyAttempts}
                onChange={(e) =>
                  updateField(
                    "howManyAttempts",
                    Number(e.target.value)
                  )
                }
                className={`${inputClass} w-20`}
              />

            </div>
          )}

          {/* Show Correct Answers */}
          <div className="flex flex-wrap items-center gap-3">

            <label htmlFor="wd-show-correct-answers">
              Show Correct Answers
            </label>

            <select
              id="wd-show-correct-answers"
              value={quiz.showCorrectAnswers}
              onChange={(e) =>
                updateField(
                  "showCorrectAnswers",
                  e.target.value
                )
              }
              className={inputClass}
            >
              <option>Immediately</option>
              <option>After Last Attempt</option>
              <option>Never</option>
            </select>

          </div>

          {/* Access Code */}
          <div className="flex flex-wrap items-center gap-3">

            <label htmlFor="wd-access-code">
              Access Code
            </label>

            <input
              id="wd-access-code"
              type="text"
              value={quiz.accessCode || ""}
              onChange={(e) =>
                updateField("accessCode", e.target.value)
              }
              className={inputClass}
            />

          </div>

          {/* One Question at a Time */}
          <label className="flex items-center gap-2">

            <input
              id="wd-one-question-at-a-time"
              type="checkbox"
              checked={quiz.oneQuestionAtATime}
              onChange={(e) =>
                setQuiz({
                  ...quiz,
                  oneQuestionAtATime: e.target.checked,
                  lockQuestionsAfterAnswering:
                    e.target.checked
                      ? quiz.lockQuestionsAfterAnswering
                      : false,
                })
              }
            />

            One Question at a Time

          </label>

          {/* Webcam Required */}
          <label className="flex items-center gap-2">

            <input
              id="wd-webcam-required"
              type="checkbox"
              checked={quiz.webCamRequired}
              onChange={(e) =>
                updateField(
                  "webCamRequired",
                  e.target.checked
                )
              }
            />

            Webcam Required

          </label>

          {/* Lock Questions After Answering */}
          <label className="flex items-center gap-2">

            <input
              id="wd-lock-questions"
              type="checkbox"
              checked={quiz.lockQuestionsAfterAnswering}
              disabled={!quiz.oneQuestionAtATime}
              onChange={(e) =>
                updateField(
                  "lockQuestionsAfterAnswering",
                  e.target.checked
                )
              }
            />

            Lock Questions After Answering

          </label>

        </div>
      </div>

      <hr className="my-4 border-gray-300" />

      {/* Quiz Dates */}
      <div className="mb-4">

        <h3 className="mb-3 font-bold">Dates</h3>

        <div className="rounded border border-gray-300 p-4">

          {/* Due Date */}
          <div className="mb-4">

            <label
              htmlFor="wd-quiz-due"
              className="mb-2 block font-semibold"
            >
              Due
            </label>

            <input
              id="wd-quiz-due"
              type="datetime-local"
              value={formatDate(quiz.quizDue)}
              onChange={(e) =>
                updateDate("quizDue", e.target.value)
              }
              className={`${inputClass} w-full`}
            />

          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">

            {/* Available Date */}
            <div>

              <label
                htmlFor="wd-quiz-available"
                className="mb-2 block font-semibold"
              >
                Available from
              </label>

              <input
                id="wd-quiz-available"
                type="datetime-local"
                value={formatDate(quiz.available)}
                onChange={(e) =>
                  updateDate("available", e.target.value)
                }
                className={`${inputClass} w-full`}
              />

            </div>

            {/* Until Date */}
            <div>

              <label
                htmlFor="wd-quiz-until"
                className="mb-2 block font-semibold"
              >
                Until
              </label>

              <input
                id="wd-quiz-until"
                type="datetime-local"
                value={formatDate(quiz.until)}
                onChange={(e) =>
                  updateDate("until", e.target.value)
                }
                className={`${inputClass} w-full`}
              />

            </div>

          </div>

        </div>
      </div>

    </div>
  );
}