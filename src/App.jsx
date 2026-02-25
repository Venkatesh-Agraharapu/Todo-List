// import React, { useState } from 'react';
// import "./App.css";

// const TodosList = [
//   { name: 'Membuat Api', progress: false, id: 1 },
//   { name: 'Membuat tampilan Home page', progress: false, id: 2 },
//   { name: 'Dashboard Menu', progress: true, id: 3 },
//   { name: 'Usability testing bareng marketing', progress: true, id: 4 }
// ];

// export default function App() {
//   const [todos, setTodos] = useState(TodosList);
  
//   const todoDone = todos.filter(todo => todo.progress).length;
//   const todoProgress = todos.filter(todo => !todo.progress).length;

//   return (
//     <div className='container'>
//       <header>
//         <h1>MY TO DO LIST</h1>
//       </header>

//       <main>
//         <div className='input-group'>
//           <input type='text' placeholder='enter to do' />
//           <button id='save'>Save</button>
//         </div>

//         <div className="todo-progress">
//           <div className="progress-card">
//             <h3>Todo Done :</h3>
//             <p>{todoDone}</p>
//           </div>
//           <div className="progress-card">
//             <h3>Todo On Progress :</h3>
//             <p>{todoProgress}</p>
//           </div>
//         </div>

//         <ul className='display-todos'>
//           {todos.map((todo) => (
//             <li key={todo.id} className='todo-item'>
//               <span className='todo-text'>{todo.name}</span>
//               <div className='todo-actions'>
//                 <button className='edit-btn'>Edit</button>
//                 <button className='delete-btn'>Delete</button>
//               </div>
//             </li>
//           ))}
//         </ul>
//       </main>
//     </div>
//   );
// }




import React,{useEffect, useState} from 'react';
import "./App.css"
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faTrash,faPen,faCheck } from '@fortawesome/free-solid-svg-icons'


const TodosList = [
  { name: 'I am watching a movie tonight', progress:"pending", id: 1 },
  { name: ' we will be having dinner at 8pm', progress:"pending", id: 2 },
  { name: 'Look at the clouds it is going to rain', progress:"notstarted", id: 3 },
  { name: 'I love japan', progress:"completed", id: 4 }
];



// ()=>{
//     const saved=localStorage.getItem('my-item');
//     if(saved){
// return JSON.parse(saved)
//     }
//     else{
//       return TodosList
//     }

//   }
export default function App() {
  const[todos,setTodos]=useState(()=>{
    let saved=localStorage.getItem("my-item");
    if(saved){
      return JSON.parse(saved)
    }
    else{
      return TodosList
    }
  });
  const[name,setName]=useState('');
  const [editingId,setEditingId]=useState(null);
  const[prog,setProg]=useState("pending");
  const[modifiedName,setModifiedName]=useState('')

  const handleAddTodo=()=>{
    if(!name) return
    setTodos((prev)=>{
      return [...prev,{
        id:Date.now(),
        name:name,
        progress:prog

      }]
      
    })
      setName("")
      setProg("pending")
      setEditingId(null)
  }

  const handleDelete=(id)=>{
  const items=   todos.filter((item)=>item.id!==id);
   setTodos(items)
  }

  const handleUpdate=(id)=>{
    let todo=todos.map((item)=>{
      if(item.id===id){
      
        return {...item,name:modifiedName,progress:prog}

        
      }
      return item
    })
    setTodos(todo);
    setEditingId(null)
    setName("")
  }

 const handleEdit = (id, currentName,currProgress) => {
    setEditingId(id);
    setModifiedName(currentName);
    setProg(currProgress)
  };


  const completed=todos.filter((item)=>item.progress==="completed").length;
  const progress=todos.filter((item)=>item.progress==="pending").length;
    const notstarted=todos.filter((item)=>item.progress==="notstarted").length

  console.log(completed,progress)
  console.log(todos)
  
 

useEffect(()=>{
  localStorage.setItem('my-item',JSON.stringify(todos))
},[todos])
  return (
    <div className='container'>
      <header>
        <h1>MY TO DO LIST</h1>
      </header>
      <main>
        <div className="input-group">
          <input type='text' placeholder='Enter todo'  onChange={(e)=>setName(e.target.value)} value={name} />
          <button onClick={handleAddTodo}>Save</button>
          
        </div>
        <select className='select'value={prog} onChange={(e)=>setProg(e.target.value)} placeholder='Select Status'>
          <option id='opn1' value="completed">completed</option>
          <option id='opn2' value="pending">Pending</option>
          <option id='opn3' value="notstarted">Not Started</option>
        </select>
        <div className="todo-progress">
          <div className="progress1">
            <h2>Todo Done:<span id="completed">{completed}</span></h2>
          </div>
          <div className='progress1'>
             <h2>Todo Progress:<span id="progress">{progress}</span></h2>
          </div>
           <div className='progress1'>
             <h2>Not started:<span id="not-started">{notstarted}</span></h2>
          </div>
        </div>


       <div className="display-todos">
         {todos.map((val)=>(
          <div className="todo-item" key={val.id}>
            
             
             {editingId===val.id?(<input type="text" onChange={(e)=>setModifiedName(e.target.value)} value={modifiedName}></input>):<span className={`todo-text ${val.progress}`} value={val.progress} >{val.name}</span>}
             <div className="buttons">
                {editingId === val.id ? (
                  <button onClick={() => handleUpdate(val.id)} className='ok-btn'><p id="icon"><FontAwesomeIcon icon={faCheck} /></p></button>
                ) : (
                  <button onClick={() => handleEdit(val.id, val.name,val.progress)} className='edit-btn'><p id="icon"><FontAwesomeIcon icon={faPen} /></p></button>
                )}
              <button onClick={()=>handleDelete(val.id)}><p id='icon'><FontAwesomeIcon icon={faTrash} /></p></button>
             </div>
          </div>
        ))}
       </div>
      </main>

    </div>
  )
}
