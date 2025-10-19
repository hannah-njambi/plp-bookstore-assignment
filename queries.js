const { connectDB, mongoose } = require("./db");
const Book = require("./models/book");

async function runQueries() {
  try {
    await connectDB();

    //  1. Finding all books in a specific genre
    const selfHelpBooks = await Book.find({ genre: "Self-Help" });
    console.log("\n All Self-Help Books:");
    console.log(selfHelpBooks);

    //  2. Finding books published after a certain year
    const booksAfter2015 = await Book.find({ published_year: { $gt: 2015 } });
    console.log("\n📅 Books published after 2015:");
    console.log(booksAfter2015);

    //  3. Finding books by a specific author
    const booksByOrwell = await Book.find({ author: "George Orwell" });
    console.log("\n Books by George Orwell:");
    console.log(booksByOrwell);

    //  4. Updating the price of a specific book
    await Book.updateOne({ title: "Dune" }, { $set: { price: 16.99 } });
    console.log("\n Updated the price of 'Dune'.");

    //  5. Deleting a book by its title
    await Book.deleteOne({ title: "Educated" });
    console.log("\n Deleted book titled 'Educated'.");

    //  Task 3 - Advanced Queries
    // Find books that are both in stock and published after 2010
    const inStockRecentBooks = await Book.find({
      in_stock: true,
      published_year: { $gt: 2010 },
    });
    console.log("\n Books in stock and published after 2010:");
    console.log(inStockRecentBooks);

    const projection = await Book.find({}, { title: 1, author: 1, price: 1, _id: 0 });
    console.log("\n Projection (title, author, price only):");
    console.log(projection);

    // Sorting: by price ascending and descending
    const sortedAsc = await Book.find().sort({ price: 1 });
    const sortedDesc = await Book.find().sort({ price: -1 });
    console.log("\n Books sorted by price (ascending):");
    console.log(sortedAsc);
    console.log("\n Books sorted by price (descending):");
    console.log(sortedDesc);

   // limiting and skip (5 books per page)
    const page1 = await Book.find().limit(5).skip(0);
    const page2 = await Book.find().limit(5).skip(5);
    console.log("\n Page 1 (first 5 books):");
    console.log(page1);
    console.log("\n Page 2 (next 5 books):");
    console.log(page2);

    //  Task 5 - Indexing
    await Book.collection.createIndex({ title: 1 });
    console.log("\n Index created on title field.");

    await Book.collection.createIndex({ author: 1, published_year: 1 });
    console.log(" Compound index created on author and published_year.");

    // Demonstrating performance improvement using explain()
    const explainResult = await Book.find({ genre: "Self-Help" }).explain("executionStats");
    console.log("\n Query performance with index:");
    console.log(JSON.stringify(explainResult.executionStats, null, 2));

  } catch (error) {
    console.error(" Error running queries:", error);
  } finally {
    await mongoose.connection.close();
    console.log("\n MongoDB connection closed.");
  }
}

runQueries();


