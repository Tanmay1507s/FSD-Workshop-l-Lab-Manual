
import fs from 'fs';

// 1. CREATE a directory
if (!fs.existsSync('myFolder')) {
    fs.mkdirSync('myFolder');
    console.log('Directory created successfully');
}

// 2. CREATE a file and write data
fs.writeFileSync(
    'myFolder/student.txt',
    'Name: Tanmay\nBranch: ECE\nYear: 2nd Year'
);
console.log('File created and data written successfully');

// 3. READ the file
const data = fs.readFileSync(
    'myFolder/student.txt',
    'utf8'
);
console.log('\nFile Content:');
console.log(data);

// 4. UPDATE the file
fs.appendFileSync(
    'myFolder/student.txt',
    '\nCollege: ABES Engineering College'
);
console.log('\nFile updated successfully');

// Display updated content
const updatedData = fs.readFileSync(
    'myFolder/student.txt',
    'utf8'
);
console.log('\nUpdated File Content:');
console.log(updatedData);

// 5. RENAME the file
fs.renameSync(
    'myFolder/student.txt',
    'myFolder/student-details.txt'
);
console.log('\nFile renamed successfully');

// 6. DELETE the file
fs.unlinkSync('myFolder/student-details.txt');
console.log('File deleted successfully');

// 7. DELETE the directory
fs.rmdirSync('myFolder');
console.log('Directory deleted successfully');
