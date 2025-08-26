/*Practice: Library Management System
Instructions
Scenario:
You are tasked with designing a library management system. The library
lends out various types of items such as books, DVDs, and magazines. While
all items share some common properties (e.g., title, id, isAvailable), each
type has unique properties and behaviors. For example:
● Books have an author and a genre.
● DVDs have a director and duration.
● Magazines have an issueNumber and publisher.
Tasks
1. Step 1: Create a Base Class
○ Define a class LibraryItem to represent shared properties
(title, id, isAvailable) and methods (e.g., checkOut() and
returnItem()).
2. Step 2: Extend the Base Class
○ Create child classes Book, DVD, and Magazine that inherit from
LibraryItem.
○ Add unique properties and methods for each child class:
■ Book: Add properties like author and genre.
■ DVD: Add properties like director and duration.
■ Magazine: Add properties like issueNumber and publisher.
3. Step 3: Instantiate Objects
○ Create instances of each class and test the shared and unique
methods.
1
4. Step 4: Test the Inheritance
○ Use inherited methods like checkOut() and returnItem() to
manage the availability of items.
○ Test accessing and displaying unique properties of each child
class*/
// Parent class
class LibraryItem{
    constructor(title,id,isAvailable){
        this.title = title;
        this.id = id;
        this.isAvailable = isAvailable;
    }
checkOut(){
    if(this.isAvailable){
       console.log(`${this.title} being checked out`);
        this.isAvailable = false;
    } else
    console.log("Item out of stock");
}
returnItem(){
    if(!this.isAvailable){
        this.isAvailable = true;
        console.log("Item has been returned");
    } else
    console.log("This has not been checked out");
}
}
//Child classes
class Book extends LibraryItem{
    constructor(title,id,isAvailable,author, genre){
        super(title,id,isAvailable);
        this.author = author;
        this.genre = genre;
    }
    getAuthor()
    {
        return `${this.author} is author of the book ${this.title}`;
    }
}
class DVD extends LibraryItem{
    constructor(title,id,isAvailable,director, duration){
        super(title,id,isAvailable);
        this.director = director;
        this.duration = duration;
    }
    getDirector(){
        return `${this.director} is director of the movie title ${this.title}`;
    }
}
class Magazine extends LibraryItem{
    constructor(title,id,isAvailable,issueNumber, publisher){
        super(title,id,isAvailable);
        this.issueNumber = issueNumber;
        this.publisher = publisher;
    }
    getPublisher(){
        return `${this.title}  ${this.issueNumber} has been published by ${this.publisher}`;
    }
}
//Instantiate Obejects
let book1 = new Book("Catcher in the Rye", 1234, true, "J.D. Salinger", "Fiction");
let DVD1 = new DVD("Gladiator", 453, false,"George Lucas", 168);
let magazine1 = new Magazine("Readers Digest", 542, true, 12, "XYZ Publishing");
// Call and test methods

book1.returnItem();
book1.checkOut();
console.log(book1.getAuthor());
DVD1.checkOut();
DVD1.returnItem();
console.log(DVD1.getDirector());
magazine1.checkOut();
console.log(magazine1.getPublisher());
console.log(`${book1.author} is the author of ${book1.title}`);
