function validateLogin(login, password) {
  if (login === "" || password === "") {
    return "Заполните оба поля";
  }

  if (login === "ivanov" && password === "student123") {
    return "Добро пожаловать!";
  }

  return "Неверный логин или пароль";
}

const form = document.querySelector(".login-form");
const message = document.querySelector("#login-message");
const loginInput = document.querySelector("#login");
const passwordInput = document.querySelector("#pwd");

if (form && message && loginInput && passwordInput) {
  loginInput.addEventListener("input", () => {
    loginInput.classList.remove("input--error");
  });

  passwordInput.addEventListener("input", () => {
    passwordInput.classList.remove("input--error");
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const login = loginInput.value.trim();
    const password = passwordInput.value;

    loginInput.classList.toggle("input--error", login === "");
    passwordInput.classList.toggle("input--error", password === "");

    message.textContent = validateLogin(login, password);

    const isSuccess = login === "ivanov" && password === "student123";
    message.classList.toggle("message--success", isSuccess);
    message.classList.toggle("message--error", !isSuccess);
  });
}

console.log(validateLogin("", ""));
console.log(validateLogin("ivanov", "wrong"));
console.log(validateLogin("ivanov", "student123"));

const grades = [
  { subject: "Объектно-ориентированное программирование", semester: 1, grade: 5 },
  { subject: "Математика и численные методы", semester: 1, grade: 4 },
  { subject: "История России", semester: 1, grade: 5 },
  { subject: "Управление проектами", semester: 2, grade: 4 },
  { subject: "Базы данных", semester: 2, grade: 5 },
  { subject: "Иностранный язык", semester: 2, grade: 4 },
];

function getGradesBySemester(gradesList, semester) {
  return gradesList.filter((item) => item.semester === semester);
}

function getAverageGrade(gradesList) {
  if (gradesList.length === 0) return 0;
  const sum = gradesList.reduce((acc, item) => acc + item.grade, 0);
  return sum / gradesList.length;
}

function getTotalBySemesters(gradesList, semesters) {
  return gradesList
    .filter((item) => semesters.includes(item.semester))
    .reduce((sum, item) => sum + item.grade, 0);
}

function getAverageGradeBySemester(gradesList, semester) {
  return getAverageGrade(getGradesBySemester(gradesList, semester));
}

function getTopGradeSubject(gradesList) {
  if (gradesList.length === 0) return null;
  return gradesList.reduce((best, item) =>
    item.grade > best.grade ? item : best
  );
}
const sem1Grades = getGradesBySemester(grades, 1);
const sem2Grades = getGradesBySemester(grades, 2);
const yearGrades = [...sem1Grades, ...sem2Grades];

console.log("Средний балл за год", getAverageGrade(yearGrades));
const selectedSemesters = [1, 2];
console.log("Семестры:", selectedSemesters);
console.log("Общий итог за семестры:", getTotalBySemesters(grades, selectedSemesters));
console.log("Средний за 1 семестр:", getAverageGradeBySemester(grades, 1));
console.log("Лучший предмет:", getTopGradeSubject(grades));

const tabButtons = document.querySelectorAll(".tab-button");
const tabPanels = document.querySelectorAll(".tab-panel");

if (tabButtons.length > 0 && tabPanels.length > 0) {
  tabButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      tabButtons.forEach((b) => b.classList.remove("is-active"));
      tabPanels.forEach((p) => p.classList.add("is-hidden"));

      btn.classList.add("is-active");
      const targetPanel = document.querySelector(btn.dataset.target);
      if (targetPanel) {
        targetPanel.classList.remove("is-hidden");
      }
    });
  });
}

const list = document.querySelector("#grades-list");

if (list && Array.isArray(grades)) {
  grades.forEach((g) => {
    const item = document.createElement("li");
    item.textContent = `${g.subject} — ${g.grade}`;
    list.appendChild(item);
  });
}
