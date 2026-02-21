
import React,{useEffect, useState} from 'react'
import { createEmp, getEmp, updateEmp } from '../Service/EmpService'
import { useNavigate,useParams } from 'react-router-dom'

const EmpCom = () => {


  const[firstName, setFirstName] = useState('')
  const[lastName, setLastName] = useState('')
  const[emailId, setEmail] = useState('')

  const {id} = useParams();

  const [errors, setErrors] = useState({
    firstName: '',
    lastName: '', 
    emailId: ''
  })

  const navigator = useNavigate();

   useEffect(()=>{

    if(id)
      {
        getEmp(id).then((response)=>{
          setFirstName(response.data.firstName);
          setLastName(response.data.lastName);
          setEmail(response.data.emailId)
                                    
      }).catch(error =>{
        console.error(error);
      })
      }
   },[id])

  function saveOrUpdateEmp(e)
  {
    e.preventDefault();

     if(validateform())
    {     const employee = {firstName,lastName,emailId}
          console.log(employee);
           
          if(id)
            {
              updateEmp(id,employee).then((response)=>
                {
                  console.log(response.data);
                  navigator('/employee');
                }).catch(error =>{
                    console.error(error);
                  })
            }else
              {
          createEmp(employee).then((response)=>{console.log(response.data);
            navigator('/employee')
          }).catch(error =>{
                    console.error(error);
                  })
                
              }

          
    }

  }

  function validateform()
  {
    let valid = true;
    const errorsCopy={...errors}

    if(firstName.trim()) 
        {errorsCopy.firstName ='';}
    else {
         errorsCopy.firstName ='First Name is Required';
         valid = false;
            }

            
    if(lastName.trim()) 
        {errorsCopy.lastName ='';}
    else {
         errorsCopy.lastName ='Last Name is Required';
         valid = false;
            }
            
    if(emailId.trim()) 
        {errorsCopy.emailId ='';}
    else {
         errorsCopy.emailId ='Email Id Required';
         valid = false;
            }

            setErrors(errorsCopy);
            return valid;
  }

   function pageTitle()
   {
        if(id)
          {
            return <h2 className='text-center'>UPDATE EMPLOYEE</h2>
          }else
            {
              return <h2 className='text-center'>ADD NEW  EMPLOYEE</h2>
            }
   }

  return (
    <div>
       <div className='container'>
        <br /><br />
        <div className='row'>
        <div className='card col-md-6 offset-md-3 offset-md-3'>
            { pageTitle()}
            <div className='card-body'>
                <form>
                    <div className='form-group mb-2'>
                        <label className='form-label'>First Name:</label>
                     <input type="text"
                          placeholder='Enter Emplayee First Name'
                          name='First Name'
                          value={firstName}
                          className={`form-control ${errors.firstName ? 'is-invalid':''}` }
                          onChange={(e)=> setFirstName(e.target.value)}  
                      >
                      </input> 
                      {errors.firstName && <div className='invalid-feedback'> {errors.firstName}</div>}
                    </div>

                       <div className='form-group mb-2'>
                        <label className='form-label'>Last Name:</label>
                     <input type="text"
                          placeholder='Enter Emplayee Last Name'
                          name='Last Name'
                          value={lastName}
                          className={`form-control ${errors.lastName ? 'is-invalid':''}` }
                           onChange={(e)=> setLastName(e.target.value)}  
                      >
                      </input> 
                      {errors.lastName &&<div className='invalid-feedback'>{errors.lastName}</div>}
                    </div>

                       <div className='form-group mb-2'>
                        <label className='form-label'>EmailID:</label>
                     <input type="text"
                          placeholder='Enter Emplayee Email'
                          name='Email'
                          value={emailId}
                          className={`form-control ${errors.emailId ?'is-invalid':''}` }
                          onChange={(e)=> setEmail(e.target.value)}  
                      >
                      </input> 
                      {errors.emailId &&<div className='invalid-feedback'>{errors.emailId}</div>}
                    </div>
                   <button className='btn btn-success' onClick={saveOrUpdateEmp}>Submit</button>

                </form>
            </div>
        </div>
        </div>
       </div>
        
            
    
         
        </div>
  )
}

export default EmpCom