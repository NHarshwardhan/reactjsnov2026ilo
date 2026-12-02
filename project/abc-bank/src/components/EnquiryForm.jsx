import { useState } from 'react';
function EnquiryForm() {
    const [form, setForm] = useState({ name: '', email: '' });
    const [submitted, setSubmitted] = useState(false);
    
    function handleChange(e) {
        const { name, value } = e.target;
        setForm({ ...form, [name]: value });
    }
    function handleSubmit(e) {
        e.preventDefault()
        console.log('Form data:', form);
        setSubmitted(true);
    }
    return (
       <>
                   <h3>Course enquiry</h3>

        <form className="enquiry" onSubmit={handleSubmit}>
            <input type="text" name="name" placeholder="Your name" value= {form.name} onChange={handleChange} />
            <input type="email" name="email" placeholder="Your email" value= {form.email} onChange={handleChange} />
            <button type="submit">Send enquiry</button>
        </form>
         {submitted ? `Thanks ${form.name} we will contact you at ${form.email}`:""}

       </>
    );
}

export default EnquiryForm;
