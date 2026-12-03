const express = require("express");
const { DatabaseSync } = require("node:sqlite");
const db = new DatabaseSync("database.db");
const cors = require("cors");
const app = express();
app.use(cors());
app.use(express.json());
const multer = require("multer");
const crypto = require("crypto");
const upload = multer({ dest: "uploads/" });
app.use("/uploads", express.static("uploads"));
db.exec(`
    CREATE TABLE IF NOT EXISTS tasks (
        user_id INTEGER NOT NULL,
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        text TEXT NOT NULL,
        isDone INTEGER DEFAULT 0
    )
`);

db.exec (`
    CREATE TABLE IF NOT EXISTS goals (
    user_id INTEGER NOT NULL,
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
    user_id INTEGER NOT NULL,
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    dateKey TEXT NOT NULL,
    color TEXT,
    note TEXT,
    photoURL TEXT,
    UNIQUE(user_id, dateKey)
    )
`);

db.exec (`
    CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    login TEXT NOT NULL UNIQUE,
    password TEXT NOT NULL
    )
`)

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
    const stmt = db.prepare("SELECT * FROM tasks WHERE user_id = ?");
    const tasksFromDb = stmt.all(req.query.user_id);
    res.json(tasksFromDb);
});

app.get("/api/goals", function(req, res){
    const stmt = db.prepare("SELECT * FROM goals WHERE isDeleted = 0 AND user_id = ?");
    const goalsFromDb = stmt.all(req.query.user_id);
    res.json(goalsFromDb);
});

app.get("/api/calendar", function(req, res){
    const stmt = db.prepare("SELECT * FROM calendar WHERE user_id = ?");
    const calendarFromDb = stmt.all(req.query.user_id);
    res.json(calendarFromDb);
});

app.post("/api/tasks", function(req, res){
    const newTask = req.body;
    const user_id = req.body.user_id
    const stmt = db.prepare("INSERT INTO tasks (user_id, text, isDone) VALUES (?, ?, ?)");
    const result = stmt.run(user_id, newTask.text, 0);
    res.json({
        user_id: user_id,
        id: Number(result.lastInsertRowid), 
        text: newTask.text,
        isDone: 0
    });
});
app.post("/api/goals", function(req, res){
    const newGoal = req.body;
    const stmt = db.prepare("INSERT INTO goals (user_id, title, deadline, description) VALUES (?, ?, ?)");
    const result = stmt.run(newGoal.user_id, newGoal.title, newGoal.deadline, newGoal.description);
    res.json({
        user_id: newGoal.user_id,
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
    const stmt = db.prepare("INSERT OR REPLACE INTO calendar (user_id, dateKey, color, note, photoURL) VALUES (?, ?, ?, ?, ?)");
    const result = stmt.run(eventData.user_id, eventData.dateKey, eventData.color, eventData.note, photoJson);
    res.json({
        user_id: eventData.user_id,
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

app.post("/api/register", function(req, res){
    const newUser = req.body;
    const hashedPassword = crypto.createHash("sha256").update(newUser.password).digest("hex");
    try {
    const stmt = db.prepare("INSERT INTO users (login, password) VALUES (?, ?)");
    const result = stmt.run(newUser.login, hashedPassword);
    res.json({
        id: Number(result.lastInsertRowid),
        login: newUser.login
    });
} catch (err) {
    res.status(400).json({ error: "Такой логин уже занят" });
}
});


app.post("/api/login", function(req, res){
    const datUser = req.body;
    const hashedPassword = crypto.createHash("sha256").update(datUser.password).digest("hex");
    const stmt = db.prepare("SELECT * FROM users WHERE login = ? AND password = ?");
    const user = stmt.get(datUser.login, hashedPassword);
    if (user) {
        res.json({ id: user.id, login: user.login });
    } else {
        res.status(401).json({ error: "Неверный логин или пароль" });
    }
});

app.listen(PORT, function(){
    console.log("Сервер запущен на http://localhost:" + PORT);
});