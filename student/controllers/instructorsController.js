import { readData, writeData } from "../models/db.js";

export const getInstructors = async (req, res) => {
  const data = await readData();
  return res.status(200).json({ data: data.instructors });
};

export const createInstructor = async (req, res) => {
  const data = await readData();
  const newInstructor = req.body;

  const index = data.instructors.findIndex((i) => i.id === newInstructor.id);

  if (index !== -1) {
    data.instructors[index] = newInstructor;
  } else {
    data.instructors.push(newInstructor);
  }

  await writeData(data);
  return res.status(200).json({ data: newInstructor });
};