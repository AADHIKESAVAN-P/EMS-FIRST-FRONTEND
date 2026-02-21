import axios from "axios";

const Rest_API_Base_Url ="http://localhost:8080/ems"

export const listOfEmp = () => axios.get(Rest_API_Base_Url);

export const createEmp = (employee) => axios.post(Rest_API_Base_Url,employee);

export const getEmp =(empId) => axios.get(Rest_API_Base_Url +'/'+ empId);

export const updateEmp = (empId,employee) => axios.put(Rest_API_Base_Url +'/'+ empId,employee);

export const delEmp = (employeeId) => axios.delete(Rest_API_Base_Url +'/'+ employeeId);