// -commit "Глобальные переменные"
const myInput = document.querySelector(".todo-form input");
const myBtn = document.querySelector(".todo-form button");
const tasksContainer = document.querySelector("#tasksContainer");
let activeIndex = -1;
const calendarGrid = document.querySelector("#calendarGrid");
const prevMonthBtn = document.querySelector("#prevMonthBtn");
const nextMonthBtn = document.querySelector("#nextMonthBtn");
const calendarTitle = document.querySelector("#calendarTitle");
const monthNames = ["Январь", "Февраль", "Март", "Апрель", "Май", "Июнь", "Июль", "Август", "Сентябрь", "Октябрь", "Ноябрь", "Декабрь"];
let currentYear = 2026;
let currentMonth = 10;
const liveClock = document.querySelector("#liveClock");
const liveDate = document.querySelector("#liveDate");
const goalTitleInput = document.querySelector("#goalTitleInput");
const goalDateInput = document.querySelector("#goalDateInput");
const goalDescInput = document.querySelector("#goalDescInput");
const addGoalBtn = document.querySelector("#addGoalBtn");
const goalsList = document.querySelector("#goalsList");
let goalsDatabase = [];
const discriptionWindow = document.querySelector("#discriptionWindow");
const dWBtnClose = document.querySelector("#dWBtnClose");
const dWText = document.querySelector("#dWText");
const pencilBtn = document.querySelector("#pencilBtn");
const goalsForm = document.querySelector("#goals-form");
const dayModal = document.querySelector("#day-modal");
const modalDateTitle = document.querySelector("#modal-date-title");
const dayNoteInput = document.querySelector("#day-note-input");
const closeDayModalBtn = document.querySelector("#close-day-modal-btn");
const dayPhotoInput = document.querySelector("#day-photo-input");
const saveDayBtn = document.querySelector("#save-day-btn");
const dayPhotosPreview = document.querySelector("#day-photos-preview");
const screenEnt = document.querySelector("#screenEnt");
const screenAuth = document.querySelector("#screenAuth");
const mainApp = document.querySelector("#main-app");
const loginBtn = document.querySelector("#login-btn");
const registerBtn = document.querySelector("#register-btn");
const authLogin = document.querySelector("#auth-login");
const authPassword = document.querySelector("#auth-password");
const btnRegistr = document.querySelector("#btn-regist");
const authError = document.querySelector("#auth-error");
const btnLogin = document.querySelector("#btn-login");
const entLogin = document.querySelector("#ent-login");
const entPassword = document.querySelector("#ent-password");
const entError = document.querySelector("#ent-error");
const btnExit = document.querySelector("#exit-btn");
const btnPen = document.querySelector("#penBtn");
const formHabits = document.querySelector("#habitsForm");
const btnIntervalToday = document.querySelector("#interval-today");
const btnIntervalPermonent = document.querySelector("#interval-permonent");
const formIntervalToday = document.querySelector("#form-interval-today");
const formIntervalPermonent = document.querySelector("#form-interval-permonent");
const btnAddHabit = document.querySelector("#add-habit-btn");
const habitStartDate = document.querySelector("#habit-start-date");
const habitEndDate = document.querySelector("#habit-end-date");
const habitStartTime = document.querySelector("#habit-start-time");
const habitEndTime = document.querySelector("#habit-end-time");
const habitsDescription = document.querySelector("#habitsDescriptiopn");
const habitsTitle = document.querySelector("#habitsTitle");
const habitIntervalValue = document.querySelector("#habit-interval-value");
const habitIntervalUnit = document.querySelector("#habit-interval-unit");
const habitCard = document.querySelector("#habit-card");
const profileAvatar = document.querySelector("#profile-avatar");
const rusultNickName = document.querySelector("#result-nickname");
const resultLogin = document.querySelector("#result-login");
const resultRegist = document.querySelector("#result-regist");
const resultBirthday = document.querySelector("#result-birthday");
const resultMainGoal = document.querySelector("#result-main-goal");
const resultMail = document.querySelector("#result-mail");
const pencilPtofileBtn = document.querySelector("#pencilProfileBtn");
const profileViewDiv = document.querySelector("#profile-view");
const profileEditDiv = document.querySelector("#profile-edit");
const inputPhotoProfile = document.querySelector("#input-photo-profile");
const addPhotoProfile = document.querySelector("#add-photo-profile");
const inputNickname = document.querySelector("#input-nickname");
const inputLogin = document.querySelector("#input-login");
const inputBirtday = document.querySelector("#input-birthday");
const inputMainGoal = document.querySelector("#input-main-goal");
const inputMail = document.querySelector("#input-mail");
const profileAvatarEdit = document.querySelector("#profile-avatar-edit");
const deletePhotoProfile = document.querySelector("#delete-photo-profile");
const changeLogPass = document.querySelector("#change-logpass");
const logpassInputContainer = document.querySelector("#logpass-input-container");
const modalProfile = document.querySelector("#modal-profile");
const closeProfileBtn = document.querySelector("#close-profile-btn");
const confirmProfileBtn = document.querySelector("#confirm-profile-btn");
const modalProfileInput = document.querySelector("#modal-profile-input");
const passwordErr = document.querySelector("#password-err");
const savePasswordBtn = document.querySelector("#save-password-btn");
const inputPassword = document.querySelector("#input-password");
const modalCreateDataProfile = document.querySelector("#modal-create-data-profile");
const closeMcdpBtn = document.querySelector("#close-mcdp-btn");
const mcdpBtnSave = document.querySelector("#mcdp-btn-save");
const mcdpBtnCancel = document.querySelector("#mcdp-btn-cancel");
const inputProfileErr = document.querySelector("#input-profile-err");
const miniAvatar = document.querySelector("#mini-avatar");
const deleteProfileBtn = document.querySelector("#delete-profile-btn");
const deleteProfilePermonent = document.querySelector("#delete-profile-permonent");
const closeDppBtn = document.querySelector("#close-dpp-btn");
const dppBtnDelete = document.querySelector("#dpp-btn-delete");
const dppBtnCancel = document.querySelector("#dpp-btn-cancel");
const settingStreak = document.querySelector("#setting-streak");
const modeStreakContainer = document.querySelector("#mode-streak-container");
const anyMode = document.querySelector("#any-mode");
const allMode = document.querySelector("#all-mode");
const streakCount = document.querySelector("#streak-count");
const emailStatus = document.querySelector("#email-status");
const sendMailCode = document.querySelector("#send-mail-code");
const inputCodeMail = document.querySelector("#input-code-mail");
const confirmMailCode = document.querySelector("#confirm-mail-code");
const sendMailErr = document.querySelector("#send-mail-err");
const sendCodeErr = document.querySelector("#send-code-err");
const btnForgetPassLog = document.querySelector("#btn-forget-passlog");
const forgetPassLogModal = document.querySelector("#forger-pass-log-modal");
const inputMailFplm = document.querySelector("#input-mail-fplm");
const ftpmBtnSend = document.querySelector("#fplm-btn-send");
const closeFplmBtn = document.querySelector("#close-fplm-btn");
const inputCodeFplm = document.querySelector("#input-code-fplm");
const inputPasswordFplm = document.querySelector("#input-password-fplm");
const btnFplmSave = document.querySelector("#btn-fplm-save");
const fplmErrMail = document.querySelector("#fplm-err-mail");
const resultShiftPassword = document.querySelector("#result-shift-password");
const fplmErrCode = document.querySelector("#fplm-err-code");
const rememberMeToggle = document.querySelector("#remember-me-toggle");
let selectedDateKey = "";
function getCurrentUserId() {
    const raw = localStorage.getItem("currentUser") ||  sessionStorage.getItem("currentUser");
    const user = JSON.parse(raw);
    return user ? user.id : null;
}



// -commit "Зацеп кнопки бургер-меню"
const burgerBtn = document.querySelector(".menu-btn");
const sidebarMenu = document.querySelector(".sidebar-menu");

// -commit "Зацеп главного экрана задачника"
const mainScreen = document.querySelector("#screenMain");
const calendarScreen = document.querySelector("#screenCalendar");
const goalsScreen = document.querySelector("#screenGoals");
const weekPlanScreen = document.querySelector("#screenWeekPlan");
const timerScreen = document.querySelector("#screenTimer");
const habitsScreen = document.querySelector("#screenHabits");
const settingsScreen = document.querySelector("#screenSettings");
const profileScreen = document.querySelector("#screenProfile");


// -commit "Зацепы пунктов бокового меню"
const btnGoHome = document.querySelector("#goHomeBtn")
const btnCalendar = document.querySelector("#menuCalendar");
const btnGoals = document.querySelector("#menuGoals");
const btnWeekPlan = document.querySelector("#menuWeekPlan");
const btnTimer = document.querySelector("#menuTimer");
const btnHabits = document.querySelector("#menuHabits");
const btnSettings = document.querySelector("#menuSettings");
const btnProfile = document.querySelector("#menuProfile");

// -commit "Датчик открытия бургер-меню"
burgerBtn.addEventListener("click", function () {
    sidebarMenu.classList.toggle("open");
});

// -commit "База данных"

let myDatabase = [];

async function loadTasksFromServer() {
    const response = await fetch("http://localhost:3000/api/tasks?user_id=" + getCurrentUserId(), { cache: "no-store" });
    const data = await response.json();
    myDatabase = data;
    renderTasks();
}
loadTasksFromServer();

async function loadGoalsFromServer() {
    const responce = await fetch("http://localhost:3000/api/goals?user_id=" + getCurrentUserId(), { cache: "no-store" });
    const data = await responce.json();
    goalsDatabase = data;
    renderGoals();
}
loadGoalsFromServer();

let currentAvatarURL = "";

async function loadProfileFromServer() {
    if(!getCurrentUserId()) return;
    const response = await fetch("http://localhost:3000/api/profile?user_id=" + getCurrentUserId(), { cache: "no-store" });
    const user = await response.json();
    if(user.photoProfURL) {
        currentAvatarURL = user.photoProfURL;
        miniAvatar.src = "http://localhost:3000" + user.photoProfURL;
        profileAvatar.src = "http://localhost:3000" + user.photoProfURL;
        profileAvatarEdit.src = "http://localhost:3000" + user.photoProfURL;
    } else {
        profileAvatar.src = "";
        profileAvatarEdit.src = "";
        miniAvatar.src = "";
        currentAvatarURL = "";
    }
    if(user.isMailVerified === 1) {
        emailStatus.textContent = "Почта подтверждена";
    } else {
        emailStatus.textContent = "Почта не подтверждена";
    }
    rusultNickName.textContent = user.nickname || "Не указано";
    resultLogin.textContent = user.login;
    resultBirthday.textContent = user.birthDate || "Не указано";
    resultRegist.textContent = user.createdAt;
    resultMainGoal.textContent = user.mainGoal || "Не указано";
    resultMail.textContent = user.email || "Не указанно";
    streakCount.textContent = user.streakCount;
    inputNickname.value = user.nickname || "";
    inputBirtday.value = user.birthDate || "";
    inputMainGoal.value = user.mainGoal || "";
    inputMail.value = user.email || "";
    inputLogin.value = user.login || "";
}

loadProfileFromServer();

// -commit "Счётчик Задач"

let taskNumber = myDatabase.length;

// -commit "Главная функция ввода"
async function main() {
    const userText = myInput.value.trim();
    if (userText === "") {
        userText.value = "";
        return;
    }



    // -commit "Создание объекта задачи"

    const taskObject = {
        user_id: getCurrentUserId(),
        text: userText,
        id: taskNumber + 1,
        isDone: false
    }

    await fetch("http://localhost:3000/api/tasks", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(taskObject)

    });
    await loadTasksFromServer();


    // -commit "Запись в базу данный и на диск"
    taskNumber++;
    // myDatabase.push(taskObject);
    // localStorage.setItem("myTaskArray", JSON.stringify(myDatabase));

    // -commit "Очистка и фокус"
    myInput.value = "";
    myInput.focus();
    renderTasks();

}

// -commit "Функция отрисовки карточек на экране"
function renderTasks() {
    tasksContainer.innerHTML = "";
    myDatabase.forEach(function (task, index) {
        const li = document.createElement("li");
        const span = document.createElement("span");
        span.textContent = task.text;
        const numberSpan = document.createElement("span");
        numberSpan.classList.add("task-number");
        numberSpan.textContent = index + 1;
        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = task.isDone;
        if (task.isDone) {
            checkbox.checked = true;
            span.style.textDecoration = "line-through";
        }
        checkbox.addEventListener("change", async function () {
            task.isDone = checkbox.checked;
            await fetch("http://localhost:3000/api/tasks/toggle", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ id: task.id, isDone: checkbox.checked })
            });
            localStorage.setItem("myTaskArray", JSON.stringify(myDatabase));
            renderTasks();
            await loadProfileFromServer();
        });
        li.appendChild(numberSpan);
        li.appendChild(span);
        li.appendChild(checkbox);
        tasksContainer.appendChild(li);
        if (index === activeIndex) {
            li.classList.add("selected-task");
        }
    });
}

// -commit "Датчики событий"
myBtn.addEventListener("click", main);
window.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        main();
    }
    if (event.key === "ArrowDown") {
        if (event.shiftKey === true) {
            tasksContainer.scrollBy({ top: 40, behavior: "smooth" })
            return;
        }
        const currentCards = document.querySelectorAll(".tasks-list li");
        activeIndex = Array.from(currentCards).findIndex(card => card.classList.contains("selected-task"));
        console.log("Клик вниз! Глобальный индекс сейчас равен:", activeIndex);
        if (activeIndex === -1) {
            currentCards[0].classList.add("selected-task");
        } else {
            currentCards[activeIndex].classList.remove("selected-task");
            if (activeIndex === currentCards.length - 1) {
                currentCards[0].classList.add("selected-task");
            } else {
                currentCards[activeIndex + 1].classList.add("selected-task");
            }
        }
    }
    if (event.key === "ArrowUp") {
        if (event.shiftKey === true) {
            tasksContainer.scrollBy({ top: -40, behavior: "smooth" })
            return;
        }
        const currentCards = document.querySelectorAll(".tasks-list li");
        activeIndex = Array.from(currentCards).findIndex(card => card.classList.contains("selected-task"));
        if (activeIndex === -1) {
            currentCards[currentCards.length - 1].classList.add("selected-task");
        } else {
            currentCards[activeIndex].classList.remove("selected-task");
            if (activeIndex === 0) {
                currentCards[currentCards.length - 1].classList.add("selected-task");
            } else {
                currentCards[activeIndex - 1].classList.add("selected-task");
            }
        }
    }

    if (event.key === "Enter" && event.ctrlKey) {
        const currentCards = document.querySelectorAll(".tasks-list li");
        activeIndex = Array.from(currentCards).findIndex(card => card.classList.contains("selected-task"));
        console.log("Ctlr + Enter! Робот видит индекс:", activeIndex);
        if (activeIndex !== -1) {
            currentCards[activeIndex].querySelector("input").click();
        }

    }
    if (event.key === "/") {
        event.preventDefault();
        myInput.focus();
    }
});

// -commit "Автозапуск отрисовки при загрузке страницы"
renderTasks();


// -commit "SPA-коммутотор: переход на экран календаря"
btnCalendar.addEventListener("click", function () {
    sidebarMenu.classList.remove("open");
    [mainScreen, calendarScreen, goalsScreen, weekPlanScreen, timerScreen, habitsScreen, settingsScreen, profileScreen].forEach(screen => {
        screen.classList.add("hidden");
    });
    calendarScreen.classList.remove("hidden");
});

// -commit "SPA-коммутотор: переход на экран целей на период"
btnGoals.addEventListener("click", function () {
    sidebarMenu.classList.remove("open");
    [mainScreen, calendarScreen, goalsScreen, weekPlanScreen, timerScreen, habitsScreen, settingsScreen, profileScreen].forEach(screen => {
        screen.classList.add("hidden");
    });
    goalsScreen.classList.remove("hidden");
});

// -commit "SPA-коммутотор: переход на экран план на неделю"
btnWeekPlan.addEventListener("click", function () {
    sidebarMenu.classList.remove("open");
    [mainScreen, calendarScreen, goalsScreen, weekPlanScreen, timerScreen, habitsScreen, settingsScreen, profileScreen].forEach(screen => {
        screen.classList.add("hidden");
    });
    weekPlanScreen.classList.remove("hidden");
});

// -commit "SPA-коммутотор: переход на экран таймер"
btnTimer.addEventListener("click", function () {
    sidebarMenu.classList.remove("open");
    [mainScreen, calendarScreen, goalsScreen, weekPlanScreen, timerScreen, habitsScreen, settingsScreen, profileScreen].forEach(screen => {
        screen.classList.add("hidden");
    });
    timerScreen.classList.remove("hidden");
});

// -commit "SPA-коммутотор: переход на экран таймера привычек"
btnHabits.addEventListener("click", function () {
    sidebarMenu.classList.remove("open");
    [mainScreen, calendarScreen, goalsScreen, weekPlanScreen, timerScreen, habitsScreen, settingsScreen, profileScreen].forEach(screen => {
        screen.classList.add("hidden");
    });
    habitsScreen.classList.remove("hidden");
});

// -commit "SPA-коммутотор: переход на экран настроек"
btnSettings.addEventListener("click", function () {
    sidebarMenu.classList.remove("open");
    [mainScreen, calendarScreen, goalsScreen, weekPlanScreen, timerScreen, habitsScreen, settingsScreen, profileScreen].forEach(screen => {
        screen.classList.add("hidden");
    });
    settingsScreen.classList.remove("hidden");
});

// -commit "SPA-коммутотор: переход на главный экран"
btnGoHome.addEventListener("click", function () {
    sidebarMenu.classList.remove("open");
    [mainScreen, calendarScreen, goalsScreen, weekPlanScreen, timerScreen, habitsScreen, settingsScreen, profileScreen].forEach(screen => {
        screen.classList.add("hidden");
    });
    mainScreen.classList.remove("hidden");
});

// -commit "SPA-коммутотор: переход на главный экран"
btnProfile.addEventListener("click", function () {
    sidebarMenu.classList.remove("open");
    [mainScreen, calendarScreen, goalsScreen, weekPlanScreen, timerScreen, habitsScreen, settingsScreen, profileScreen].forEach(screen => {
        screen.classList.add("hidden");
    });
    profileScreen.classList.remove("hidden");
});

let calendarEvents = {};

async function loadCalendarFromServer() {
    const response = await fetch("http://localhost:3000/api/calendar?user_id=" + getCurrentUserId(), {
        cache: "no-store"
    });
    const data = await response.json();
    calendarEvents = {};
    data.forEach(function (item) {
        calendarEvents[item.dateKey] = {
            color: item.color,
            note: item.note,
            photoURL: item.photoURL
        };
    });
    renderCalendar();
}


function renderCalendar() {
    calendarGrid.innerHTML = "";
    calendarTitle.textContent = monthNames[currentMonth] + " " + currentYear;
    const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
    const firstDay = new Date(currentYear, currentMonth, 1).getDay();
    let emptyCells;
    if (firstDay === 0) {
        emptyCells = 6;
    } else {
        emptyCells = firstDay - 1;
    }
    for (let j = 0; j < emptyCells; j++) {
        const emptyDiv = document.createElement("div");
        emptyDiv.classList.add("calendar-empty");
        calendarGrid.appendChild(emptyDiv);
    }

    for (let i = 1; i <= daysInMonth; i++) {
        const dateKey = currentYear + "-" + (currentMonth + 1) + "-" + i;
        const dayDiv = document.createElement("div");
        dayDiv.addEventListener("contextmenu", function (event) {
            dayPhotosPreview.innerHTML = "";
            dayPhotoInput.value = "";
            if (calendarEvents[dateKey]?.photoURL) {
                const photos = JSON.parse(calendarEvents[dateKey].photoURL);
                photos.forEach(function (src) {
                    const img = document.createElement("img");
                    img.src = "http://localhost:3000" + src;
                    img.style.width = "350px";
                    img.style.height = "auto";
                    dayPhotosPreview.appendChild(img);
                });
            }

            event.preventDefault();
            selectedDateKey = dateKey;
            modalDateTitle.textContent = dateKey;
            if (calendarEvents[dateKey]) {
                dayNoteInput.value = calendarEvents[dateKey].note || "";
            } else {
                dayNoteInput.value = "";
            }
            dayModal.classList.remove("hidden");
        });
        if (calendarEvents[dateKey]) {
            dayDiv.classList.add(calendarEvents[dateKey].color);
        }
        dayDiv.textContent = i;
        dayDiv.classList.add("calendar-day");
        calendarGrid.appendChild(dayDiv);
        dayDiv.addEventListener("click", async function () {
            let selectedColor = "";
            if (dayDiv.classList.contains("day-green")) {
                dayDiv.classList.remove("day-green");
                dayDiv.classList.add("day-red");
                selectedColor = "day-red";
            } else if (dayDiv.classList.contains("day-red")) {
                dayDiv.classList.remove("day-red");
                dayDiv.classList.add("day-yellow");
                selectedColor = "day-yellow";
            } else {
                dayDiv.classList.remove("day-yellow");
                dayDiv.classList.add("day-green");
                selectedColor = "day-green";
            }
            calendarEvents[dateKey] = { color: selectedColor, note: "", photoURL: "" };
            await fetch("http://localhost:3000/api/calendar", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ user_id: getCurrentUserId(), dateKey: dateKey, color: selectedColor, note: "", photoURL: "" })
            });
        });
    }
}
renderCalendar();
loadCalendarFromServer();

nextMonthBtn.addEventListener("click", function () {
    currentMonth++;
    if (currentMonth > 11) {
        currentMonth = 0;
        currentYear++;
    }
    renderCalendar();
});

prevMonthBtn.addEventListener("click", function () {
    currentMonth--;
    if (currentMonth < 0) {
        currentMonth = 11;
        currentYear--;
    }
    renderCalendar();
});


function updateClock() {
    const now = new Date();
    const hours = String(now.getHours()).padStart(2, "0");
    const minutes = String(now.getMinutes()).padStart(2, "0");
    const seconds = String(now.getSeconds()).padStart(2, "0");
    liveClock.textContent = hours + ":" + minutes + ":" + seconds;
    liveDate.textContent = now.toLocaleDateString("ru-RU", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
}
updateClock();
setInterval(updateClock, 1000);

pencilBtn.addEventListener("click", function () {
    goalsForm.classList.toggle("hidden");
});

addGoalBtn.addEventListener("click", async function () {
    if (goalTitleInput.value.trim() === "")
        return;
    const newGoal = {
        user_id: getCurrentUserId(),
        id: Date.now(),
        title: goalTitleInput.value.trim(),
        deadline: goalDateInput.value,
        description: goalDescInput.value.trim(),
        isDone: false
    }
    await fetch("http://localhost:3000/api/goals", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newGoal)
    });
    await loadGoalsFromServer();
    goalsForm.classList.add("hidden");
    goalTitleInput.value = "";
    goalDateInput.value = "";
    goalDescInput.value = "";
});

function renderGoals() {
    goalsList.innerHTML = "";
    goalsDatabase.forEach(function (goal, index) {
        const li = document.createElement("li");
        li.classList.add("goal-card");
        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = goal.isDone;
        checkbox.classList.add("goal-checkbox");
        checkbox.addEventListener("change", async function () {
            await fetch("http://localhost:3000/api/goals/toggle", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ id: goal.id, isDone: checkbox.checked })
            });
            goal.isDone = checkbox.checked;
            renderGoals();
        });
        const delBtn = document.createElement("button");
        delBtn.innerHTML = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>';
        delBtn.classList.add("delete-goal-btn");
        delBtn.addEventListener("click", async function () {
            await fetch("http://localhost:3000/api/goals/delete", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ id: goal.id })
            });
            goalsDatabase.splice(index, 1);
            renderGoals();
        });
        const span = document.createElement("span");
        span.classList.add("goal-number");
        span.textContent = (index + 1) + ".";
        const contentDiv = document.createElement("div");
        contentDiv.classList.add("goal-content");
        const titleDiv = document.createElement("div");
        titleDiv.classList.add("goal-title");
        titleDiv.textContent = goal.title;
        const deadlineDiv = document.createElement("div");
        deadlineDiv.classList.add("goal-deadline");
        deadlineDiv.textContent = goal.deadline ? "Срок: " + goal.deadline : "Без срока";
        contentDiv.appendChild(titleDiv);
        contentDiv.appendChild(deadlineDiv);
        const actionsDiv = document.createElement("div");
        actionsDiv.classList.add("goal-actions");
        actionsDiv.appendChild(checkbox);
        actionsDiv.appendChild(delBtn);
        li.appendChild(span);
        li.appendChild(contentDiv);
        li.appendChild(actionsDiv);
        goalsList.appendChild(li);
        titleDiv.addEventListener("click", function () {
            discriptionWindow.classList.remove("hidden");
            dWText.textContent = goal.description;
        });
    });

}

dWBtnClose.addEventListener("click", function () {
    discriptionWindow.classList.add("hidden");
});

closeDayModalBtn.addEventListener("click", function () {
    dayModal.classList.add("hidden");
});

saveDayBtn.addEventListener("click", async function () {
    const formData = new FormData();
    formData.append("user_id", getCurrentUserId());
    formData.append("dateKey", selectedDateKey);
    formData.append("color", calendarEvents[selectedDateKey]?.color || "");
    formData.append("note", dayNoteInput.value);
    Array.from(dayPhotoInput.files).forEach(function (file) {
        formData.append("photos", file);
    });
    await fetch("http://localhost:3000/api/calendar", {
        method: "POST",
        body: formData
    });
    await loadCalendarFromServer();
    dayModal.classList.add("hidden");
});


loginBtn.addEventListener("click", function () {
    screenAuth.classList.add("hidden");
    screenEnt.classList.remove("hidden");
});


registerBtn.addEventListener("click", function () {
    screenEnt.classList.add("hidden");
    screenAuth.classList.remove("hidden");
});


btnRegistr.addEventListener("click", async function () {
    const resLog = authLogin.value;
    const resPas = authPassword.value;
    const response = await fetch("http://localhost:3000/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ login: resLog, password: resPas })
    });
    if (response.ok) {
        const user = await response.json();
        if (rememberMeToggle.checked) {
            localStorage.setItem("currentUser", JSON.stringify(user));
            sessionStorage.removeItem("currentUser");
        } else {
            sessionStorage.setItem("currentUser", JSON.stringify(user));
            localStorage.removeItem("currentUser");
        }
        await loadTasksFromServer();
        await loadGoalsFromServer();
        await loadCalendarFromServer();
        await loadHabitsFromServer();
        await loadProfileFromServer();
        screenAuth.classList.add("hidden");
        mainApp.classList.remove("hidden");
        profileScreen.classList.add("hidden");
        mainScreen.classList.remove("hidden");
    } else {
        const errData = await response.json();
        authError.textContent = errData.error;
    }
});

if (getCurrentUserId()) {
    screenAuth.classList.add("hidden");
    mainApp.classList.remove("hidden");
}


btnExit.addEventListener("click", function () {
    localStorage.removeItem("currentUser");
    sessionStorage.removeItem("currentUser");
    profileAvatar.src = "";
    profileAvatarEdit.src = "";
    miniAvatar.src = "";
    currentAvatarURL = "";
    mainApp.classList.add("hidden");
    screenEnt.classList.remove("hidden");
    myDatabase = [];
    goalsDatabase = [];
    calendarEvents = [];
    habitsData = [];
});




btnLogin.addEventListener("click", async function () {
    const resultLog = entLogin.value;
    const resultPas = entPassword.value;
    const response = await fetch("http://localhost:3000/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ login: resultLog, password: resultPas })
    });
    if (response.ok) {
        const user = await response.json();
        if (rememberMeToggle.checked) {
            localStorage.setItem("currentUser", JSON.stringify(user));
            sessionStorage.removeItem("currentUser");
        } else {
            sessionStorage.setItem("currentUser", JSON.stringify(user));
            localStorage.removeItem("currentUser");
        }
        await loadTasksFromServer();
        await loadGoalsFromServer();
        await loadCalendarFromServer();
        await loadHabitsFromServer();
        await loadProfileFromServer();
        screenEnt.classList.add("hidden");
        profileScreen.classList.add("hidden");
        mainApp.classList.remove("hidden");
        mainScreen.classList.remove("hidden");
    } else {
        const errData = await response.json();
        entError.textContent = errData.error;
    }
});

btnPen.addEventListener("click", function () {
    formHabits.classList.toggle("hidden");
});

btnIntervalToday.addEventListener("click", function () {
    formIntervalPermonent.classList.add("hidden");
    formIntervalToday.classList.remove("hidden");
});


btnIntervalPermonent.addEventListener("click", function () {
    formIntervalPermonent.classList.remove("hidden");
});

let habitsData = []

async function loadHabitsFromServer() {
    const response = await fetch("http://localhost:3000/api/habits?user_id=" + getCurrentUserId(), { cache: "no-store" });
    const data = await response.json();
    habitsData = data;
    renderHabits();
}
loadHabitsFromServer();

btnAddHabit.addEventListener("click", async function () {
    const title = habitsTitle.value;
    const description = habitsDescription.value;
    const startTime = habitStartTime.value;
    const endTime = habitEndTime.value;
    const intervalValue = habitIntervalValue.value;
    const intervalSecond = Number(intervalValue) * Number(habitIntervalUnit.value);
    let mode = "";
    if (!formIntervalPermonent.classList.contains("hidden")) {
        mode = "permonent"
    } else {
        mode = "today";
    }
    const startDate = habitStartDate.value;
    const endDate = habitEndDate.value;
    const result = JSON.stringify({
        user_id: getCurrentUserId(),
        title: title,
        description: description,
        mode: mode,
        startDate: startDate,
        endDate: endDate,
        startTime: startTime,
        endTime: endTime,
        intervalSecond: intervalSecond
    });
    if ("Notification" in window && Notification.permission !== "granted") {
        await Notification.requestPermission();
    }
    await subscribeUserToPush();
    await fetch("http://localhost:3000/api/habits", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: result
    });
    await loadHabitsFromServer();
    formHabits.classList.add("hidden");
});

function renderHabits() {
    habitCard.innerHTML = "";
    habitsData.forEach(function (habit, index) {
        const li = document.createElement("li");
        const spanNumber = document.createElement("span");
        spanNumber.textContent = index + 1;
        spanNumber.classList.add("habits-number");
        const title = document.createElement("span");
        title.textContent = habit.title;
        title.classList.add("habits-title");
        const description = document.createElement("span");
        description.textContent = habit.description;
        description.classList.add("habits-description");
        li.append(spanNumber, title, description);
        let startDateInput = null;
        let endDateInput = null;
        if (habit.mode === "permonent") {
            startDateInput = document.createElement("input");
            startDateInput.type = "date";
            startDateInput.value = habit.startDate;
            endDateInput = document.createElement("input");
            endDateInput.type = "date";
            endDateInput.value = habit.endDate;
            li.append(startDateInput, endDateInput);
            startDateInput.addEventListener("change", updateHabitOnServer);
            endDateInput.addEventListener("change", updateHabitOnServer);
        }
        const startTimeInput = document.createElement("input");
        startTimeInput.type = "time";
        startTimeInput.value = habit.startTime;
        const endTimeInput = document.createElement("input");
        endTimeInput.type = "time";
        endTimeInput.value = habit.endTime;
        const intervalInput = document.createElement("input");
        intervalInput.type = "number";
        intervalInput.value = habit.intervalSecond;
        const selectHabits = document.createElement("select");
        selectHabits.innerHTML = '<option value="1">сек.</option><option value="60">мин.</option><option value="3600">час.</option>';
        const habitDeleteBtn = document.createElement("button");
        habitDeleteBtn.innerHTML = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>';
        habitDeleteBtn.addEventListener("click", async function () {
            await fetch("http://localhost:3000/api/habits/delete", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    id: habit.id,
                    user_id: getCurrentUserId()
                })
            });
            await loadHabitsFromServer();
        });
        li.append(startTimeInput, endTimeInput, intervalInput, selectHabits, habitDeleteBtn);
        habitCard.appendChild(li);
        async function updateHabitOnServer() {
            const updatedSeconds = Number(intervalInput.value) * Number(selectHabits.value);
            const result = JSON.stringify({
                id: habit.id,
                user_id: getCurrentUserId(),
                startDate: startDateInput ? startDateInput.value : "",
                endDate: endDateInput ? endDateInput.value : "",
                startTime: startTimeInput.value,
                endTime: endTimeInput.value,
                intervalSecond: updatedSeconds
            });
            await fetch("http://localhost:3000/api/habits/update", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: result
            });
            await loadHabitsFromServer();
        }
        startTimeInput.addEventListener("change", updateHabitOnServer);
        endTimeInput.addEventListener("change", updateHabitOnServer);
        intervalInput.addEventListener("change", updateHabitOnServer);
        selectHabits.addEventListener("change", updateHabitOnServer);
    });
}

loadHabitsFromServer();

let isPushActive = false;


const habitTimers = {};
setInterval(function () {
    if(isPushActive) return;
    const now = new Date();
    const currentTime = now.toTimeString().slice(0, 5);
    const currentDate = now.toLocaleDateString("sv-SE");
    habitsData.forEach(function (habit) {
        const isTimeOk = currentTime >= habit.startTime && currentTime <= habit.endTime;
        let isDateOk = true;
        if (habit.mode === "permonent") {
            isDateOk = currentDate >= habit.startDate && currentDate <= habit.endDate;
        }
        if (isTimeOk && isDateOk) {
            habitTimers[habit.id] = (habitTimers[habit.id] || 0) + 1;
            if (habitTimers[habit.id] >= habit.intervalSecond) {
                habitTimers[habit.id] = 0;
                new Notification(habit.title, {
                    body: habit.description
                });
            }
        }
    });
}, 1000);

async function subscribeUserToPush() {
    try {
        if ("serviceWorker" in navigator && getCurrentUserId()) {
            const publicVapidKey = "BIr4QZcF6ACeE6QoeU-rAUrJn4ENlGCdnyrB4Lo4orwBfdIKnSFSQESUcS3ydRwghqd-4OZjZLluUljhhOFWfuw";
            const registration = await navigator.serviceWorker.register("./sw.js");
            const subscription = await registration.pushManager.subscribe({
                userVisibleOnly: true,
                applicationServerKey: publicVapidKey
            });

            await fetch("http://localhost:3000/api/subscribe", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    user_id: getCurrentUserId(),
                    subscription: subscription
                })
            });
            isPushActive = true;
        }
    } catch (err) { console.log("Push недоступен:", err); }
}

if (Notification.permission === "granted") {
    subscribeUserToPush();
}

pencilPtofileBtn.addEventListener("click", function(){
    profileViewDiv.classList.toggle("hidden");
    profileEditDiv.classList.toggle("hidden");
});

addPhotoProfile.addEventListener("click", function(){
    inputPhotoProfile.classList.toggle("hidden");
});

async function updateProfileOnServer() {
    const formData = new FormData();
    formData.append("user_id", getCurrentUserId());
    formData.append("nickname", inputNickname.value);
    formData.append("birthDate", inputBirtday.value);
    formData.append("mainGoal", inputMainGoal.value);
    if(inputPhotoProfile.files.length > 0) {
        formData.append("avatar", inputPhotoProfile.files[0]);
    }
    formData.append("photoProfURL", currentAvatarURL);
    await fetch("http://localhost:3000/api/profile/update", {
        method: "POST",
        body: formData 
    });
    await loadProfileFromServer();
    inputPhotoProfile.value = "";
}
inputNickname.addEventListener("change", updateProfileOnServer);
inputBirtday.addEventListener("change", updateProfileOnServer);
inputMainGoal.addEventListener("change", updateProfileOnServer);
inputPhotoProfile.addEventListener("change", updateProfileOnServer);


deletePhotoProfile.addEventListener("click", async function(){
    await fetch("http://localhost:3000/api/photoprofile/delete", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ user_id: getCurrentUserId() })
    });
    profileAvatar.src = "";
    miniAvatar.src = "";
    profileAvatarEdit.src = "";
    currentAvatarURL = "";
});

changeLogPass.addEventListener("click", function(){
    modalProfile.classList.remove("hidden");
});

closeProfileBtn.addEventListener("click", function(){
    modalProfile.classList.add("hidden");
});

confirmProfileBtn.addEventListener("click", async function(){
    const response = await fetch("http://localhost:3000/api/profile/verify-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            user_id: getCurrentUserId(),
            password: modalProfileInput.value
        })
    });
    if(response.ok) {
        modalProfileInput.value = "";
        passwordErr.textContent = "";
        modalProfile.classList.add("hidden");
        logpassInputContainer.classList.remove("hidden");
    } else {
        modalProfileInput.value = "";
        passwordErr.textContent = "Неверный пароль..."
    }
});

inputLogin.addEventListener("input", function(){
    savePasswordBtn.classList.remove("hidden");
});


inputPassword.addEventListener("input", function(){
    savePasswordBtn.classList.remove("hidden");
});

savePasswordBtn.addEventListener("click", function(){
    modalCreateDataProfile.classList.remove("hidden");
});

closeMcdpBtn.addEventListener("click", function(){
    modalCreateDataProfile.classList.add("hidden");
});

mcdpBtnCancel.addEventListener("click", function(){
    modalCreateDataProfile.classList.add("hidden");
});

mcdpBtnSave.addEventListener("click", async function(){
    const response = await fetch("http://localhost:3000/api/profile/credentials", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            user_id: getCurrentUserId(),
            login: inputLogin.value,
            password: inputPassword.value
        })
    });
    if(response.ok) {
        modalCreateDataProfile.classList.add("hidden");
        logpassInputContainer.classList.add("hidden");
        savePasswordBtn.classList.add("hidden");
        await loadProfileFromServer();
    } else {
        inputProfileErr.textContent = "Этот логин уже занят";
    }
});

deleteProfileBtn.addEventListener("click", function(){
    deleteProfilePermonent.classList.remove("hidden");
});


closeDppBtn.addEventListener("click", function(){
    deleteProfilePermonent.classList.add("hidden");
});

dppBtnCancel.addEventListener("click", function(){
    deleteProfilePermonent.classList.add("hidden");
});


dppBtnDelete.addEventListener("click", async function(){
    await fetch("http://localhost:3000/api/profile/delete", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            user_id: getCurrentUserId()
        })
    });
    deleteProfilePermonent.classList.add("hidden");
    profileScreen.classList.add("hidden");
    mainScreen.classList.remove("hidden")
    localStorage.removeItem("currentUser");
    sessionStorage.removeItem("currentUser");
    profileAvatar.src = "";
    profileAvatarEdit.src = "";
    miniAvatar.src = "";
    currentAvatarURL = "";
    mainApp.classList.add("hidden");
    screenAuth.classList.remove("hidden");
});

settingStreak.addEventListener("click", function(){
    modeStreakContainer.classList.toggle("hidden");
});



async function updateStreakMode(newMode) {
    await fetch("http://localhost:3000/api/profile/streak-mode", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            user_id: getCurrentUserId(),
            streakMode: newMode
        })
    });
    modeStreakContainer.classList.add("hidden");
}

anyMode.addEventListener("click", function(){
    updateStreakMode("any");
});



allMode.addEventListener("click", function(){
    updateStreakMode("all");
});

inputMail.addEventListener("input", function(){
    sendMailCode.classList.remove("hidden");
});

sendMailCode.addEventListener("click", async function(){
    const response = await fetch("http://localhost:3000/api/profile/send-email-code", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            user_id: getCurrentUserId(),
            email: inputMail.value
        })
    });
    if(response.ok) {
    sendMailCode.classList.add("hidden");
    inputCodeMail.classList.remove("hidden");
    } else {
        sendMailErr.textContent = "Не удалось отправить письмо";
    }
});

inputCodeMail.addEventListener("input", function(){
    confirmMailCode.classList.remove("hidden");
});

confirmMailCode.addEventListener("click", async function(){
    const response = await fetch("http://localhost:3000/api/profile/verify-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            user_id: getCurrentUserId(),
            code: inputCodeMail.value
        })
    });
    if(response.ok) {
    sendMailCode.classList.add("hidden");
    inputCodeMail.classList.add("hidden");
    confirmMailCode.classList.add("hidden");
    await loadProfileFromServer();
    inputCodeMail.value = "";
    sendCodeErr.textContent = "";
    sendMailErr.textContent = "";
    } else {
        sendCodeErr.textContent = "Неверный код подтверждения"
    }
});

btnForgetPassLog.addEventListener("click", function(){
    forgetPassLogModal.classList.remove("hidden");
});

closeFplmBtn.addEventListener("click", function(){
    forgetPassLogModal.classList.add("hidden");
});

ftpmBtnSend.addEventListener("click", async function(){
    const email = inputMailFplm.value;
    const response = await fetch("http://localhost:3000/api/auth/forgot-send-code", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            email: email
        })
    });
    if(response.ok) {
        inputCodeFplm.classList.remove("hidden");
        inputPasswordFplm.classList.remove("hidden");
        btnFplmSave.classList.remove("hidden");
        fplmErrMail.textContent = "";
    } else {
        fplmErrMail.textContent = "Аккаунт с такой же подтверждённой почтой не найден!";
    }
});

btnFplmSave.addEventListener("click", async function(){
    const email = inputMailFplm.value;
    const code = inputCodeFplm.value;
    const password = inputPasswordFplm.value;
    const response = await fetch("http://localhost:3000/api/auth/reset-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            email: email,
            code: code,
            password: password
        })
    });
    if(response.ok) {
        inputCodeFplm.classList.add("hidden");
        inputPasswordFplm.classList.add("hidden");
        btnFplmSave.classList.add("hidden");
        forgetPassLogModal.classList.add("hidden");
        fplmErrCode.textContent = "";
        inputMailFplm.value = "";
        inputCodeFplm.value = "";
        inputPasswordFplm.value = "";
        resultShiftPassword.textContent = "Пароль успешно изменён, введите его для входа в аккаунт!";
    } else {
        fplmErrCode.textContent = "Неверный код восстановления!";
    }
});

const savedSetting = localStorage.getItem("rememberMeSetting");
rememberMeToggle.checked = (savedSetting === "false") ? false : true;


rememberMeToggle.addEventListener("change", function () {
    localStorage.setItem("rememberMeSetting", rememberMeToggle.checked);
    const rawUser = localStorage.getItem("currentUser") || sessionStorage.getItem("currentUser");
    if (!rawUser) return;

    if (rememberMeToggle.checked) {
        localStorage.setItem("currentUser", rawUser);
        sessionStorage.removeItem("currentUser");
    } else {
        sessionStorage.setItem("currentUser", rawUser);
        localStorage.removeItem("currentUser");
    }
});