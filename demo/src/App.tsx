import AvailableCourse from "./assets/components/AvailableCourse";
import EnrolledStudents from "./assets/components/EnrolledStudents";
import RegisterCourse from "./assets/components/RegisterCourse";
import Courses from "./assets/Courses"
import {  Route, Routes } from "react-router-dom";


function App() {


  return (
    <>
      <Courses/>
        <Routes>
         
          <Route path="/registercourse" element={<RegisterCourse/>} />
          <Route path="/availablecourse" element={<AvailableCourse/>}/>
          <Route path="/enrolledstudents" element={<EnrolledStudents/>}/>
        </Routes>
     
    </>
  )
}

export default App
