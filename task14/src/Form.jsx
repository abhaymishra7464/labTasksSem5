import React from 'react'
import { useState } from 'react'
import Data from './Data.jsx';
const Form = () => {

    let [name , setName] = useState("");
    let [email , setEmail] = useState("");
    let [senddata , setsendData] = useState([]);
    let handleSubmit = (e) => {
        e.preventDefault();

        let data = {
            name, email
        };

        setsendData([...senddata , data]);

        setName("");
        setEmail("");
    }
            

    
  return (
    <div>

        <form onSubmit={handleSubmit}>

            <label >Name </label>
            <input 
                type="text" 
                value={name}
                onChange={(e)=>{setName(e.target.value)}}

            />

            <label>Email</label>
            <input 
                type="email" 
                value={email}
                onChange={(e)=>{setEmail(e.target.value)}}
            />

            <button type='submit'>Submit</button>

        </form>

        <Data  data = {senddata}/>
        
    </div>
  )
}

export default Form