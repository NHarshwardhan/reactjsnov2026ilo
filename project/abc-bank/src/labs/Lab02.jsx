import { useState } from "react";

const initial = {name: '', email:'', priority: 'Low', message:''}

export default function Lab02() {
        
    const [form, setForm] = useState(initial);  //initial = {name: '', email:'', priority: 'Low', message:''}

    const [errors, setErrors] = useState({});
    const [status, setStatus] = useState('idle');  // idle | sending | sent

    const handleSubmit = (e)=>{
           e.preventDefault()
           const found = validate()
           setErrors(found)

           setStatus('sending')
          
            if(Object.keys(found).length > 0) return // there is some validation error msg
           

           setTimeout(()=>{
             console.log('Ticket Sent:', form)
             setStatus('sent')
             setForm(initial)
           },1000)
    }

    if( status === 'sent'){
          return (
               <div>
                   <p>Ticket submitted. We will email you shortly</p>
                   <button onClick={()=>setStatus('idle')}>Raise another ticket</button>
               </div>
          )
    }
    
    const validate = ()=>{
           const found = {}
           if(!form.name.trim()) found.name= "Name is required"
           if(!form.email.includes("@")) found.email="Enter a valid email"
           if(form.message.trim().length < 10) found.message = 'Describe the issue min 10 chracter'
           
           return found
    }

    const handleChange = (e)=>{
        
         // e.target.name ="name" , e.target.value="Peter"
         //...form means:- keep all previous/old data of form state and also append the new data
         setForm({...form, [e.target.name] : e.target.value})
         
          
    }

  return (
    <div>
       
            <form onSubmit={handleSubmit} >
                <h2>Raise a support ticket</h2>
                
                  <input onChange={handleChange} type="text" name="name" placeholder="Enter Name" value={form.name} /> <br /><br />
                  {errors.name &&   <span style={{color:'red'}}>{errors.name}</span> }<br />

                  <input onChange={handleChange} type="email" name="email" placeholder="Enter email" value={form.email} /> <br /><br />
                  {errors.email &&   <span style={{color:'red'}}>{errors.email}</span> }<br />

                  <select name="priority" value={form.priority} onChange={handleChange}>
                      <option>Low</option>
                      <option >Medium</option>
                      <option >High</option>
                  </select><br /><br />

                   <textarea onChange={handleChange} name="message" rows={4} placeholder="Describe the issue" value={form.message}><br /><br />
                   {errors.message &&   <span style={{color:'red'}}>{errors.message}</span> }<br />

                        
                   </textarea><br /><br />
                    <button type="submit" disabled={status==='sending'}>
                         {status === 'sending' ? "Sending...": 'Submit ticket'}
                    </button>
                   
            </form>
           
 
    </div>
  )
}
