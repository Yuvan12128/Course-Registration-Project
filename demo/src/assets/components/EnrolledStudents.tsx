import { Table } from "flowbite-react";
import { TableBody } from "flowbite-react";
import { TableCell } from "flowbite-react";
import { TableHead } from "flowbite-react";
import { TableHeadCell } from "flowbite-react";
import { TableRow } from "flowbite-react";  
import { useEffect, useState } from "react";
function    AvailableCourse() {

  const [courses, setCourses] = useState([]);

  useEffect(() => {
    fetch("http://localhost:8080/courses/enrolled")
      .then((response) => response.json())
      .then((data) => setCourses(data))
      .catch((error) => console.error("Error fetching courses:", error));
  }, []);
  return (
    <div>
      
     <div className="overflow-x-auto mt-1.5 mr-1.5 mb-1.5 ml-1.5">
      <Table>
        <TableHead>
          <TableRow>
            <TableHeadCell>Course </TableHeadCell>
            <TableHeadCell>Email Id</TableHeadCell>
            <TableHeadCell>Course Name</TableHeadCell>

          </TableRow>
        </TableHead>
            { courses.map((course) => (
        <TableBody className="divide-y">
          <TableRow className="bg-white dark:border-gray-700 dark:bg-gray-800">
             <TableCell className="whitespace-nowrap font-medium text-gray-900 dark:text-white">
              {course.name}
            </TableCell>
            <TableCell>{course.emailId}</TableCell>
            <TableCell>{course.courseName}</TableCell>
           
          </TableRow>
        </TableBody>
            ))
            }     
      </Table>
    </div>
    </div>
  );
}       
export default   AvailableCourse;