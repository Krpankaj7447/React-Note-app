import React, { useState } from 'react'

const App = () => {

  const [title, setTitle] = useState('')
  const [detail, setDetail] = useState('')

  const [task, setTask] = useState([])

const submitHandler = (e) =>{
  e.preventDefault()
 
  const copyTask = [...task];

  copyTask.push({title,detail})

  setTask(copyTask)

  setTitle('')
  setDetail('')
}



  return (
    <div className='h-screen lg:flex bg-black text-white  '>
      

      <form onSubmit={(e)=>{
        submitHandler(e)
      }} className='flex gap-4 lg:w-1/2 p-10  flex-col items-start '>

        <h1 className='text-4xl font-bold'>Add Notes</h1>
        
        {/*pahla input for heading*/}
        <input 
        type="text" 
        placeholder='Enter Your Notes Headings'
        className='px-5 w-full font-medium py-2 border-2 outline-none rounded'
        value={title}
        onChange={(e)=>{
          setTitle(e.target.value)
        }}
        />
{/*detailed wala input*/}
        <textarea 
        placeholder='Write Details' 
        name="" id="" className='px-5 w-full font-medium h-32 py-2 flex items-start flex-row border-2 outline-none rounded'
        value={detail}
        onChange={(e)=>{
        setDetail(e.target.value)
        }}
        ></textarea>

        <button className='bg-white active:scale-95 w-full font-medium text-black px-5 py-2 rounded'>Add Notes</button>
        
      </form>
      <div className=' lg:w-1/2 lg:border-l-2 p-10'>
      <h1 className='text-4xl font-bold'>Recent Notes</h1>
      <div className='flex flex-wrap items-start justify-start gap-5 h-full mt-2 overflow-auto'>
        
       {task.map(function(elem,idx){

        return  <div key={idx} className=" relative h-52 w-40 bg-cover rounded-xl text-black py-8 px-6 bg-[url('https://static.vecteezy.com/system/resources/thumbnails/010/793/873/small/a-lined-note-paper-covered-with-transparent-tape-on-a-yellow-background-with-a-white-checkered-pattern-free-png.png')]  ">
        
          <h3 className='leading-tight text-xl font-bold'>{elem.title}</h3>
          <p className='mt-2 leading-tight font-medium text-gray'>{elem.detail}</p>
          </div>
       })}

      </div>
      </div>
    </div>
  )
}

export default App
