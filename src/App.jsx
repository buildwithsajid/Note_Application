import React from 'react'

const App = () => {

  const formhandeling = (e) => {
    console.log("Form Submitted")
    e.preventDefault();
  }

  return (
    <div className='h-screen bg-black text-white '>
      <form className='flex flex-col gap-10 justify-between p-10 font-medium' onSubmit={(e) => {
        formhandeling(e)
        let tt = document.querySelector("h1");
        let tk = document.getElementById("TaskDetail")
        let input = document.querySelector("input")
        let note = document.querySelector("textarea")
        tt.textContent = input.value
        tk.textContent = note.value
      }} >
        <input type="text" placeholder='Enter the Task Title' className='p-5 border-2 rounded-2xl outline-none ' />
        <textarea placeholder='Enter the task in Detail' name="" id="" className=' h-30 px-2 py-2 border-2 rounded-2xl outline-none '></textarea>
        <button className='bg-white text-black px-5 py-2 rounded-2xl w-1/2 '>Add Notes</button>
      </form>
      <div className='text-black bg-amber-50 h-45 ml-10 mr-10 rounded-2xl p-5'>
        <h1 id="TaskTile" className='text-2xl font-extrabold mb-3'></h1>
        <h3 id="TaskDetail" className='text-xl font-sans'></h3>
      </div>
    </div>
  )
}

export default App