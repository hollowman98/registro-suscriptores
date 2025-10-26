import { useEffect, useState } from 'react'
import './App.css'
import axios from 'axios';

function App() {
  const [subscribers, setSubscribers] = useState([]);
  const [name, setName] = useState(['']);
  const [email, setEmail] = useState(['']);


  useEffect(()=>{
    fetchSubscribers()
  },[]);

  const fetchSubscribers = async()=>{
    const response = await axios.get("http://localhost:8000/api/suscribers");
    setSubscribers(response.data)
  }
  const handleSubmit = async (e) => {
    e.preventDefault();
    const response = await axios.post("http://localhost:8000/api/suscribers",{name,email});
    setSubscribers([...subscribers,response.data])
    setName('');
    setEmail('');

  }
  return(
    <div>
      <form onSubmit={handleSubmit}>
            <input type="text" 
                  value={name} 
                  onChange={(e) => setName(e.target.value)} 
                  placeholder='Nombre' 
                  />
            <input type="email"
                  value={email} 
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder='Correo'
                  />
            <button type='submit'>Suscribir</button>    
      </form>
      <ul>
        { subscribers.map((subscriber)=>(
           <li key={subscriber.id}>{subscriber.name} - {subscriber.email} ({subscriber.active?'Activo':'Inactivo'})</li>
        ))
        }
       
      </ul>
    </div>
  )

}

export default App
