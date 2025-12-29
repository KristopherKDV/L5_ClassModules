export class Lesson {
    #title;
    #duration;
    #isCompleted;

    constructor(title = "Новый урок", duration = 45, isCompleted = false) {
        this.#title = title;
        this.#duration = duration;
        this.#isCompleted = isCompleted;
    }

    get title() {
        return this.#title;
    }

    set title(value) {
        if (typeof value === 'string' && value.trim() !== '') {
            this.#title = value;
        } else {
            console.error('Название урока должно быть непустой строкой');
        }
    }

    get duration() {
        return this.#duration;
    }

    set duration(value) {
        if (typeof value === 'number' && value > 0) {
            this.#duration = value;
        } else {
            console.error('Длительность должна быть положительным числом');
        }
    }

    get isCompleted() {
        return this.#isCompleted;
    }

    set isCompleted(value) {
        if (typeof value === 'boolean') {
            this.#isCompleted = value;
        } else {
            console.error('isCompleted должно быть булевым значением');
        }
    }

    show() {
        console.log(`Урок: ${this.#title}`);
        console.log(`Длительность: ${this.#duration} мин`);
        console.log(`Завершен: ${this.#isCompleted ? 'Да' : 'Нет'}`);
    }

    delete() {
        Object.keys(this).forEach(key => {
            this[key] = null;
        });
        console.log(`Урок "${this.#title}" удален`);
    }

    copy() {
        return this;
    }

    #markAsCompleted() {
        this.#isCompleted = true;
        console.log(`Урок "${this.#title}" отмечен как завершенный`);
    }

    completeLesson() {
        this.#markAsCompleted();
    }

    static clone(lesson) {
        if (!(lesson instanceof Lesson)) {
            throw new Error('Можно клонировать только объекты класса Lesson');
        }
        return new Lesson(lesson.title, lesson.duration, lesson.isCompleted);
    }
}