import { useEffect, useState } from 'react'
import axios from 'axios'


function App() {

const [notes, setnotes] = useState([]);

const [showUpdate, setshowUpdate] = useState(false);
const [selectedId, setselectedId] = useState();

function fetchnotes(){
  axios.get('http://localhost:3000/api/notes')
    .then((res)=>{
    setnotes(res.data.notes)
})}


useEffect(()=>{
fetchnotes()
},[])


const handleSubmit=async(e)=>{
  e.preventDefault()
  const title=e.target.title.value
  const description=e.target.description.value
  await axios.post('http://localhost:3000/api/notes',{
     title:title,
    description:description
  })
  fetchnotes()
  console.log(title,description)
}

const handleDelete=async(id)=>{
  console.log(id)
  await axios.delete(`http://localhost:3000/api/notes/${id}`)
  fetchnotes()
}

const handleUpdate=async(e,id)=>{
 e.preventDefault();
 const description=e.target.description.value;
 await axios.patch(`http://localhost:3000/api/notes/${id}`,{
   description:description,
 })
 console.log(description)
 setshowUpdate(false)
 fetchnotes()
 
}



  return (
    <>
    <form className='form'  onSubmit={handleSubmit} action="">
      <input type="text"  name="title" placeholder='enter title here' />
      <input type="text" name='description' placeholder='enter description here' />
      <button >Create Note</button>
    </form>
      <div className="notes" >
        {
          notes.map(note=>{

           return <div className="note">
               <h1>{note.title}</h1>
               <p>{note.description}</p>
               <button onClick={()=>handleDelete(note._id)}>Delete NOTE</button>
               <button onClick={()=>{
                setshowUpdate(true);setselectedId(note._id)}}>update</button>
           </div>
          }) 
        }
      </div>



      {showUpdate && (
         <form action="" onSubmit={(e)=>handleUpdate(e,selectedId)}>
    <input type="text" name='description' placeholder='enter new discription here' />
       <button>update</button>
   </form>

      )}
    </>
  )
}

export default App