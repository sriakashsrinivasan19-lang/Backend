
import React, { useState, useRef } from "react";

const StudentForm = () => {

    const nameRef = useRef(null);
    const emailRef = useRef(null);
    const ageRef = useRef(null);

    const [studentList, setStudentList] = useState([]);

    const addStudent = () => {

        const studentName = nameRef.current.value;
        const studentEmail = emailRef.current.value;
        const studentAge = ageRef.current.value;

        if (!studentName || !studentEmail || !studentAge) {
            alert("Please fill all the fields");
            return;
        }

        const newStudent = {
            id: Date.now(),
            name: studentName,
            email: studentEmail,
            age: studentAge
        };

        setStudentList([...studentList, newStudent]);

        nameRef.current.value = "";
        emailRef.current.value = "";
        ageRef.current.value = "";

        nameRef.current.focus();

    };

    return (
        <div>

            <h2>Student Form</h2>

            <input
                type="text"
                placeholder="Enter Name"
                ref={nameRef}
            />

            <br /><br />

            <input
                type="email"
                placeholder="Enter Email"
                ref={emailRef}
            />

            <br /><br />

            <input
                type="number"
                placeholder="Enter Age"
                ref={ageRef}
            />

            <br /><br />

            <button onClick={addStudent}>
                Add Student
            </button>

            <h2>Student Details</h2>

            {studentList.map((student) => (

                <div key={student.id}>

                    <h3>Name: {student.name}</h3>

                    <p>Email: {student.email}</p>

                    <p>Age: {student.age}</p>

                    <hr />

                </div>

            ))}

        </div>
    );

};

export default StudentForm;