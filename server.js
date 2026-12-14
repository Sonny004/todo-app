const express = require("express");
const { DatabaseSync } = require("node:sqlite");
const db = new DatabaseSync("database.db");
const cors = require("cors");
const app = express();
app.use(cors());
app.use(express.json());
const multer = require("multer");
const crypto = require("crypto");
const webpush = require("web-push");
const publicVapidKey = "BIr4QZcF6ACeE6QoeU-rAUrJn4ENlGCdnyrB4Lo4orwBfdIKnSFSQESUcS3ydRwghqd-4OZjZLluUljhhOFWfuw";
const privateVapidKey = "Marp6kI682qPnIwknJSD-d_mtlXGqjnD7-km2RQKFnE";
webpush.setVapidDetails("mailto:test@example.com", publicVapidKey, privateVapidKey);
const upload = multer({ dest: "uploads/" });
app.use("/uploads", express.static("uploads"));
db.exec(`
    CREATE TABLE IF NOT EXISTS push_subscriptions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    subscription TEXT NOT NULL UNIQUE
    )
`);
db.exec(`
    CREATE TABLE IF NOT EXISTS tasks (
        user_id INTEGER NOT NULL,
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        text TEXT NOT NULL,
        isDone INTEGER DEFAULT 0
    )
`);

db.exec(`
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

db.exec(`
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

db.exec(`
    CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    login TEXT NOT NULL UNIQUE,
    password TEXT NOT NULL,
    nickname TEXT,
    birthDate TEXT,
    email TEXT UNIQUE,
    photoProfURL TEXT,
    mainGoal TEXT,
    createdAt TEXT NOT NULL
    )
`)

db.exec(`
    CREATE TABLE IF NOT EXISTS habits (
    user_id INTEGER NOT NULL,
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT,
    description TEXT,
    mode TEXT,
    startDate TEXT,
    endDate TEXT,
    startTime TEXT,
    endTime TEXT,
    intervalSecond INTEGER
    )
`);

const PORT = 3000;

app.get("/", function (req, res) {
    res.send("Привет, Сонни! Твой первый бэкенд-сервер официально работает!");
});

app.post("/api/tasks/toggle", function (req, res) {
    const taskId = Number(req.body.id);
    const isDoneValue = req.body.isDone ? 1 : 0;
    db.exec(`UPDATE tasks SET isDone = ${isDoneValue} WHERE id = ${taskId}`);
    res.json({ id: taskId, isDone: isDoneValue });
});

app.get("/api/tasks", function (req, res) {
    const stmt = db.prepare("SELECT * FROM tasks WHERE user_id = ?");
    const tasksFromDb = stmt.all(req.query.user_id);
    res.json(tasksFromDb);
});

app.get("/api/goals", function (req, res) {
    const stmt = db.prepare("SELECT * FROM goals WHERE isDeleted = 0 AND user_id = ?");
    const goalsFromDb = stmt.all(req.query.user_id);
    res.json(goalsFromDb);
});

app.get("/api/calendar", function (req, res) {
    const stmt = db.prepare("SELECT * FROM calendar WHERE user_id = ?");
    const calendarFromDb = stmt.all(req.query.user_id);
    res.json(calendarFromDb);
});

app.get("/api/habits", function (req, res) {
    const stmt = db.prepare("SELECT * FROM habits WHERE user_id = ?");
    const habitsFromDb = stmt.all(req.query.user_id);
    res.json(habitsFromDb);
});

app.get("/api/profile", function (req, res) {
    const stmt = db.prepare("SELECT id, login, nickname, birthDate, email, photoProfURL, mainGoal, createdAt FROM users WHERE id = ?");
    const profileFromDb = stmt.get(req.query.user_id);
    if (!profileFromDb) {
        return res.status(404).json({ error: "Пользователь не найден" });
    }
    res.json(profileFromDb);
});


app.post("/api/tasks", function (req, res) {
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
app.post("/api/goals", function (req, res) {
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

app.post("/api/calendar", upload.array("photos", 5), function (req, res) {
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

app.post("/api/habits", function (req, res) {
    const newHabits = req.body;
    const stmt = db.prepare("INSERT INTO habits (user_id, title, description, mode, startDate, endDate, startTime, endTime, intervalSecond) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)");
    const result = stmt.run(newHabits.user_id, newHabits.title, newHabits.description, newHabits.mode, newHabits.startDate, newHabits.endDate, newHabits.startTime, newHabits.endTime, newHabits.intervalSecond);
    res.json({
        user_id: newHabits.user_id,
        id: Number(result.lastInsertRowid),
        title: newHabits.title,
        description: newHabits.description,
        mode: newHabits.mode,
        startDate: newHabits.startDate,
        endDate: newHabits.endDate,
        startTime: newHabits.startTime,
        endTime: newHabits.endTime,
        intervalSecond: newHabits.intervalSecond
    });
});

app.post("/api/goals/toggle", function (req, res) {
    const taskId = Number(req.body.id);
    const isDoneValue = req.body.isDone ? 1 : 0;
    db.exec(`UPDATE goals SET isDone = ${isDoneValue} WHERE id = ${taskId}`);
    res.json({ id: taskId, isDone: isDoneValue });
});

app.post("/api/goals/delete", function (req, res) {
    const taskId = Number(req.body.id);
    const isDeletedValue = 1;
    db.exec(`UPDATE goals SET isDeleted = ${isDeletedValue} WHERE id = ${taskId}`);
    res.json({ id: taskId, isDeleted: isDeletedValue });
});

app.post("/api/habits/delete", function (req, res) {
    const habitId = Number(req.body.id);
    const userId = req.body.user_id;
    const stmt = db.prepare(`DELETE FROM habits WHERE id = ? AND user_id = ?`);
    stmt.run(habitId, userId);
    res.json({ success: true });
});

app.post("/api/habits/update", function (req, res) {
    const updateHabits = req.body;
    const stmt = db.prepare("UPDATE habits SET startDate = ?, endDate = ?, startTime = ?, endTime = ?, intervalSecond = ? WHERE id = ? AND user_id = ?");
    const result = stmt.run(updateHabits.startDate, updateHabits.endDate, updateHabits.startTime, updateHabits.endTime, updateHabits.intervalSecond, updateHabits.id, updateHabits.user_id);
    res.json({ success: true });
});

app.post("/api/register", function (req, res) {
    const newUser = req.body;
    const createdAt = new Date().toLocaleDateString("sv-SE")
    const hashedPassword = crypto.createHash("sha256").update(newUser.password).digest("hex");
    try {
        const stmt = db.prepare("INSERT INTO users (login, password, createdAt) VALUES (?, ?, ?)");
        const result = stmt.run(newUser.login, hashedPassword, createdAt);
        res.json({
            id: Number(result.lastInsertRowid),
            login: newUser.login
        });
    } catch (err) {
        res.status(400).json({ error: "Такой логин уже занят" });
    }
});


app.post("/api/login", function (req, res) {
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

app.post("/api/subscribe", function (req, res) {
    const userId = req.body.user_id;
    const subscription = JSON.stringify(req.body.subscription);
    const stmt = db.prepare("INSERT OR REPLACE INTO push_subscriptions (user_id, subscription) VALUES(?, ?)");
    stmt.run(userId, subscription);
    res.status(201).json({ success: true });
});

app.post("/api/profile/update", upload.single("avatar"), function (req, res) {
    const photoProfURL = req.file ? "/uploads/" + req.file.filename : req.body.photoProfURL;
    const updateProfile = req.body;
    const stmt = db.prepare("UPDATE users SET nickname = ?, birthDate = ?, email = ?, mainGoal = ?, photoProfURL = ? WHERE id = ?");
    const res1 = stmt.run(updateProfile.nickname, updateProfile.birthDate, updateProfile.email || null, updateProfile.mainGoal, photoProfURL, updateProfile.user_id);
    res.json({
        user_id: updateProfile.user_id,
        id: Number(res1.lastInsertRowid),
        nickname: updateProfile.nickname,
        birthDate: updateProfile.birthDate,
        email: updateProfile.email,
        mainGoal: updateProfile.mainGoal,
        photoProfURL: photoProfURL
    })
});

const serverHabitTimers = {};
setInterval(function () {
    const stmt = db.prepare("SELECT * FROM habits");
    const allHabits = stmt.all();
    const now = new Date();
    const currentTime = now.toTimeString().slice(0, 5);
    const currentDate = now.toLocaleDateString("sv-SE");
    allHabits.forEach(function (habit) {
        const isTimeOk = currentTime >= habit.startTime && currentTime <= habit.endTime;
        let isDateOk = true;
        if (habit.mode === "permonent") {
            isDateOk = currentDate >= habit.startDate && currentDate <= habit.endDate;
        }
        if (isTimeOk && isDateOk) {
            serverHabitTimers[habit.id] = (serverHabitTimers[habit.id] || 0) + 1;
            if (serverHabitTimers[habit.id] >= habit.intervalSecond) {
                serverHabitTimers[habit.id] = 0;
                const subStmt = db.prepare("SELECT * FROM push_subscriptions WHERE user_id = ?");
                const subs = subStmt.all(habit.user_id);
                const payload = JSON.stringify({
                    title: habit.title,
                    body: habit.description
                });
                subs.forEach(function (row) {
                    webpush.sendNotification(JSON.parse(row.subscription), payload).catch(function (err) {
                        console.log("Ошибка отправки пуша:", err.statusCode);
                    });
                });
            }
        }
    });
}, 1000);

app.listen(PORT, function () {
    console.log("Сервер запущен на http://localhost:" + PORT);
});