const { mongoose } = require("../db");
const{Schema} = mongoose;
const bookSchema = new mongoose.Schema({
  title: { type: String, required: true },
  author: { type: String, required: true },
  genre: String,
  published_year: Number,
  price: Number,
  in_stock: Boolean,
  pages: Number,
  publisher: String,
});

const Book = mongoose.model("Book", bookSchema);
module.exports=Book

