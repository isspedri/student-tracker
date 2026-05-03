const crud = require('./crud');

console.log("--- STUDENT TRACKER v1.0 ---");

// 1. Add a new student
crud.addStudent({ id: 11, name: "David Gomez", age: 20, grade: "B", attendance: 90 });

// 2. Update a grade
crud.updateGrade(3, "B"); // Changing Lamin's grade

// 3. Delete a student
crud.deleteStudent(7); // Removing Ousman

// 4. Search Demo
console.log("\nSearching for 'Fatou':");
console.table(crud.findByName("Fatou"));

console.log("\nSearching for Grade 'A' Students:");
console.table(crud.findByGrade("A"));

// 5. Final Table Display
console.log("\nAll Current Students:");
console.table(crud.getAllStudents());