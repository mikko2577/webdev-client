"use client";

import { useState } from "react";
import QuestionEditor from "./QuestionEditor";

export default function QuestionsEditor({
  quiz,
  setQuiz,
}: {
  quiz: any;
  setQuiz: (quiz: any) => void;
}) {
  const [editingIndex, setEditingIndex] = useState(-1);
  const [editingQuestion, setEditingQuestion] =
    useState<any>(null);

  const questions = quiz.questions || [];

  const addQuestion = () => {
    const newQuestion = {
      
  qtitle: "Question 1",
  qtype: "Multiple Choice",
  qscore: 1,
  qdescription: "What does HTML stand for?",
  qanswers: [
    "HyperText Markup Language",
    "HyperText Machine Language",
    "HighText Markup Language"
  ],
  qcorrect: "HyperText Markup Language",
  qcorrectAnswers: []

    };

    setEditingIndex(questions.length);
    setEditingQuestion(newQuestion);
  };

  const editQuestion = (index: number) => {
    setEditingIndex(index);

    setEditingQuestion({
      ...questions[index],
      qanswers: [...(questions[index].qanswers || [])],
      qcorrectAnswers: [
        ...(questions[index].qcorrectAnswers || []),
      ],
    });
  };

  const deleteQuestion = (index: number) => {
    setQuiz({
      ...quiz,
      questions: questions.filter(
        (_: any, i: number) => i !== index
      ),
    });
  };

  const saveQuestion = (question: any) => {
    const updatedQuestions = [...questions];

    if (editingIndex === questions.length) {
      updatedQuestions.push(question);
    } else {
      updatedQuestions[editingIndex] = question;
    }

    setQuiz({
      ...quiz,
      questions: updatedQuestions,
    });

    setEditingIndex(-1);
    setEditingQuestion(null);
  };

  const cancelQuestion = () => {
    setEditingIndex(-1);
    setEditingQuestion(null);
  };

  

  const getQuestionType = (type: string) => {
    switch (type) {
      case "True false question":
        return "True/False";

      case "Fill in blanks":
        return "Fill in the Blank";

      default:
        return type;
    }
  };

  return (
    <div id="wd-quiz-questions-editor">

      {/* Existing Questions */}
      <div className="space-y-4">

        {questions.map(
          (question: any, index: number) => (
            <div
              key={question._id || index}
              className="rounded border border-gray-300"
            >

              {/* Question Header */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-gray-300 bg-gray-100 p-3">

                <span className="font-semibold">
                  {question.qtitle}
                </span>

                <div className="flex items-center gap-3">

                  <span className="font-semibold">
                    {question.qscore} pts
                  </span>

                  <button
                    onClick={() => editQuestion(index)}
                    disabled={editingQuestion !== null}
                    className="rounded border border-gray-300 bg-white px-3 py-1 hover:bg-gray-200 disabled:opacity-50"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => deleteQuestion(index)}
                    disabled={editingQuestion !== null}
                    className="rounded border border-gray-300 bg-white px-3 py-1 text-red-600 hover:bg-gray-200 disabled:opacity-50"
                  >
                    Delete
                  </button>

                </div>

              </div>

              {/* Question Preview */}
              <div className="p-4">

                <p className="mb-2 text-sm text-gray-500">
                  {getQuestionType(question.qtype)}
                </p>

                <p className="whitespace-pre-wrap">
                  {question.qdescription ||
                    "No question description."}
                </p>

              </div>

            </div>
          )
        )}

      </div>

      {/* Empty Question List */}
      {questions.length === 0 && !editingQuestion && (
        <div className="py-6 text-center text-gray-500">
          No questions yet.
        </div>
      )}

      {/* Temporary Question Editor */}
      {editingQuestion && (
        <QuestionEditor
          question={editingQuestion}
          setQuestion={setEditingQuestion}
          saveQuestion={saveQuestion}
          cancelQuestion={cancelQuestion}
        />
      )}
      {/* New Question Button */}
      <div className="my-5 flex justify-center">

        <button
          id="wd-new-question"
          onClick={addQuestion}
          disabled={editingQuestion !== null}
          className="rounded border border-gray-300 bg-gray-100 px-4 py-2 hover:bg-gray-200 disabled:opacity-50"
        >
          + New Question
        </button>

      </div>

    </div>
  );
}