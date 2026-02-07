import { useState } from "react";

function FeedbackForm() {

  const [form, setForm] = useState({
    name:"",
    rating:"",
    comment:""
  });

  const handleChange = (e)=>{
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async(e)=>{
    e.preventDefault();

    await fetch("http://localhost:5000/feedback",{
      method:"POST",
      headers:{
        "Content-Type":"application/json"
      },
      body: JSON.stringify(form)
    });

    alert("Feedback Submitted!");
    window.location.reload();

    setForm({name:"",rating:"",comment:""});
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        name="name"
        placeholder="Name"
        value={form.name}
        onChange={handleChange}
      />

      <input
        name="rating"
        type="number"
        placeholder="Rating"
        value={form.rating}
        onChange={handleChange}
      />

      <textarea
        name="comment"
        placeholder="Comment"
        value={form.comment}
        onChange={handleChange}
      />

      <button type="submit" >Submit</button>
    </form>
  );
}

export default FeedbackForm;
