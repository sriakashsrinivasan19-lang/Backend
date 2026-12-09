import { useState, useEffect } from "react";

const StudentManagement=()=> {

    const [students, setStudents] = useState(() => {
        const savedData = localStorage.getItem("students");
        return savedData ? JSON.parse(savedData) : [];
    });

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [age, setAge] = useState("");
    const [course, setCourse] = useState("");

    const [editId, setEditId] = useState(null);
    const [search, setSearch] = useState("");

    // Store data in LocalStorage
    useEffect(() => {
        localStorage.setItem("students", JSON.stringify(students));
    }, [students]);

    // Add and Update Student
    const handleSubmit = (e) => {
        e.preventDefault();

        if (!name || !email || !age || !course) {
            alert("Please fill all fields");
            return;
        }

        if (editId !== null) {

            const updatedStudents = students.map((student) =>
                student.id === editId
                    ? { ...student, name, email, age, course }
                    : student
            );

            setStudents(updatedStudents);
            setEditId(null);

        } else {

            const newStudent = {
                id: Date.now(),
                name,
                email,
                age,
                course
            };

            setStudents([...students, newStudent]);
        }

        setName("");
        setEmail("");
        setAge("");
        setCourse("");
    };

    // Edit Student
    const handleEdit = (student) => {
        setName(student.name);
        setEmail(student.email);
        setAge(student.age);
        setCourse(student.course);
        setEditId(student.id);
    };

    // Delete Student
    const handleDelete = (id) => {
        const filteredStudents = students.filter(
            (student) => student.id !== id
        );

        setStudents(filteredStudents);
    };

    // Search Student
    const filteredStudents = students.filter((student) =>
        student.name.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="min-h-screen bg-gray-100 p-6">

            <h1 className="text-3xl font-bold text-center mb-6">
                Student Management
            </h1>

            {/* Student Form */}

            <div className="max-w-xl mx-auto bg-white p-6 rounded-lg shadow">

                <h2 className="text-xl font-semibold mb-4">
                    {editId !== null ? "Update Student" : "Add Student"}
                </h2>

                <form onSubmit={handleSubmit} className="space-y-3">

                    <input
                        type="text"
                        placeholder="Student Name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full border p-2 rounded"
                    />

                    <input
                        type="email"
                        placeholder="Email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full border p-2 rounded"
                    />

                    <input
                        type="number"
                        placeholder="Age"
                        value={age}
                        onChange={(e) => setAge(e.target.value)}
                        className="w-full border p-2 rounded"
                    />

                    <input
                        type="text"
                        placeholder="Course"
                        value={course}
                        onChange={(e) => setCourse(e.target.value)}
                        className="w-full border p-2 rounded"
                    />

                    <button
                        type="submit"
                        className="w-full bg-blue-600 text-white p-2 rounded hover:bg-blue-700"
                    >
                        {editId !== null ? "Update Student" : "Add Student"}
                    </button>

                </form>

            </div>

            {/* Student List */}

            <div className="max-w-5xl mx-auto mt-8">

                <div className="flex justify-between items-center mb-4">

                    <h2 className="text-xl font-bold">
                        Student List
                    </h2>

                    <p className="font-semibold">
                        Total Students: {students.length}
                    </p>

                </div>

                <input
                    type="text"
                    placeholder="Search student by name..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="w-full border p-2 rounded mb-4"
                />

                <div className="overflow-x-auto bg-white rounded-lg shadow">

                    <table className="w-full text-left">

                        <thead className="bg-gray-200">
                            <tr>
                                <th className="p-3">ID</th>
                                <th className="p-3">Name</th>
                                <th className="p-3">Email</th>
                                <th className="p-3">Age</th>
                                <th className="p-3">Course</th>
                                <th className="p-3">Action</th>
                            </tr>
                        </thead>

                        <tbody>

                            {filteredStudents.map((student, index) => (

                                <tr key={student.id} className="border-t">

                                    <td className="p-3">{index + 1}</td>

                                    <td className="p-3">{student.name}</td>

                                    <td className="p-3">{student.email}</td>

                                    <td className="p-3">{student.age}</td>

                                    <td className="p-3">{student.course}</td>

                                    <td className="p-3 space-x-2">

                                        <button
                                            onClick={() => handleEdit(student)}
                                            className="bg-green-500 text-white px-3 py-1 rounded"
                                        >
                                            Edit
                                        </button>

                                        <button
                                            onClick={() => handleDelete(student.id)}
                                            className="bg-red-500 text-white px-3 py-1 rounded"
                                        >
                                            Delete
                                        </button>

                                    </td>

                                </tr>

                            ))}

                            {filteredStudents.length === 0 && (
                                <tr>
                                    <td colSpan="6" className="text-center p-4">
                                        No Students Found
                                    </td>
                                </tr>
                            )}

                        </tbody>

                    </table>

                </div>

            </div>

        </div>
    );
}

export default StudentManagement;
