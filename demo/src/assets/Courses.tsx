import {
  Avatar,
  Dropdown,
  DropdownDivider,
  DropdownHeader,
  DropdownItem,
  Navbar,
  NavbarBrand,
  NavbarCollapse,
  NavbarLink,
  NavbarToggle,
} from "flowbite-react";
import { Link } from "react-router-dom";


function Courses() {

    return (
        <>
         <Navbar fluid rounded>
      <NavbarBrand >
        <span className="self-center whitespace-nowrap text-xl font-semibold dark:text-white">Course Register Course</span>
      </NavbarBrand>
      <div className="flex md:order-2">
        <Dropdown
          arrowIcon={false}
          inline
          label={
            <Avatar alt="User settings" img="" rounded />
          }
        >
        
          <DropdownItem>Dashboard</DropdownItem>
          <DropdownItem>Settings</DropdownItem>
          <DropdownItem>Earnings</DropdownItem>
          <DropdownDivider />
          <DropdownItem>Sign out</DropdownItem>
        </Dropdown>
        <NavbarToggle />
      </div>
      <NavbarCollapse>
       
       <Link to="registercourse"><NavbarLink>Register Course</NavbarLink></Link> 
        <Link to="availablecourse"><NavbarLink>Available Course</NavbarLink></Link> 
         <Link to="enrolledstudents"><NavbarLink>Entolled Student</NavbarLink></Link> 
        
      </NavbarCollapse>
    </Navbar>
        

        </>
    )



}
export default Courses; 