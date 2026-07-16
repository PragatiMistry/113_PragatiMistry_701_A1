// Task 1
function getStudent() {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log("Task 1: Student details fetched");
            resolve("Pragati");
        }, 1000);
    });
}

// Task 2 (depends on Task 1)
function getMarks(student) {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log("Task 2: Marks fetched for", student);
            resolve(85);
        }, 1000);
    });
}

// Task 3 (depends on Task 2)
function getGrade(marks) {
    return new Promise((resolve) => {
        setTimeout(() => {
            let grade = marks >= 80 ? "A" : "B";
            console.log("Task 3: Grade calculated");
            resolve(grade);
        }, 1000);
    });
}

// Chained Promises
getStudent()
    .then((student) => {
        return getMarks(student);
    })
    .then((marks) => {
        return getGrade(marks);
    })
    .then((grade) => {
        console.log("Final Grade:", grade);
    })
    .catch((err) => {
        console.log(err);
    });