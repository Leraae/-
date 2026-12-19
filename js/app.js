function validateLogin(login, password) {
  if (login === "" || password === "") {
    return "Заполните оба поля";
  }

  if (login === "ivanov" && password === "student123") {
    return "Добро пожаловать!";
  }

  return "Неверный логин или пароль";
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