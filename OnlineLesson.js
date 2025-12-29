import { Lesson } from './Lesson.js';

export class OnlineLesson extends Lesson {
    #platform;

    constructor(title = "Новый онлайн-урок", duration = 60, isCompleted = false, platform = "Zoom") {
        super(title, duration, isCompleted);
        this.#platform = platform;
    }

    get platform() {
        return this.#platform;
    }

    set platform(value) {
        if (typeof value === 'string' && value.trim() !== '') {
            this.#platform = value;
        } else {
            console.error('Платформа должна быть непустой строкой');
        }
    }

    show() {
        console.log(`Онлайн-урок: ${this.title}`);
        console.log(`Длительность: ${this.duration} мин`);
        console.log(`Завершен: ${this.isCompleted ? 'Да' : 'Нет'}`);
        console.log(`Платформа: ${this.#platform}`);
    }

    delete() {
        console.log(`Онлайн-урок на платформе ${this.#platform} удален`);
        super.delete();
    }

    copy() {
        return new OnlineLesson(this.title, this.duration, this.isCompleted, this.#platform);
    }

    static clone(lesson) {
        if (!(lesson instanceof OnlineLesson)) {
            throw new Error('Можно клонировать только объекты класса OnlineLesson');
        }
        return new OnlineLesson(lesson.title, lesson.duration, lesson.isCompleted, lesson.platform);
    }
}