export const book = {
  title: "A Tale of two cities",
  author: "Charley Dickens",
  year: 1859,
 

  getBookInfo() {
    return `${this.title} by ${this.author} (${this.year})`;
  }
}

export const student = {
  name: "Benz Andrie P. Balbin",
  studentId: "2026-6719",
  courseYear: "BSIT - 2nd Year",

  getStudentInfo() {
    return `${this.name} [ID: ${this.studentId}] - ${this.courseYear}`;
  }
};