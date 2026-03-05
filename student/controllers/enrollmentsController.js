import { readData, writeData } from "../models/db.js";

export const getEnrollments = async (req, res) => {
  const data = await readData();
  return res.status(200).json({ data: data.enrollments });
};

export const createEnrollment = async (req, res) => {
  const data = await readData();
  const newEnrollment = req.body;

  const index = data.enrollments.findIndex((e) => e.id === newEnrollment.id);

  if (index !== -1) {
    data.enrollments[index] = newEnrollment;
  } else {
    data.enrollments.push(newEnrollment);
  }

  await writeData(data);
  return res.status(200).json({ data: newEnrollment });
};