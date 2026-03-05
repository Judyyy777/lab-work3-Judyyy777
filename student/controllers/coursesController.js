import { readData, writeData } from "../models/db.js";

export const getCourses = async (req, res) => {
  const data = await readData();
  return res.status(200).json({ data: data.courses });
};

export const createCourse = async (req, res) => {
  const data = await readData();
  const newCourse = req.body;

  const index = data.courses.findIndex((c) => c.id === newCourse.id);

  if (index !== -1) {
    data.courses[index] = newCourse;
  } else {
    data.courses.push(newCourse);
  }

  await writeData(data);
  return res.status(200).json({ data: newCourse });
};