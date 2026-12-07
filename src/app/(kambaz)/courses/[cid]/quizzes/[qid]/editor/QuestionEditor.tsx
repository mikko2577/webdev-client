"use client";

import { useEffect, useRef, useState } from "react";

export default function QuestionEditor({
  question,
  setQuestion,
  saveQuestion,
  cancelQuestion,
}: {
  question: any;
  setQuestion: (question: any) => void;
  saveQuestion: (question: any) => void;
  cancelQuestion: () => void;
}) {
  const descriptionRef = useRef<HTMLDivElement>(null);
  const [error, setError] = useState("");

  const inputClass =
    "rounded border border-gray-300 p-2";

  const updateField = (field: string, value: any) => {
    setQuestion({
      ...question,
      [field]: value,
    });
  };

  useEffect(() => {
    if (descriptionRef.current) {
      descriptionRef.current.innerHTML =
        question.qdescription || "";
    }
  }, []);

  const formatDescription = (command: string) => {
    descriptionRef.current?.focus();
    document.execCommand(command, false);

    updateField(
      "qdescription",
      descriptionRef.current?.innerHTML || ""
    );
  };

  // Change question type
  const changeQuestionType = (type: string) => {
    setError("");

    if (type === "Multiple Choice") {
      setQuestion({
        ...question,
        qtype: type,
        qanswers: ["", "", "", ""],
        qcorrect: "",
        qcorrectAnswers: [],
      });
    } else if (type === "True false question") {
      setQuestion({
        ...question,
        qtype: type,
        qanswers: ["True", "False"],
        qcorrect: "True",
        qcorrectAnswers: [],
      });
    } else {
      setQuestion({
        ...question,
        qtype: type,
        qanswers: [],
        qcorrect: "",
        qcorrectAnswers: [""],
      });
    }
  };

  // Multiple Choice functions
  const addAnswer = () => {
    updateField("qanswers", [
      ...question.qanswers,
      "",
    ]);
  };

  const updateAnswer = (
    index: number,
    value: string
  ) => {
    const answers = [...question.qanswers];
    const oldAnswer = answers[index];

    answers[index] = value;

    setQuestion({
      ...question,
      qanswers: answers,
      qcorrect:
        oldAnswer !== "" &&
        question.qcorrect === oldAnswer
          ? value
          : question.qcorrect,
    });
  };

  const deleteAnswer = (index: number) => {
    const deletedAnswer = question.qanswers[index];

    setQuestion({
      ...question,
      qanswers: question.qanswers.filter(
        (_: string, i: number) => i !== index
      ),
      qcorrect:
        question.qcorrect === deletedAnswer
          ? ""
          : question.qcorrect,
    });
  };

  // Fill in the Blank functions
  const addCorrectAnswer = () => {
    updateField("qcorrectAnswers", [
      ...question.qcorrectAnswers,
      "",
    ]);
  };

  const updateCorrectAnswer = (
    index: number,
    value: string
  ) => {
    const answers = [...question.qcorrectAnswers];

    answers[index] = value;

    updateField("qcorrectAnswers", answers);
  };

  const deleteCorrectAnswer = (index: number) => {
    updateField(
      "qcorrectAnswers",
      question.qcorrectAnswers.filter(
        (_: string, i: number) => i !== index
      )
    );
  };

  // Validate and update the question
  const handleUpdate = () => {
    setError("");

    if (!question.qtitle.trim()) {
      setError("Please enter a question title.");
      return;
    }

    if (!descriptionRef.current?.textContent?.trim()) {
      setError("Please enter the question.");
      return;
    }

    if (
      !Number.isFinite(Number(question.qscore)) ||
      Number(question.qscore) < 0
    ) {
      setError("Please enter valid question points.");
      return;
    }

    if (question.qtype === "Multiple Choice") {
      const answers = question.qanswers
        .map((answer: string) => answer.trim())
        .filter((answer: string) => answer !== "");

      if (answers.length < 2) {
        setError("Please enter at least two answers.");
        return;
      }

      if (new Set(answers).size !== answers.length) {
        setError("Answer choices must be different.");
        return;
      }

      const correct = question.qcorrect.trim();

      if (!correct || !answers.includes(correct)) {
        setError("Please select a correct answer.");
        return;
      }

      saveQuestion({
        ...question,
        qanswers: answers,
        qcorrect: correct,
        qcorrectAnswers: [],
      });

      return;
    }

    if (question.qtype === "True false question") {
      if (
        question.qcorrect !== "True" &&
        question.qcorrect !== "False"
      ) {
        setError("Please select True or False.");
        return;
      }

      saveQuestion({
        ...question,
        qanswers: ["True", "False"],
        qcorrectAnswers: [],
      });

      return;
    }

    if (question.qtype === "Fill in blanks") {
      const answers = question.qcorrectAnswers
        .map((answer: string) => answer.trim())
        .filter((answer: string) => answer !== "");

      if (answers.length === 0) {
        setError(
          "Please enter at least one correct answer."
        );
        return;
      }

      saveQuestion({
        ...question,
        qanswers: [],
        qcorrect: "",
        qcorrectAnswers: [...new Set(answers)],
      });
    }
  };

  return (
    <div
      id="wd-question-editor"
      className="mt-4 rounded border border-gray-300 p-4"
    >

      {/* Question Title, Type and Points */}
      <div className="mb-4 flex flex-wrap items-center gap-3">

        <input
          id="wd-question-title"
          type="text"
          value={question.qtitle}
          placeholder="Question title"
          onChange={(e) =>
            updateField("qtitle", e.target.value)
          }
          className={inputClass}
        />

        <select
          id="wd-question-type"
          value={question.qtype}
          onChange={(e) =>
            changeQuestionType(e.target.value)
          }
          className={inputClass}
        >
          <option value="Multiple Choice">
            Multiple Choice
          </option>

          <option value="True false question">
            True/False
          </option>

          <option value="Fill in blanks">
            Fill in the Blank
          </option>
        </select>

        <label className="flex items-center gap-2">

          Points

          <input
            id="wd-question-points"
            type="number"
            min="0"
            value={question.qscore}
            onChange={(e) =>
              updateField(
                "qscore",
                Number(e.target.value)
              )
            }
            className={`${inputClass} w-20`}
          />

        </label>

      </div>

      <hr className="mb-4 border-gray-300" />

      {/* Question Description */}
      <div className="mb-5">

        <label className="mb-2 block font-semibold">
          Question:
        </label>

        <div className="rounded border border-gray-300">

          {/* WYSIWYG Toolbar */}
          <div className="flex flex-wrap gap-2 border-b border-gray-300 bg-gray-100 p-2">

            <button
              type="button"
              title="Bold"
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => formatDescription("bold")}
              className="rounded px-3 py-1 font-bold hover:bg-gray-200"
            >
              B
            </button>

            <button
              type="button"
              title="Italic"
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => formatDescription("italic")}
              className="rounded px-3 py-1 italic hover:bg-gray-200"
            >
              I
            </button>

            <button
              type="button"
              title="Underline"
              onMouseDown={(e) => e.preventDefault()}
              onClick={() =>
                formatDescription("underline")
              }
              className="rounded px-3 py-1 underline hover:bg-gray-200"
            >
              U
            </button>

            <button
              type="button"
              onMouseDown={(e) => e.preventDefault()}
              onClick={() =>
                formatDescription("insertUnorderedList")
              }
              className="rounded px-3 py-1 hover:bg-gray-200"
            >
              Bullets
            </button>

            <button
              type="button"
              onMouseDown={(e) => e.preventDefault()}
              onClick={() =>
                formatDescription("insertOrderedList")
              }
              className="rounded px-3 py-1 hover:bg-gray-200"
            >
              Numbering
            </button>

          </div>

          <div
            id="wd-question-description"
            ref={descriptionRef}
            contentEditable
            suppressContentEditableWarning
            role="textbox"
            aria-label="Question description"
            aria-multiline="true"
            onInput={(e) =>
              updateField(
                "qdescription",
                e.currentTarget.innerHTML
              )
            }
            className="min-h-32 p-3 outline-none [&_ol]:list-decimal [&_ol]:pl-6 [&_ul]:list-disc [&_ul]:pl-6"
          />

        </div>

      </div>

      {/* Multiple Choice Answers */}
      {question.qtype === "Multiple Choice" && (
        <div id="wd-multiple-choice" className="mb-5">

          <h3 className="mb-3 font-semibold">
            Answers:
          </h3>

          <p className="mb-3 text-sm text-gray-500">
            Select the correct answer.
          </p>

          <div className="space-y-3">

            {question.qanswers.map(
              (answer: string, index: number) => (
                <div
                  key={index}
                  className="flex flex-wrap items-center gap-3"
                >

                  <input
                    type="radio"
                    name="wd-correct-answer"
                    aria-label={`Mark answer ${index + 1} as correct`}
                    checked={
                      answer.trim() !== "" &&
                      question.qcorrect === answer
                    }
                    disabled={answer.trim() === ""}
                    onChange={() =>
                      updateField("qcorrect", answer)
                    }
                    className="accent-green-600"
                  />

                  <label className="w-28 text-sm">

                    {answer.trim() !== "" &&
                    question.qcorrect === answer ? (
                      <span className="font-semibold text-green-600">
                        Correct Answer
                      </span>
                    ) : (
                      "Possible Answer"
                    )}

                  </label>

                  <input
                    type="text"
                    value={answer}
                    placeholder={`Answer ${index + 1}`}
                    onChange={(e) =>
                      updateAnswer(
                        index,
                        e.target.value
                      )
                    }
                    className={`${inputClass} flex-1`}
                  />

                  <button
                    type="button"
                    onClick={() => deleteAnswer(index)}
                    className="text-sm text-red-600 hover:underline"
                  >
                    Delete
                  </button>

                </div>
              )
            )}

          </div>

          <button
            id="wd-add-answer"
            type="button"
            onClick={addAnswer}
            className="mt-4 text-red-600 hover:underline"
          >
            + Add Another Answer
          </button>

        </div>
      )}

      {/* True/False Answers */}
      {question.qtype === "True false question" && (
        <div id="wd-true-false" className="mb-5">

          <h3 className="mb-3 font-semibold">
            Answers:
          </h3>

          <p className="mb-3 text-sm text-gray-500">
            Select the correct answer.
          </p>

          {["True", "False"].map((answer) => (
            <label
              key={answer}
              className="mb-3 flex items-center gap-3"
            >

              <input
                type="radio"
                name="wd-true-false-answer"
                checked={question.qcorrect === answer}
                onChange={() =>
                  updateField("qcorrect", answer)
                }
                className="accent-green-600"
              />

              <span
                className={
                  question.qcorrect === answer
                    ? "font-semibold text-green-600"
                    : ""
                }
              >
                {answer}
              </span>

              {question.qcorrect === answer && (
                <span className="text-sm text-green-600">
                  Correct Answer
                </span>
              )}

            </label>
          ))}

        </div>
      )}

      {/* Fill in the Blank Answers */}
      {question.qtype === "Fill in blanks" && (
        <div id="wd-fill-in-the-blank" className="mb-5">

          <h3 className="mb-3 font-semibold">
            Correct Answers:
          </h3>

          <p className="mb-3 text-sm text-gray-500">
            Enter all acceptable answers.
          </p>

          <div className="space-y-3">

            {question.qcorrectAnswers.map(
              (answer: string, index: number) => (
                <div
                  key={index}
                  className="flex flex-wrap items-center gap-3"
                >

                  <span className="font-semibold text-green-600">
                    ✓
                  </span>

                  <label className="w-28 text-sm">
                    Possible Answer
                  </label>

                  <input
                    type="text"
                    value={answer}
                    placeholder={`Answer ${index + 1}`}
                    onChange={(e) =>
                      updateCorrectAnswer(
                        index,
                        e.target.value
                      )
                    }
                    className={`${inputClass} flex-1`}
                  />

                  <button
                    type="button"
                    onClick={() =>
                      deleteCorrectAnswer(index)
                    }
                    className="text-sm text-red-600 hover:underline"
                  >
                    Delete
                  </button>

                </div>
              )
            )}

          </div>

          <button
            id="wd-add-correct-answer"
            type="button"
            onClick={addCorrectAnswer}
            className="mt-4 text-red-600 hover:underline"
          >
            + Add Another Answer
          </button>

        </div>
      )}

      {/* Validation Error */}
      {error && (
        <div className="mb-4 text-sm text-red-600">
          {error}
        </div>
      )}

      <hr className="my-4 border-gray-300" />

      {/* Question Editor Controls */}
      <div className="flex flex-wrap justify-end gap-2">

        <button
          id="wd-cancel-question"
          type="button"
          onClick={cancelQuestion}
          className="rounded border border-gray-300 bg-gray-100 px-4 py-2 hover:bg-gray-200"
        >
          Cancel
        </button>

        <button
          id="wd-update-question"
          type="button"
          onClick={handleUpdate}
          className="rounded bg-red-600 px-4 py-2 text-white hover:bg-red-700"
        >
          Update Question
        </button>

      </div>

    </div>
  );
}