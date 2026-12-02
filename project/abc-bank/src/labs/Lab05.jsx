import { useState } from 'react';

const faqs = [
    {
        id: 1, question: 'How do I reset my password?', answer: 'Use the Forgot password link on the login page.'
    },
    {
        id: 2, question: 'How do I contact support?', answer: 'Email support@example.com or raise a ticket.'
    },
    {
        id: 3, question: 'Can I change my plan?', answer: 'Yes, from Settings and then Billing.'
    },
];

// child component
const FaqItem = ({question, answer, isOpen, onToggle })=>{
    
       return(
           <div style={{borderBottom:'1px solid #ddd', padding:8}}>
                <button onClick={onToggle} >{open? '-' :'+'} {question}</button>
                <br /><br />
                {isOpen &&  <span>{answer}</span> }
           </div>
       )
}


export default function Lab05() {
  
  const [openId , setOpenId] = useState(null)



  return (
    <div>
          <h2>FAQ</h2>
          {
            //  faqs.map((f)=> <FaqItem  id={f.id} question={f.question} answer={f.answer} />) 

               faqs.map((f)=> <FaqItem  
                                 key={f.id} 
                                 question={f.question}
                                 answer={f.answer}
                                 isOpen={openId === f.id}
                                 onToggle={()=>setOpenId(openId=== f.id ?null: f.id)}
                                 />
                                
                                
                                
                                
                                
                                )  //{...f} = {id: 1, question: 'How do I reset my password?', answer: 'Use the Forgot password link on the login page.'},
          }
          <button onClick={()=>setOpenId(null)}>Close all</button>
    </div>
  )
}
