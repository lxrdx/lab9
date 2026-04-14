// 1
class Student {
	constructor(name, age, course) {
		this.name = name;
		this.age = age;
		this.course = course;
	}

	showInfo() {
		return `Имя: ${this.name}, Возраст: ${this.age}, Курс: ${this.course}`;
	}
}

let student1 = new Student("Иван", 18, 2);
let student2 = new Student("Анна", 19, 3);

document.getElementById("output").innerHTML += student1.showInfo() + "<br>";
document.getElementById("output").innerHTML += student2.showInfo() + "<br>";


// 2
class Component {
	constructor(selector) {
		this.$el = document.querySelector(selector);
	}

	blockHide() {
		this.$el.style.display = "none";
	}

	editColor(color) {
		this.$el.style.background = color;
	}

	show() {
		this.$el.style.display = "block";
	}
}

class Box extends Component {
	constructor(selector, size, color) {
		super(selector);
		this.$el.style.width = size + "px";
		this.$el.style.height = size + "px";
		this.$el.style.background = color;
	}
}

let box1 = new Box("#box1", 150, "blue");

setTimeout(() => {
	box1.editColor("green");
}, 2000);

setTimeout(() => {
	box1.blockHide();
}, 4000);

setTimeout(() => {
	box1.show();
}, 6000);