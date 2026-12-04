import { useState } from "react";
const AddStudent = () => {

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    
    const handleSubmit = (e) => {
        e.preventDefault();

        // Save the data{name, email} to Database via api
        // POST + data {name, email}
        fetch("https://dummyjson.com/users/add" , 
                      {
                        method: "POST" , 
                        body: JSON.stringify({   // convert object into json string(used to transport data from client to server)
                              firstName: name,
                              email: email
                        })
                    
                    
        })  
         
        .then((response)=>response.json())
        .then(data => {
               alert("Student added/updated successfully")
               console.log(data)
        })
        .catch((error)=>console.log(error.message))
       
    };
    return (
        <div>
            <h2>Add New Student</h2>
            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    placeholder="Enter Name"
                    value={name}
                    onChange={e => setName(e.target.value)}
                />
                <input
                    type="email"
                    placeholder="Enter Email"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                />
                <button type="submit">Add Student</button>
            </form>
        </div>
    );
};
export default AddStudent;
