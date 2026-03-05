import { readData, writeData } from "../models/db.js";

export const getStudents = async (req, res) => {
  const data = await readData();
  return res.status(200).json({ data: data.students });
};

export const createStudent = async (req, res) => {
  const data = await readData();
  const newStudent = req.body;

  const index = data.students.findIndex((s) => s.id === newStudent.id);

  if (index !== -1) {
    data.students[index] = newStudent;
  } else {
    data.students.push(newStudent);
  }

  await writeData(data);
  return res.status(200).json({ data: newStudent });
};