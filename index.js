import { OnlineLesson } from './OnlineLesson.js';

const lessons = [
    new OnlineLesson("JavaScript основы", 90, true, "Zoom"),
    new OnlineLesson("Node.js продвинутый", 120, false, "Microsoft Teams")
];

console.log("=== Демонстрация работы онлайн-уроков ===");
lessons.forEach((lesson, index) => {
    console.log(`\nУрок ${index + 1}:`);
    lesson.show();
});

console.log("\n=== Работа с геттерами/сеттерами ===");
lessons[0].platform = "Google Meet";
console.log(`Новая платформа первого урока: ${lessons[0].platform}`);

console.log("\n=== Демонстрация копирования ===");
const copiedLesson = lessons[0].copy();
console.log("Скопированный урок:");
copiedLesson.show();

console.log("\n=== Демонстрация клонирования ===");
const clonedLesson = OnlineLesson.clone(lessons[1]);
console.log("Клонированный урок (сравнение через ===):", clonedLesson === lessons[1]);
clonedLesson.show();