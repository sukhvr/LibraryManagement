const Book = require('../models/book.model');
const {dbConnection} =  require('../connection');

const books =[
  {
    "title": "Learning Node.js",
    "isbn": "978-1-4919-3000-1",
    "publish_year": "2021",
    "edition": "3rd",
    "category_code": "101",
    "category_name":"computer",
    "issued": false,
    "publisher_id": "671f10c5a0a9f1001a223b22",
    "total_copies": 50,
    "available_copies": 40
  },
  {
    "title": "Mastering MongoDB",
    "isbn": "978-1-59327-584-6",
    "publish_year": "2020",
    "edition": "2nd",
    "category_code": "101",
    "category_name":"computer",
    "issued": false,
    "publisher_id": "671f10c5a0a9f1001a223b23",
    "total_copies": 30,
    "available_copies": 20
  },
  {
    "title": "Clean Code",
    "isbn": "978-0-13-235088-4",
    "publish_year": "2019",
    "edition": "1st",
    "category_code": "101",
    "category_name":"computer",
    "issued": false,
    "publisher_id": "671f10c5a0a9f1001a223b24",
    "total_copies": 60,
    "available_copies": 50
  },
  {
    "title": "JavaScript: The Good Parts",
    "isbn": "978-0-596-51774-8",
    "publish_year": "2018",
    "edition": "1st",
    "category_code": "101",
    "category_name":"computer",
    "issued": false,
    "publisher_id": "671f10c5a0a9f1001a223b25",
    "total_copies": 25,
    "available_copies": 15
  },
  {
    "title": "Python Crash Course",
    "isbn": "978-1-59327-928-8",
    "publish_year": "2022",
    "edition": "3rd",
    "category_code": "101",
    "category_name":"computer",
    "issued": false,
    "publisher_id": "671f10c5a0a9f1001a223b26",
    "total_copies": 40,
    "available_copies": 30
  },
  {
    "title": "Database Systems Concepts",
    "isbn": "978-0-07-802215-9",
    "publish_year": "2017",
    "edition": "6th",
    "category_code": "101",
    "category_name":"computer",
    "issued": false,
    "publisher_id": "671f10c5a0a9f1001a223b27",
    "total_copies": 35,
    "available_copies": 25
  },
  {
    "title": "History of India",
    "isbn": "978-1-119-32091-3",
    "publish_year": "2021",
    "edition": "10th",
    "category_code": "102",
    "category_name":"History",
    "issued": false,
    "publisher_id": "671f10c5a0a9f1001a223b28",
    "total_copies": 45,
    "available_copies": 35
  },
  {
    "title": "Two states",
    "isbn": "978-1-118-80152-8",
    "publish_year": "2020",
    "edition": "6th",
    "category_code": "104",
    "category_name":"Fiction",
    "issued": false,
    "publisher_id": "671f10c5a0a9f1001a223b29",
    "total_copies": 20,
    "available_copies": 10
  },
  {
    "title": "React in Action",
    "isbn": "978-1-61729-385-6",
    "publish_year": "2023",
    "edition": "1st",
    "category_code": "101",
    "category_name":"computer",
    "issued": false,
    "publisher_id": "671f10c5a0a9f1001a223b30",
    "total_copies": 55,
    "available_copies": 45
  },
  {
    "title": "Full Stack Development with guru ji",
    "isbn": "978-1-78953-846-1",
    "publish_year": "2024",
    "edition": "2nd",
    "category_code": "101",
    "category_name":"computer",
    "issued": false,
    "publisher_id": "671f10c5a0a9f1001a223b31",
    "total_copies": 70,
    "available_copies": 60
  }
]


async function addBooks() {
    try {
        await dbConnection();
        await Book.insertMany(books);
        console.log("Books added")

    } catch (error) {
        console.log(error);   
    }
}
addBooks().catch(e=> console.log(e)
)

// module.exports = addBooks;
