import express from "express";

import studentsRoutes from "./routes/studentsRoutes.js";
import instructorsRoutes from "./routes/instructorsRoutes.js";
import coursesRoutes from "./routes/coursesRoutes.js";
import enrollmentsRoutes from "./routes/enrollmentsRoutes.js";
import assignmentsRoutes from "./routes/assignmentsRoutes.js";
import gradesRoutes from "./routes/gradesRoutes.js";

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.status(200).json({ status: "API running" });
});

app.use("/students", studentsRoutes);
app.use("/instructors", instructorsRoutes);
app.use("/courses", coursesRoutes);
app.use("/enrollments", enrollmentsRoutes);
app.use("/assignments", assignmentsRoutes);
app.use("/grades", gradesRoutes);

const PORT = process.env.PORT || 3000;

export default app;

if (process.env.NODE_ENV !== "test") {
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
}