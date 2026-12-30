
const fs = require('fs');

// CREATE FILE
fs.writeFileSync('student.txt', 'Name: Pari\nRoll No: 799');

console.log('File created successfully!');

// READ FILE
const data = fs.readFileSync('student.txt', 'utf8');

console.log('File Content:');
console.log(data);

// UPDATE FILE
fs.appendFileSync('student.txt', '\nCourse: CSE');

console.log('File updated successfully!');

// READ UPDATED FILE
const updatedData = fs.readFileSync('student.txt', 'utf8');

console.log('Updated Content:');
console.log(updatedData);

// DELETE FILE
fs.unlinkSync('student.txt');

console.log('File deleted successfully!');
