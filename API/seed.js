const db = require('./database');

const students = [
    { name: "Alice Johnson", email: "alice.j@example.com", course: "Computer Science", date: "2024-09-01", status: "Active" },
    { name: "Bob Smith", email: "bob.s@example.com", course: "Information Technology", date: "2024-09-02", status: "Active" },
    { name: "Charlie Davis", email: "charlie.d@example.com", course: "Software Engineering", date: "2024-09-03", status: "Inactive" },
    { name: "Diana Prince", email: "diana.p@example.com", course: "Cyber Security", date: "2024-09-04", status: "Active" },
    { name: "Evan Wright", email: "evan.w@example.com", course: "Data Science", date: "2024-09-05", status: "Active" },
    { name: "Fiona Gallagher", email: "fiona.g@example.com", course: "Computer Science", date: "2024-09-06", status: "Graduated" },
    { name: "George Miller", email: "george.m@example.com", course: "Information Technology", date: "2024-09-07", status: "Active" },
    { name: "Hannah Abbott", email: "hannah.a@example.com", course: "Software Engineering", date: "2024-09-08", status: "Active" },
    { name: "Ian Somerhalder", email: "ian.s@example.com", course: "Cyber Security", date: "2024-09-09", status: "Inactive" },
    { name: "Jane Doe", email: "jane.d@example.com", course: "Data Science", date: "2024-09-10", status: "Active" },
    { name: "Kevin Hart", email: "kevin.h@example.com", course: "Computer Science", date: "2024-09-11", status: "Active" },
    { name: "Laura Croft", email: "laura.c@example.com", course: "Information Technology", date: "2024-09-12", status: "Graduated" },
    { name: "Michael Scott", email: "michael.s@example.com", course: "Software Engineering", date: "2024-09-13", status: "Active" },
    { name: "Nina Dobrev", email: "nina.d@example.com", course: "Cyber Security", date: "2024-09-14", status: "Active" },
    { name: "Oscar Isaac", email: "oscar.i@example.com", course: "Data Science", date: "2024-09-15", status: "Inactive" },
    { name: "Paul Wesley", email: "paul.w@example.com", course: "Computer Science", date: "2024-09-16", status: "Active" },
    { name: "Quinton Jackson", email: "quinton.j@example.com", course: "Information Technology", date: "2024-09-17", status: "Active" },
    { name: "Rachel Green", email: "rachel.g@example.com", course: "Software Engineering", date: "2024-09-18", status: "Graduated" },
    { name: "Sam Winchester", email: "sam.w@example.com", course: "Cyber Security", date: "2024-09-19", status: "Active" },
    { name: "Tina Fey", email: "tina.f@example.com", course: "Data Science", date: "2024-09-20", status: "Active" },
    { name: "Uma Thurman", email: "uma.t@example.com", course: "Computer Science", date: "2024-09-21", status: "Active" },
    { name: "Victor Stone", email: "victor.s@example.com", course: "Information Technology", date: "2024-09-22", status: "Inactive" }
];

db.serialize(() => {
    // Clear existing data
    db.run(`DELETE FROM students`, (err) => {
        if (err) console.error("Error clearing table:", err.message);
    });
    
    // Reset autoincrement sequence
    db.run(`DELETE FROM sqlite_sequence WHERE name='students'`, (err) => {
        if (err) console.error("Error resetting sequence:", err.message);
    });

    const stmt = db.prepare("INSERT INTO students (name, email, course, enrollmentDate, status) VALUES (?, ?, ?, ?, ?)");
    
    students.forEach(student => {
        stmt.run(student.name, student.email, student.course, student.date, student.status, (err) => {
            if (err) {
                console.error("Error inserting data", err.message);
            }
        });
    });
    
    stmt.finalize(() => {
        console.log("Database seeded successfully with 22 records.");
        db.close();
    });
});
