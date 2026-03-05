import fs from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const dataPath = path.join(__dirname, "..", "data.json");

export const readData = async () => {
  const raw = await fs.readFile(dataPath, "utf-8");
  return JSON.parse(raw);
};

export const writeData = async (data) => {
  await fs.writeFile(dataPath, JSON.stringify(data, null, 2), "utf-8");
};