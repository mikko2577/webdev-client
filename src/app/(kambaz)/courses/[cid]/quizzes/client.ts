import axios from "axios";

const axiosWithCredentials = axios.create({withCredentials: true});
const HTTP_SERVER = process.env.NEXT_PUBLIC_HTTP_SERVER;
const COURSES_API = `${HTTP_SERVER}/api/courses`;
const USERS_API = `${HTTP_SERVER}/api/users`;
const ASSIGNMENTS_API = `${HTTP_SERVER}/api/assignments`;
const MODULES_API = `${HTTP_SERVER}/api/modules`;
const QUIZZES_API = `${HTTP_SERVER}/api/quizzes`;

export const findQuizzesForCourse = async (cid: string) => {
  const response = await axiosWithCredentials.get(
    `${COURSES_API}/${cid}/quizzes`
  );
  return response.data;
};
export const createQuiz = async (cid: string, quiz: any) => {
  const response = await axiosWithCredentials.post(
    `${COURSES_API}/${cid}/quizzes`,
    quiz
  );
  return response.data;
};
export const findQuizById = async (qid: string) => {
  const response = await axiosWithCredentials.get(
    `${QUIZZES_API}/${qid}`
  );
  return response.data;
};
export const updateQuiz = async (quiz: any) => {
  const response = await axiosWithCredentials.put(
    `${QUIZZES_API}/${quiz._id}`,
    quiz
  );
  return response.data;
};
export const deleteQuiz = async (qid: string) => {
  const response = await axiosWithCredentials.delete(
    `${QUIZZES_API}/${qid}`
  );
  return response.data;
};
export const publishQuiz = async (
  qid: string,
  published: boolean
) => {
  const response = await axiosWithCredentials.patch(
    `${QUIZZES_API}/${qid}/publish`,
    { published }
  );
  return response.data;
};

export type QuizAnswer = {
  questionId: string;
  answer: string;
};

export const startQuizAttempt = async (
  qid: string,
  accessCode: string = ""
) => {
  const response = await axiosWithCredentials.post(
    `${QUIZZES_API}/${qid}/attempts`,
    { accessCode }
  );

  return response.data;
};

export const submitQuizAttempt = async (
  qid: string,
  aid: string,
  answers: QuizAnswer[]
) => {
  const response = await axiosWithCredentials.post(
    `${QUIZZES_API}/${qid}/attempts/${aid}/submit`,
    { answers }
  );

  return response.data;
};

export const findLatestQuizAttempt = async (
  qid: string
) => {
  const response = await axiosWithCredentials.get(
    `${QUIZZES_API}/${qid}/attempts/latest`
  );

  return response.data;
};

export const previewQuiz = async (
  qid: string,
  answers: QuizAnswer[]
) => {
  const response = await axiosWithCredentials.post(
    `${QUIZZES_API}/${qid}/preview`,
    { answers }
  );

  return response.data;
};