import { useState } from 'react'

const App = () => {

  const [title, setTitle] = useState('')
  const [details, setDetails] = useState('')

  const [task, setTask] = useState([])

  const submitHandler = (e)=>{
    e.preventDefault();
   
    const copyTask = [...task];

    copyTask.push({title,details})
    setTask(copyTask);
   
   setTitle('');
   setDetails('')
  }

  const deleteNote = (idx)=>{
    const copyTask = [...task];
    
    copyTask.splice(idx,1);
    setTask(copyTask)
  }
  

  return (

    <div  className='min-h-screen lg:flex bg-black text-white'>  

      <form onSubmit={(e)=>{submitHandler(e)}} className='flex gap-4 p-10 lg:w-1/2 flex-col items-start '>

      <h1 className='text-3xl font-bold'>Add notes</h1>

      {/* pahla input for heading */}
   <input 
       type="text"
        placeholder='Enter Notes Heading'
        className='px-5 py-2 w-full outline-none font-medium border-2 rounded'
        value={title}
        onChange={(e)=>{
          setTitle(e.target.value)
        }}
        />
    
    {/* Detailed wala input */}
       <textarea
       type="text"
        className='px-5 py-2 h-32 w-full outline-none border-2 font-medium rounded' 
        placeholder='Write Details'
        value={details}
        onChange={(e)=>{
         setDetails(e.target.value)
        }}>
          
         </textarea>

         <button className='bg-white active:scale-95 text-black px-5 py-2 outline-none w-full font-medium rounded'>Add Notes         
         </button>
              
      </form>
      <div className='lg:border-l-2 lg:w-1/2 p-10 '>

      <h1 className='text-4xl font-bold'>Recent notes</h1>

      <div className='flex flex-wrap gap-5 mt-6 overflow-auto h-[90%] items-start justify-start '>
         {task.map(function(elem,idx){
          return <div key={idx} className="flex justify-between flex-col items-start relative h-52 w-40 rounded-xl bg-cover text-black p-4 bg-[url('https://static.vecteezy.com/system/resources/thumbnails/010/793/873/small/a-lined-note-paper-covered-with-transparent-tape-on-a-yellow-background-with-a-white-checkered-pattern-free-png.png')]">
           <div>
            <h3 className='leading-tight text-xs font-bold mt-3 ml-2'>{elem.title}</h3>
            <p className='ml-2 text-xs leading-tight font-semibold text-gray-600'>{elem.details}</p>
           </div> 
           <button onClick={() => {
            deleteNote(idx)}} className='w-full cursor-pointer active:scale-95 bg-red-500 text-white py-1 text-xs rounded font-bold ml-1.5'>Delete </button>
          </div> 
         })}
      </div>    
      </div>
    </div>
  )
}

export default App
