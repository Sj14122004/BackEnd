OOPS is used to strcture our code
In opps to we use class to create the blueprint
=>Prototype=>New Operator
=>Constructors
=>Classes
=>Keywords(extends,super)

1=> Object Prototypes: Prototypes are the mechanism by which javaScript objects inherit features from one another
It is like a single template object that all object inherit methods and properties form whithout having their own copy
arr.__proto__(reference)
Array.prototype(actual object)
String.prototype
Prototpye take single memory 
like arr.toLowercase === arr.toLowercase ==> true beacuse toLowerCase take singe meomry 

2:=> Factory Function
A function that creates objects
function PersonMaker(name,age) {
    cosnt person = {
        name: name,
        age: age,
        talk() {
            console.log(`Hi, my name is ${this.name}`);
        }
    }
    return person;
}

from this we can create as many person as we need.we do not need to create oject for every person
 
like the prototype method take single meomery but this function that we create take diff memory means their copis formed as the person we create.This use too much memory.
That is the disadvantage of Factory function.So we use New Operator

New Operator==>We use constructor Here.Constructor does not return anything and start with capital letter

function Person(name,age) {
    this.name = name;
    this.age = age;
}
Person.prototype.talk = function () {
    console.log(`hi, my name is ${this.name}`);
}
let p1 = new  Person("adam",25);===> this are the instances
let p2 = new  Person("Shivam",25);
if our constructor have prototype property.then the p1 will access the prototype
new create the blank space in the memory
if we create the person from this method the function will not take the extra space and their copie will not formed
The new Operator lets developers create an instances of user defined object type or of one of the built in object that has a constructor function

Classes==> Classes are a template for cerating obejcts.The  constructor metho d is special method of a class for creating and initializing an object instances of that class

class person {
    constructor(name,age) {
        this.name = name;
        this.age = age;
    }
    talk() {
        console.log(`hi, my name is ${this .name}`);
    }
}


Inheritance ==> Inhertance is mechanism that allows us to create new classes on the basis of already existing classes
class student  {
    constructor(name,age,marks) {
        this.name = name;
        this.age = age;
        this.marks = marks;
      } 
    talk () {
        console.log(`hi, i am ${this.name}`);
    }
}
class teacher  {
    constructor(name,age,subject) {
        this.name = name;
        this.age = age;
        this.subject = subject;
    }
    talk () {
        console.log(`hi, i am ${this.name}`);
    }
}
let stu1 = new student("adam",25,95)

With the help of the inheritance we can remove this repition because as we see there is two different classes but the main differecne between them is the subject and marks remaining name and age is the same
 
Now we will create  new class for the things that are repeating 
class person () {
    constructor(name,age) {
        this.name = name;
        this.age = age;
    }
    talk () {
        console.log(`hi i am ${this.name}`)
    }
}

now we can remove talk name and age from the upper classes from both

Child class inherit properties from the Parent Class

Suppose the Person is the parent class and student is child class. So child class can inherit the properties from parent class that is the Person
so we write like this ==> class student extends Perosn 

From the person we created we usel like this 

class student extends Person {
    constructor (name, age, marks) {
        super(name,age)==>Parent class construcotr is being called
        this.marks = marks;
    }
}

classTeacher extends Person {
    constructor (name,age,subject) {
        super(name,age);==> Parent class constructor is being called
        this.subject = subject;
    }
}