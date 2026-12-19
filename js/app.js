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

if (form && message) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const login = document.querySelector("#login").value;
    const password = document.querySelector("#pwd").value;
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
  { subject: "Проектирование интерфейсов", semester: 3, grade: 5 },
  { subject: "Базы данных", semester: 3, grade: 4 },
  { subject: "Операционные системы", semester: 2, grade: 4 },
];
function getGradesBySemester(gradesList, semester) {
  return gradesList.filter((item) => item.semester === semester);
}

function getAverageGrade(gradesList) {
  if (gradesList.length === 0) {
    return 0;
  }

  const sum = gradesList.reduce((acc, item) => acc + item.grade, 0);
  return sum / gradesList.length;
}

console.log(getGradesBySemester(grades, 3));
console.log(getAverageGrade(grades));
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