const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

// middleware
app.use(cors());
app.use(express.json());

/* ---------- MongoDB Connection ---------- */
mongoose.connect("mongodb://127.0.0.1:27017/teacher_portal")
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.log(err));

/* ---------- Schemas & Models (INLINE) ---------- */

const StudentSchema = new mongoose.Schema({
  name: String,
  rollNo: String,
  className: String
});

const AttendanceSchema = new mongoose.Schema({
  studentId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Student"
  },
  date: String,
  present: Boolean
});

const Student = mongoose.model("Student", StudentSchema);
const Attendance = mongoose.model("Attendance", AttendanceSchema);

/* ---------- STUDENT APIs ---------- */

// Add student
app.post("/api/students", async (req, res) => {
  const student = new Student(req.body);
  await student.save();
  res.json(student);
});

// Get all students
app.get("/api/students", async (req, res) => {
  const students = await Student.find();
  res.json(students);
});

/* ---------- ATTENDANCE APIs ---------- */

// Save attendance (array)
app.post("/api/attendance", async (req, res) => {
  await Attendance.insertMany(req.body);
  res.json({ message: "Attendance saved" });
});

// Get attendance
app.get("/api/attendance", async (req, res) => {
  const records = await Attendance.find().populate("studentId");
  res.json(records);
});

/* ---------- DASHBOARD API ---------- */

app.get("/api/dashboard", async (req, res) => {
  const totalStudents = await Student.countDocuments();
  const presentCount = await Attendance.countDocuments({ present: true });
  const absentCount = totalStudents - presentCount;

  res.json({
    totalStudents,
    presentCount,
    absentCount
  });
});
// Delete student AND their attendance
app.delete("/api/students/:id", async (req, res) => {
  const studentId = req.params.id;

  await Attendance.deleteMany({ studentId });
  await Student.findByIdAndDelete(studentId);

  res.json({ message: "Student and attendance deleted" });
});

/* ---------- SERVER ---------- */

app.listen(5000, () => {
  console.log("Server running at http://localhost:5000");
});