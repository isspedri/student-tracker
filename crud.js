const { students } = require('./data');

// READ: Get all students
const getAllStudents = () => students;

// CREATE: Add a new student
const addStudent = (student) => students.push(student);

// UPDATE: Change a grade by ID
const updateGrade = (id, newGrade) => {
    const student = students.find(s => s.id === id);
    if (student) student.grade = newGrade;
};

// DELETE: Remove a student by ID
const deleteStudent = (id) => {
    const index = students.findIndex(s => s.id === id);
    if (index !== -1) students.splice(index, 1);
};

// SEARCH: Find by Name
const findByName = (name) => students.filter(s => s.name.toLowerCase().includes(name.toLowerCase()));

// SEARCH: Find by Grade
const findByGrade = (grade) => students.filter(s => s.grade === grade);

module.exports = { getAllStudents, addStudent, updateGrade, deleteStudent, findByName, findByGrade };