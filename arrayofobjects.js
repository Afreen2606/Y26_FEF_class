 let students =[{id:1,name:"Ravi",marks:85},
    {id:2,name:"Varun",marks:89},
    {id:3,name:"karthik",marks:95},
    {id:4,name:"Ram",marks:74},  ];
    console.log("----ALL STUDENTS DETAIL----");
    students.forEach(student=>{console.log(student.id,student.name,student.marks);});
    let passedStudents=students.filter(student=>student.marks>75);
    console.log(passedStudents);
    let studentNames=passedStudents.map(student=>student.name);
    console.log(studentNames);
    let totalm=passedStudents.reduce((total,student)=>total+student.marks,0);
    console.log("\nTotal Marks:",totalm);

