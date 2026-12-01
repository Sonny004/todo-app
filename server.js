const express = require("express");
const { DatabaseSync } = require("node:sqlite");
const db = new DatabaseSync("database.db");
const cors = require("cors");
const app = express();
app.use(cors());
app.use(express.json());
const multer = require("multer");
const upload = multer({ dest: "uploads/" });
app.use("/uploads", express.static("uploads"));
db.exec(`
    CREATE TABLE IF NOT EXISTS tasks (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        text TEXT NOT NULL,
        isDone INTEGER DEFAULT 0
    )
`);

db.exec (`
    CREATE TABLE IF NOT EXISTS goals (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    deadline TEXT,
    description TEXT,
    isDone INTEGER DEFAULT 0,
    isDeleted INTEGER DEFAULT 0
    )
`);

db.exec (`
    CREATE TABLE IF NOT EXISTS calendar (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    dateKey TEXT NOT NULL UNIQUE,
    color TEXT,
    note TEXT,
    photoURL TEXT
    )
`);

const PORT = 3000;

app.get("/", function(req, res){
    res.send("Привет, Сонни! Твой первый бэкенд-сервер официально работает!");
});

app.post("/api/tasks/toggle", function (req, res) {
    const taskId = Number(req.body.id);
    const isDoneValue = req.body.isDone ? 1 : 0;
    db.exec(`UPDATE tasks SET isDone = ${isDoneValue} WHERE id = ${taskId}`);
    res.json({ id: taskId, isDone: isDoneValue });
});

app.get("/api/tasks", function(req, res){
    const stmt = db.prepare("SELECT * FROM tasks");
    const tasksFromDb = stmt.all();
    res.json(tasksFromDb);
});

app.get("/api/goals", function(req, res){
    const stmt = db.prepare("SELECT * FROM goals WHERE isDeleted = 0");
    const goalsFromDb = stmt.all();
    res.json(goalsFromDb);
});

app.get("/api/calendar", function(req, res){
    const stmt = db.prepare("SELECT * FROM calendar");
    const calendarFromDb = stmt.all();
    res.json(calendarFromDb);
});

app.post("/api/tasks", function(req, res){
    const newTask = req.body;
    const stmt = db.prepare("INSERT INTO tasks (text, isDone) VALUES (?, ?)");
    const result = stmt.run(newTask.text, 0);
    res.json({
        id: Number(result.lastInsertRowid), 
        text: newTask.text,
        isDone: 0
    });
});
app.post("/api/goals", function(req, res){
    const newGoal = req.body;
    const stmt = db.prepare("INSERT INTO goals (title, deadline, description) VALUES (?, ?, ?)");
    const result = stmt.run(newGoal.title, newGoal.deadline, newGoal.description);
    res.json({
        id: Number(result.lastInsertRowid),
        title: newGoal.title,
        deadline: newGoal.deadline,
        description: newGoal.description,
        isDone: 0
    });
});

app.post("/api/calendar", upload.array("photos", 5), function(req, res){
    const photoPaths = (req.files || []).map(function (file) {
        return "/uploads/" + file.filename;
    });
    const photoJson = JSON.stringify(photoPaths);
    const eventData = req.body;
    const stmt = db.prepare("INSERT OR REPLACE INTO calendar (dateKey, color, note, photoURL) VALUES (?, ?, ?, ?)");
    const result = stmt.run(eventData.dateKey, eventData.color, eventData.note, photoJson);
    res.json({
        id: Number(result.lastInsertRowid),
        dateKey: eventData.dateKey,
        color: eventData.color,
        note: eventData.note,
        photoURL: photoJson
    });
});

app.post("/api/goals/toggle", function(req, res){
    const taskId = Number(req.body.id);
    const isDoneValue = req.body.isDone ? 1 : 0;
    db.exec(`UPDATE goals SET isDone = ${isDoneValue} WHERE id = ${taskId}`);
    res.json({ id: taskId, isDone: isDoneValue });
});

app.post("/api/goals/delete", function(req, res){
    const taskId = Number(req.body.id);
    const isDeletedValue = 1;
    db.exec(`UPDATE goals SET isDeleted = ${isDeletedValue} WHERE id = ${taskId}`);
    res.json({ id: taskId, isDeleted: isDeletedValue });
});

app.listen(PORT, function(){
    console.log("Сервер запущен на http://localhost:" + PORT);
});