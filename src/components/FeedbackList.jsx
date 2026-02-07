import { useEffect, useState } from "react";

function FeedbackList(){

  const [list, setList] = useState([]);

  useEffect(()=>{
    fetchData();
  },[]);

  const fetchData = async()=>{
    const res = await fetch("http://localhost:5000/feedback");
    const data = await res.json();
    setList(data);
  };

  return(
    <div>
      <h2>All Feedback</h2>

      {list.map((f,i)=>(
        <div key={i}>
          <b>{f.name}</b> ⭐ {f.rating}
          <p>{f.comment}</p>
        </div>
      ))}

    </div>
  )
}

export default FeedbackList;
