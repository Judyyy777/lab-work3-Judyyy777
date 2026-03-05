import { readData, writeData } from "../models/db.js";

export const getAssignments = async (req, res) => {
  const data = await readData();
  return res.status(200).json({ data: data.assignments });
};

export const createAssignment = async (req, res) => {
  const data = await readData();
  const newAssignment = req.body;

  const index = data.assignments.findIndex((a) => a.id === newAssignment.id);

  if (index !== -1) {
    data.assignments[index] = newAssignment;
  } else {
    data.assignments.push(newAssignment);
  }

  await writeData(data);
  return res.status(200).json({ data: newAssignment });
};