import axios from 'axios';
import React, { useEffect, useState } from 'react';

const Footer = () => {
  const [taskoria , setTaskoria] = useState([])

  const fetchTaskoria = async () => {
    try {
      const response = await axios.get(`${import.meta.env.VITE_SERVER_URL}/taskoria`);
      setTaskoria(response.data)
    } catch (err){
      console.log(err)
    }
  }

  useEffect(() => {
    fetchTaskoria()
  }, [])

  return (
    <div>
      <h1>footer</h1>
      {
        taskoria.map(task => (
          <li key={task._id}>{ task.name}</li>
        ))
      }
    </div>
  );
};

export default Footer;