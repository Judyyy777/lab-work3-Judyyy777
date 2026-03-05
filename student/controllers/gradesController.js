import { readData, writeData } from "../models/db.js";

export const getGrades = async (req, res) => {
  const data = await readData();
  return res.status(200).json({ data: data.grades });
};

export const createGrade = async (req, res) => {
  const data = await readData();
  const newGrade = req.body;

  const index = data.grades.findIndex((g) => g.id === newGrade.id);

  if (index !== -1) {
    data.grades[index] = newGrade;
  } else {
    data.grades.push(newGrade);
  }

  await writeData(data);
  return res.status(200).json({ data: newGrade });
};