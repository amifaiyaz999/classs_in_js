class Dog {
  constructor(naam, brd, age) {
    this.name = naam;
    this.breed = brd;
    this.age = age;
    this.isSLeeping = false;
  }
  bark() {
    if (this.isSLeeping) {
      return `${this.name} say woof..woof`;
    }
    return `${this.name} is sleeping..shhhh`
  }
  introduce() {
    return `Hi , I am ${this.name}, a ${this.age}-years-old ${this.breed}`;
  }
}

const dog1 = new Dog("Jack", "Golden Retriever", 4);
const dog2 = new Dog("Lucky", "Poodle", 5);

document.writeln(`${dog1.name} introduces himself like that :${dog1.introduce()}
<br>`);
document.writeln(
  `${dog2.name} is sleeping or not: ${dog2.isSLeeping} .  So ${dog2.bark()} <br>`
);
