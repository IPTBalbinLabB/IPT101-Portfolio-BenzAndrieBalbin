// app.js

import { book, student } from "./book.js";

console.log("=== Book & Borrower Tracker ===");
console.log("Book:", book.getBookInfo());
console.log("Borrower:", student.getStudentInfo());
console.log(`Transaction: ${student.name} borrowed "${book.title}".`);