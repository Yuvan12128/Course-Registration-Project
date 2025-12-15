import { Button, Label, TextInput } from "flowbite-react";
import { useState } from "react";
import { Dropdown, DropdownItem } from "flowbite-react";
function RegisterCourse() {
    const [selectedCourse, setSelectedCourse] = useState("Choose a Course");
    const [formData, setFormData] = useState({
        name: "",
        emailId: "",
        courseName: ""
    });


    const actionURL="http://localhost:8080/courses/register"; // Replace with your actual URL
    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100 dark:bg-gray-800">
            <div className="w-full max-w-md p-6 bg-white dark:bg-gray-900 
                  rounded-lg shadow-lg border border-gray-300 dark:border-gray-700">

                <h2 className="text-2xl font-semibold text-center mb-6 
                   text-black dark:text-white">
                    Register Course
                </h2>
<form
  className="flex flex-col gap-4"
  action="http://localhost:8080/courses/register"
  method="post"
>
  {/* Name */}
  <div>
    <Label className="mb-2 block">Enter Your Name</Label>
    <TextInput
      type="text"
      required
      name="name"
    />
  </div>

  {/* Email */}
  <div>
    <Label className="mb-2 block">Enter Your Email ID</Label>
    <TextInput
      type="email"
      required
      name="emailId"
    />
  </div>

  {/* Dropdown */}
  <div>
    <Dropdown label={selectedCourse} dismissOnClick={true}>
      <DropdownItem onClick={() => setSelectedCourse("Java Essentials")}>
        Java Essentials
      </DropdownItem>

      <DropdownItem onClick={() => setSelectedCourse("Python for ML")}>
        Python for ML
      </DropdownItem>

      <DropdownItem onClick={() => setSelectedCourse("Spring boot")}>
        Spring boot
      </DropdownItem>

      <DropdownItem onClick={() => setSelectedCourse("MYSQL")}>
        MYSQL
      </DropdownItem>
    </Dropdown>
  </div>

  {/* 🔥 Hidden Input – MOST IMPORTANT */}
  <input
    type="hidden"
    name="courseName"
    value={selectedCourse}
  />

  <Button type="submit">Submit</Button>
</form>

            </div>
        </div>


    );
}

export default RegisterCourse;