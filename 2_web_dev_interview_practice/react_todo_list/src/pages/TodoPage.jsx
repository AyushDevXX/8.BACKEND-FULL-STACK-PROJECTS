import React, { useState } from 'react';

const TodoPage = () => {
  const [task, setTask] = useState("");

  const [taskList, setTaskList] = useState([])



  const handleAddTask = () => {
    let validTask = task.trim()
    if (validTask) {
      setTaskList([...taskList, validTask])
      setTask("")
    }
    else {
      return;
    }
  }

  const handleDeleteTask = (idx) => {
    // index ke basis pe delete krte hai, jis se duplicate tasks safe rahein.
    let filtered = taskList.filter((value, index) => index !== idx);
    setTaskList(filtered);
  }



  return (
    <div className="min-h-screen bg-green-600 flex flex-col items-center py-10 px-4">
      <h1 className="text-4xl md:text-5xl font-extrabold text-center text-white dark:text-white mb-10 tracking-wide">
        React Todo List
      </h1>

      <div className="w-full max-w-3xl h-[70vh] bg-yellow-100 dark:bg-gray-800 border-4 border-white dark:border-gray-700 rounded-2xl shadow-lg p-6 overflow-y-auto">
        <div className='flex justify-around'>
          <input
            type="text"
            value={task}
            placeholder='Enter the task..'
            className='border-3 w-[20rem] border-black rounded-sm'
            onChange={(e) => { setTask(e.target.value) }}
          />
          <button className='p-2 bg-blue-400 border rounded-xl w-[4rem]' onClick={handleAddTask}>Add</button>
        </div>

        {/* displaying the tasks */}
        <div className='flex justify-center items-center mt-5 flex-col gap-2'>
          {
            taskList.map((value, idx) => (
              <div key={idx} className='flex justify-between w-[75%]'>
                <div className='bg-red-300 w-[18rem] border rounded-xl py-1 pl-3.5'>{`${idx+1}. ${value}`}</div>
                <button className='p-2 w-[4rem] bg-orange-400 border rounded-xl' onClick={() => { handleDeleteTask(idx) }}>Delete</button>
              </div>
            ))
          }
        </div>
      </div>
    </div>
  );
};

export default TodoPage;

