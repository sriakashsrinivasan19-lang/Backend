import React, { useState, useEffect, useRef } from "react";

const StudentManagement = () => {

    const nameRef = useRef(null);
    const emailRef = useRef(null);
    const ageRef = useRef(null);
    const courseRef = useRef(null);

    const [studentList, setStudentList] = useState([]);
    const [editId, setEditId] = useState(null);

    // Retrieve students from Local Storage

    useEffect(() => {

        const savedStudents = JSON.parse(
            localStorage.getItem("students")
        );

        if (savedStudents) {
            setStudentList(savedStudents);
        }

    }, []);

    // Save students in Local Storage

    useEffect(() => {

        localStorage.setItem(
            "students",
            JSON.stringify(studentList)
        );

    }, [studentList]);

    // Add Student

    const addStudent = () => {

        const studentName = nameRef.current.value;
        const studentEmail = emailRef.current.value;
        const studentAge = ageRef.current.value;
        const studentCourse = courseRef.current.value;

        const newStudent = {
            id: Date.now(),
            name: studentName,
            email: studentEmail,
            age: studentAge,
            course: studentCourse
        };

        setStudentList([...studentList, newStudent]);

        clearInputs();

    };

    // Clear Inputs

    const clearInputs = () => {

        nameRef.current.value = "";
        emailRef.current.value = "";
        ageRef.current.value = "";
        courseRef.current.value = "";

        nameRef.current.focus();

        setEditId(null);

    };

    // Edit Student

    const editStudent = (student) => {

        nameRef.current.value = student.name;
        emailRef.current.value = student.email;
        ageRef.current.value = student.age;
        courseRef.current.value = student.course;

        setEditId(student.id);

    };

    // Update Student

    const updateStudent = () => {

        const updatedStudents = studentList.map((student) =>
            student.id === editId
                ? {
                    ...student,
                    name: nameRef.current.value,
                    email: emailRef.current.value,
                    age: ageRef.current.value,
                    course: courseRef.current.value
                }
                : student
        );

        setStudentList(updatedStudents);

        clearInputs();

    };

    // Delete Student

    const deleteStudent = (id) => {

        const remainingStudents = studentList.filter(
            (student) => student.id !== id
        );

        setStudentList(remainingStudents);

    };

    return (

        <div>

            <h2>Student Management System</h2>

            <input ref={nameRef} placeholder="Enter Name" />
            <br /><br />

            <input ref={emailRef} placeholder="Enter Email" />
            <br /><br />

            <input ref={ageRef} type="number" placeholder="Enter Age" />
            <br /><br />

            <input ref={courseRef} placeholder="Enter Course" />
            <br /><br />

            {editId === null ? (

                <button onClick={addStudent}>
                    Add Student
                </button>

            ) : (

                <button onClick={updateStudent}>
                    Update Student
                </button>

            )}

            <button onClick={clearInputs}>
                Clear
            </button>

            <h3>Total Students: {studentList.length}</h3>

            {studentList.map((student) => (

                <div key={student.id}>

                    <h3>{student.name}</h3>

                    <p>Email: {student.email}</p>
                    <p>Age: {student.age}</p>
                    <p>Course: {student.course}</p>

                    <button onClick={() => editStudent(student)}>
                        Edit
                    </button>

                    <button onClick={() => deleteStudent(student.id)}>
                        Delete
                    </button>

                    <hr />

                </div>

            ))}

        </div>

    );

};

export default StudentManagement;