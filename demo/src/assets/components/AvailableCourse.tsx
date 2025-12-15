import { Table } from "flowbite-react";
import { TableBody } from "flowbite-react";
import { TableCell } from "flowbite-react";
import { TableHead } from "flowbite-react";
import { TableHeadCell } from "flowbite-react";
import { TableRow } from "flowbite-react";  
import { useEffect, useState } from "react";
function  AvailableCourse() {
  
  const [coursesAvailable, setCoursesAvailable] = useState([]);
  useEffect(() => {
    fetch("http://localhost:8080/courses")
      .then((response) => response.json())
      .then((data) => setCoursesAvailable(data))
      .catch((error) => console.error("Error fetching courses:", error));
  }, []);
  return (
    <div>
     
  <div className="overflow-x-auto mt-1.5 mr-1.5 mb-1.5 ml-1.5">
        <Table>
          <TableHead>
            <TableRow>
              <TableHeadCell className="text-center">Course </TableHeadCell>
              <TableHeadCell className="text-center">Course Name</TableHeadCell>
              <TableHeadCell className="text-center">Duration In Weeks</TableHeadCell>
              <TableHeadCell className="text-center">Trainer</TableHeadCell>
  
            </TableRow>
          </TableHead>
              { coursesAvailable.map((course) => (
          <TableBody className="divide-y">
            <TableRow className="bg-white dark:border-gray-700 dark:bg-gray-800">
               <TableCell className="text-center whitespace-nowrap font-medium text-gray-900 dark:text-white">
                {course.course}
              </TableCell>
              <TableCell className="text-center">{course.courseName}</TableCell>
              <TableCell className="text-center">{course.durationInWeeks}</TableCell>
              <TableCell className="text-center">{course.trainer}</TableCell>
            </TableRow>
          </TableBody>
              ))
              }     
        </Table>
      </div>

    </div>
  );
}
export default AvailableCourse;