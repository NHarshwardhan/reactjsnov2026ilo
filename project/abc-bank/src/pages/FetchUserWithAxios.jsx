import axios from "axios";
import { useState, useEffect } from "react";
import useUsers from "./hooks/useUsers";

const AxiosUsers = () => {
  
    // callig the custom Hooks
    const {users, loading} =  useUsers()

    if(loading){
      return <p>Loading students...</p>
     }
    return (
     <div>
          <h2>Student List</h2>
          <ul>
          {
             users && users.map((u)=>(
                  <li key={u.id}>
                      {u.firstName} {u.lastName}
                  </li>
             ))
          }
          </ul>
    </div>
    );
};
export default AxiosUsers;



// import axios from "axios";
// import { useState, useEffect } from "react";

// const AxiosUsers = () => {

//     const [userInfo, setUserInfo] = useState({name:'', email:''})

//     const handleSubmit = (e)=>{
//          e.preventDefault();
       
//          axios.post("https://dummyjson.com/users/add",userInfo)
//              .then((response)=>{
//                   alert("Student added/updated successfully")
//                   console.log(response.data)

//              })
//              .catch((error)=>console.log(error.message))
           

//     }

//     return (
//       <div>
//             <h2>Add New Student</h2>
//             <form onSubmit={handleSubmit}>
//                 <input
//                     type="text"
//                     placeholder="Enter Name"
//                     value={userInfo.name}
//                     onChange={e => setUserInfo({ ...userInfo, name:e.target.value})}
//                 />
//                 <input
//                     type="email"
//                     placeholder="Enter Email"
//                     value={userInfo.email}
//                     onChange={e => setUserInfo({ ...userInfo, email:e.target.value})}
//                 />
//                 <button type="submit">Add Student</button>
//             </form>
//         </div>
//     );
// };
// export default AxiosUsers;