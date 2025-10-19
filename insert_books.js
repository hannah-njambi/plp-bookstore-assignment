const { connectDB, mongoose } = require("./db");
const Book = require ("./models/bookModel")


async function main() {
  try {
   
    await mongoose.connect("mongodb://localhost:27017/plp_bookstore");
    console.log(" Connected to MongoDB via Mongoose");

    const books = [
      { title: "The Silent Patient", author: "Alex Michaelides", genre: "Thriller", published_year: 2019, price: 15.99, in_stock: true, pages: 336, publisher: "Celadon Books" },
      { title: "Atomic Habits", author: "James Clear", genre: "Self-Help", published_year: 2018, price: 18.99, in_stock: true, pages: 320, publisher: "Penguin Random House" },
      { title: "Becoming", author: "Michelle Obama", genre: "Biography", published_year: 2018, price: 20.5, in_stock: true, pages: 448, publisher: "Crown" },
      { title: "The Alchemist", author: "Paulo Coelho", genre: "Fiction", published_year: 1988, price: 12.99, in_stock: true, pages: 208, publisher: "HarperOne" },
      { title: "Educated", author: "Tara Westover", genre: "Memoir", published_year: 2018, price: 17.99, in_stock: false, pages: 352, publisher: "Random House" },
      { title: "Dune", author: "Frank Herbert", genre: "Science Fiction", published_year: 1965, price: 14.5, in_stock: true, pages: 688, publisher: "Chilton Books" },
      { title: "The Power of Habit", author: "Charles Duhigg", genre: "Self-Help", published_year: 2012, price: 16.75, in_stock: false, pages: 371, publisher: "Random House" },
      { title: "1984", author: "George Orwell", genre: "Dystopian", published_year: 1949, price: 13.4, in_stock: true, pages: 328, publisher: "Secker & Warburg" },
      { title: "Sapiens", author: "Yuval Noah Harari", genre: "History", published_year: 2011, price: 19.99, in_stock: true, pages: 443, publisher: "Harper" },
      { title: "The Subtle Art of Not Giving a F*ck", author: "Mark Manson", genre: "Self-Help", published_year: 2016, price: 14.99, in_stock: true, pages: 224, publisher: "HarperOne" },
    ];

    await Book.insertMany(books);
    console.log(" 10 books inserted successfully!");
  } catch (error) {
    console.error(" Error:", error);
  } finally {

    await mongoose.disconnect();
    console.log(" Connection closed");
  }
}

main();
