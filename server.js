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
const nodemailer = require("nodemailer");
const { error } = require("console");
const transporter = nodemailer.createTransport({
    host: "smtp.yandex.ru",
    port: 465,
    secure: true,
    auth: {
        user: "Todo-app.mail@yandex.ru",
        pass: "iofwhaxramjhitvl"
    }
});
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
    createdAt TEXT NOT NULL,
    streakCount INTEGER DEFAULT 0,
    lastStreakDate TEXT,
    streakMode TEXT DEFAULT 'any',
    emailCode TEXT,
    isMailVerified INTEGER DEFAULT 0,
    pendingEmail TEXT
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
    if(isDoneValue === 1) {
        const task = db.prepare("SELECT user_id FROM tasks WHERE id = ?").get(taskId);
        const user = db.prepare("SELECT streakCount, lastStreakDate, streakMode FROM users WHERE id = ?").get(task.user_id);
        let canCountStreak = false;
        if(user.streakMode === "any") {
            canCountStreak = true;
        }
        if(user.streakMode === "all") {
            const uncompleted = db.prepare("SELECT COUNT(*) AS cnt FROM tasks WHERE user_id = ? AND isDone = 0").get(task.user_id);
            if(uncompleted.cnt === 0) {
                canCountStreak = true;
            }
        }
        if(canCountStreak === true) {
            const today = new Date().toLocaleDateString("sv-SE");
            const yesterday  = new Date(Date.now() - 86400000).toLocaleDateString("sv-SE");
            if(user.lastStreakDate !== today) {
                const newStreak = (user.lastStreakDate === yesterday) ? user.streakCount + 1 : 1;
                db.prepare("UPDATE users SET streakCount = ?, lastStreakDate = ? WHERE id = ?").run(newStreak, today, task.user_id);
            }
        }
    }
    res.json({ id: taskId, isDone: isDoneValue });
});

app.post("/api/profile/send-email-code", async function (req, res) {
    const userId = req.body.user_id;
    const newEmail = req.body.email.trim();
    const existingUser = db.prepare("SELECT id FROM users WHERE email = ?").get(newEmail);
    if(existingUser) {
        return res.status(400).json({ error: "Эта почта привязана к другому аккаунту" });
    }
    const code = String(Math.floor(100000 + Math.random() * 900000));
    db.prepare("UPDATE users SET pendingEmail = ?, emailCode = ? WHERE id = ?").run(newEmail, code, userId);
    try {
        await transporter.sendMail({
            from: '"Задачник" <Todo-app.mail@yandex.ru>',
            to: newEmail,
            subject: "Код подтверждения почты",
            text: "Ваш код подтверждения: " + code
        });
        res.json({ success: true });
    }
    catch (err) {
        console.log("Ошибка отправки письма:", err);
        res.status(500).json({ error: "Не удалось отправить письмо" });
    }
 });

app.post("/api/profile/verify-email", function(req, res){
    const userId = req.body.user_id;
    const code = req.body.code.trim();
    const user = db.prepare("SELECT emailCode, pendingEmail FROM users WHERE id = ?").get(userId);
    if(user && user.emailCode === code) {
    db.prepare("UPDATE users SET email = ?, isMailVerified = 1, pendingEmail = NULL, emailCode = NULL WHERE id = ?").run(user.pendingEmail, userId)
    res.json({ success: true });
    } else {
        res.status(400).json({ error: "Неверный код подтверждения" });
    }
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
    const stmt = db.prepare("SELECT id, login, nickname, birthDate, email, photoProfURL, mainGoal, createdAt, streakCount, lastStreakDate, streakMode, isMailVerified FROM users WHERE id = ?");
    const profileFromDb = stmt.get(req.query.user_id);
    if (!profileFromDb) {
        return res.status(404).json({ error: "Пользователь не найден" });
    }
    const today = new Date().toLocaleDateString("sv-SE");
    const yesterday = new Date(Date.now() - 86400000).toLocaleDateString("sv-SE");
    if(profileFromDb.streakCount > 0 && profileFromDb.lastStreakDate !== today && profileFromDb.lastStreakDate !== yesterday) {
        profileFromDb.streakCount = 0;
        db.prepare("UPDATE users SET streakCount = 0 WHERE id = ?").run(profileFromDb.id);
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
    const stmt = db.prepare("INSERT INTO goals (user_id, title, deadline, description) VALUES (?, ?, ?, ?)");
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
    const photoProfURL = req.file ? "/uploads/" + req.file.filename : (req.body.photoProfURL || null);
    const updateProfile = req.body;
    const stmt = db.prepare("UPDATE users SET nickname = ?, birthDate = ?, mainGoal = ?, photoProfURL = ? WHERE id = ?");
    const res1 = stmt.run(updateProfile.nickname, updateProfile.birthDate, updateProfile.mainGoal, photoProfURL, updateProfile.user_id);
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

app.post("/api/photoprofile/delete", function(req, res){
    const photoProfileId = req.body.user_id;
    const stmt = db.prepare("UPDATE users SET photoProfURL = NULL WHERE id = ?");
    const result = stmt.run(photoProfileId);
    res.json({ success: true });
});

app.post("/api/profile/verify-password", function(req, res){
    const changePassword = req.body;
    const hashedPasswordChange = crypto.createHash("sha256").update(changePassword.password).digest("hex");
    const stmt = db.prepare("SELECT password FROM users WHERE id = ?");
    const userFromDb = stmt.get(changePassword.user_id);
    if (userFromDb && hashedPasswordChange === userFromDb.password) {
        res.json({ success: true });
    } else {
        res.status(401).json({ success: false, error:"Неверный пароль" })
    }
});


app.post("/api/profile/credentials", function(req, res){
    const changePassLog = req.body;
    try {
        if(changePassLog.login && changePassLog.login.trim() !== "") {
            const stmtLogin = db.prepare("UPDATE users SET login = ? WHERE id = ?");
            stmtLogin.run(changePassLog.login.trim(), changePassLog.user_id);
        }
        if(changePassLog.password && changePassLog.password.trim() !== "") {
            const newHashedPassword = crypto.createHash("sha256").update(changePassLog.password).digest("hex");
            const stmtPass = db.prepare("UPDATE users SET password = ? WHERE id = ?");
            stmtPass.run(newHashedPassword, changePassLog.user_id);
        }
        res.json({ success: true });
    } catch(err) {
        res.status(401).json({ error: "Этот логин уже занят" })
    }
});

app.post("/api/profile/delete", function(req, res){
    const profDeleteId = req.body;
    const stmtProf = db.prepare("DELETE FROM users WHERE id = ?");
    const stmtCalendar = db.prepare("DELETE FROM calendar WHERE user_id = ?");
    const stmtGoals = db.prepare("DELETE FROM goals WHERE user_id = ?");
    const stmtHabits = db.prepare("DELETE FROM habits WHERE user_id = ?");
    const stmtPushSubscriptions = db.prepare("DELETE FROM push_subscriptions WHERE user_id = ?");
    const stmtTasks = db.prepare("DELETE FROM tasks WHERE user_id = ?");
    stmtProf.run(profDeleteId.user_id);
    stmtCalendar.run(profDeleteId.user_id);
    stmtGoals.run(profDeleteId.user_id);
    stmtHabits.run(profDeleteId.user_id);
    stmtPushSubscriptions.run(profDeleteId.user_id);
    stmtTasks.run(profDeleteId.user_id);
    res.json({ success: true });
});

app.post("/api/profile/streak-mode", function(req, res){
    const mode = req.body;
    const stmt = db.prepare("UPDATE users SET streakMode = ? WHERE id = ?");
    stmt.run(mode.streakMode, mode.user_id);
    res.json({ success: true });
});

app.post("/api/auth/forgot-send-code", async function(req, res){
    const forgotEmail = req.body.email.trim();
    const user = db.prepare("SELECT id, login FROM users WHERE email = ? AND isMailVerified = 1").get(forgotEmail);
    if (!user) {
        return res.status(404).json({ error: "Аккаунт с такой же подтверждённой почтой не найден!"});
    }
    const code = String(Math.floor(100000 + Math.random() * 900000));
    db.prepare("UPDATE users SET emailCode = ? WHERE id = ?").run(code, user.id)
    try {
        await transporter.sendMail({
            from: '"Задачник" <Todo-app.mail@yandex.ru>',
            to: forgotEmail,
            subject: "Код подтверждения почты",
            text: "Ваш код подтверждения: " + code + "\nВаш логин:" + user.login
        });
        res.json({ success: true });
    } 
    catch(err) {
        console.log("Ошибка отправки письма:", err);
        res.status(500).json({ error: "Не удалось отправить письмо"});
    }
});

app.post("/api/auth/reset-password", async function(req, res){
    const email = req.body.email;
    const code = req.body.code;
    const newPassword = req.body.password;
    const user = db.prepare("SELECT id, emailCode FROM users WHERE email = ?").get(email);
    if(user && user.emailCode && user.emailCode === code) {
        const realPassword = crypto.createHash("sha256").update(newPassword).digest("hex");
        db.prepare("UPDATE users SET password = ?, emailCode = NULL WHERE id = ?").run(realPassword, user.id);
        res.json({ success: true });
    } else {
        res.status(400).json({ error: "Неверный код восстановления!" });
    }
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