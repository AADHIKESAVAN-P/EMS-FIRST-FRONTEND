import React,{useEffect, useState} from 'react'
import { delEmp, listOfEmp } from '../Service/EmpService'
import { useNavigate } from 'react-router-dom'

const ListEmpCom = () => {
   
  const  [employee,setEmployees ] = useState([]) 
  const navigator =useNavigate();
 
 
    useEffect (()=>
        {
           getAllEmp();

        },[])

        function getAllEmp()
        {
             listOfEmp()
            .then((respomse)=>{setEmployees(respomse.data);})
            .catch(error => {console.error(error);})
        }


        function addNewEmp()
        {
            navigator('/add-employee')
        }
        function updateEmp(id)
        {
            navigator(`/update-employee/${id}`)
        }

        function removeEmp(id)
        {
           console.log(id);

           delEmp(id).then((response)=>
            {
               getAllEmp();
                
            }).catch(error =>{console.error(error);})
        }

    return (
    <div className='container'>
        <h2>LIST OF EMPLOYEES</h2>
        <button className='btn btn-primary mb-2'onClick={addNewEmp}>ADD NEW EMPLOYEE</button>
        <table className='table table-striped table-bordered'>
            <thead>
                <tr>
                    <th>Employee ID</th>
                    <th>Employee First Name</th>
                    <th>Employee Last Name</th>
                    <th>Employee Email ID</th>
                    <th>Action</th>
                </tr>
            </thead>
            <tbody>
                {
                    employee.map(employee =>

                        <tr key={employee.id}>
                            <td>{employee.id}</td>
                            <td>{employee.firstName}</td>
                            <td>{employee.lastName}</td>
                            <td>{employee.emailId}</td>
                            <td>
                                <button className='btn btn-info' onClick={()=> updateEmp(employee.id)}>UPDATE</button>
                                <button className='btn btn-danger' onClick={()=> removeEmp(employee.id)}
                                    
                                    style={{marginLeft:'30px'}}
                                    >DELETE</button>
                            </td>
                        </tr>
                    )
                }
            </tbody>
        </table>
    </div>
  )
}


export default ListEmpCom