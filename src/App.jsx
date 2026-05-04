import { useEffect, useState } from 'react'
import axios from 'axios'
import './App.css'
import './Form.css';


function App() {

  const [students, setStudents] = useState([]);

  const [studentName, setStudentName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [course, setCourse] = useState("");
  const [age, setAge] = useState("");
  const [address, setAddress] = useState("");
  const [updateMode, setUpdateMode] = useState(false);
  const [selectedId, setSelectedId] = useState(null);

  useEffect(() => {
    axios
      .get("http://localhost:8080/api/students")
      .then((res) => setStudents(res.data));
      console.log(students);
  }, [students])

  const addStudent = () => {
    console.log(students);
    
    axios
      .post("http://localhost:8080/api/students", {
        studentName,
        email,
        phone,
        course,
        age,
        address
      })
      .then((res) => {
        console.log(res);
        setStudentName('');
        setEmail('');
        setPhone('');
        setCourse('');
        setAge('');
        setAddress('');
        alert("Student added successfully!");
      }).catch((err) => {
        console.log(err);
        alert("Error adding student. Please try again.");
      })
  };

  const deleteStudent = (id) => {
    axios
      .delete(`http://localhost:8080/api/students/${id}`)
      .then((res) => {
        console.log(res);
        alert("Student deleted successfully!");
      }).catch((err) => {
        console.log(err);
        alert("Error deleting student. Please try again.");
      })
  }

  const updatebtn = (id) => {

    setUpdateMode(true);
    let currentStudent = students.find((student) => student.id === id);
    setStudentName(currentStudent.studentName);
    setEmail(currentStudent.email);
    setPhone(currentStudent.phone);
    setCourse(currentStudent.course);
    setAge(currentStudent.age);
    setAddress(currentStudent.address);
    setSelectedId(id);
  }

  const updateStudent = () => {
    axios
      .put(`http://localhost:8080/api/students/${selectedId}`, {
        studentName,
        email,
        phone,
        course,
        age,
        address
      })
      .then((res) => {
        console.log(res);
        alert("Student updated successfully!");
        setUpdateMode(false);
        setSelectedId(null);
        setStudentName('');
        setEmail('');
        setPhone('');
        setCourse('');
        setAge('');
        setAddress('');

      }).catch((err) => {
        console.log(err);
        alert("Error updating student. Please try again.");
      })
  }

  return (
    <>
    
    <div className="form-container">
  <h2>Student Form</h2>

  <div className="form-grid">

    <div className="form-group">
      <label>Name:</label>
      <input type="text" value={studentName} onChange={(e) => setStudentName(e.target.value)} />
    </div>

    <div className="form-group">
      <label>Email:</label>
      <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
    </div>

    <div className="form-group">
      <label>Phone:</label>
      <input type="text" value={phone} onChange={(e) => setPhone(e.target.value)} />
    </div>

    <div className="form-group">
      <label>Course:</label>
      <input type="text" value={course} onChange={(e) => setCourse(e.target.value)} />
    </div>

    <div className="form-group">
      <label>Age:</label>
      <input type="number" value={age} onChange={(e) => setAge(e.target.value)} />
    </div>

    <div className="form-group">
      <label>Address:</label>
      <input type="text" value={address} onChange={(e) => setAddress(e.target.value)} />
    </div>

  </div>
  {updateMode ? (
    <button type="button" className="btn btn-warning m-3" onClick={updateStudent}>Edit Update Student</button>
  ) : ( 
  <button type="button" className="btn btn-primary m-3" onClick={addStudent}>Add Student</button>)}

</div>
    
      <h1 className='text-dark text-center'>Student Application</h1>   
      <table className="table">
        <thead>
          <tr>
            <th scope="col">#</th>
            <th scope="col">Student Name</th>
            <th scope="col">Email</th>
            <th scope="col">Phone</th>
            <th scope="col">Course</th>
            <th scope="col">Age</th>
            <th scope="col">Address</th>
            
          </tr>
        </thead>
        <tbody>
          {students.map((student, index) => (
            <tr key={index}>
              <th scope="row">{index + 1}</th>
              <td>{student.studentName}</td>
              <td>{student.email}</td>
              <td>{student.phone}</td>
              <td>{student.course}</td>
              <td>{student.age}</td>
              <td>{student.address}</td>
              <td><button className="btn btn-danger" onClick={() => deleteStudent(student.id)}>Delete</button></td>
              <td><button className="btn btn-warning" onClick={() => updatebtn(student.id)}>Update</button></td>
            </tr>
          ))}
        </tbody>
      </table> 
    </>
  )
}

export default App
