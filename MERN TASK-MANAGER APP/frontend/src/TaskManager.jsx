import React from 'react';
import { useState, useEffect } from 'react';
import { FaCheck, FaPencilAlt, FaPlus, FaSearch, FaTrash } from "react-icons/fa";
import { ToastContainer } from "react-toastify";
import { CreateTask, DeleteTaskById, GetAllTasks, UpdateTaskById } from './api';
import { notify } from './utils';


const TaskManager = () => {

  const [input, setinput] = useState("");
  const [tasks, settasks] = useState([]);
  const [copyTasks, setcopyTasks] = useState([]);
  const [updateTask, setUpdateTask] = useState(null)

  const handleTask = () => {
    if (updateTask && input) {
      // update(put) api call
      console.log("update api call.....")
      const obj = {
        taskName: input,
        isDone: updateTask.isDone,
        _id: updateTask._id
      }
      handleUpdateItem(obj);
    } else if (updateTask === null && input) {
      console.log("create api call.....")
      // create(post) api call
      handleAddTask();
    }
  }

  useEffect(() => {
    if (updateTask) {
      setinput(updateTask.taskName)
    }
  }, [updateTask])



  const handleAddTask = async () => {
    const obj = {
      taskName: input,
      isDone: false
    }
    try {
      const { success, message } = await CreateTask(obj);
      if (success) {
        // show success toast
        notify(message, "success")
      } else {
        // show error toast
        notify(message, "error")
      }
      setinput("");
      fetchAllTasks();
    } catch (err) {
      console.error(err)
      notify("failed to create task", "error")
    }
  }

  const fetchAllTasks = async () => {
    try {
      const { data } = await GetAllTasks();
      settasks(data)
      setcopyTasks(data)
      // console.log(data);
    } catch (err) {
      console.error(err)
      notify("failed to fetch the task", "error");
    }
  }

  useEffect(() => {
    fetchAllTasks();
  }, [])

  const handleDeleteTask = async (id) => {
    try {
      const { success, message } = await DeleteTaskById(id);
      if (success) {
        // show success toast
        notify(message, "success")
      } else {
        // show error toast
        notify(message, "error")
      }
      fetchAllTasks();
    } catch (err) {
      console.error(err)
      notify("failed to delete the task", "error");
    }
  }

  const handleCheckAndUncheck = async (item) => {
    const { _id, isDone, taskName } = item;
    const obj = {
      taskName,
      isDone: !isDone
    }
    try {
      const { success, message } = await UpdateTaskById(_id, obj);
      if (success) {
        // show success toast
        notify(message, "success")
      } else {
        // show error toast
        notify(message, "error")
      }
      fetchAllTasks();
    } catch (err) {
      console.error(err)
      notify("failed to update the task", "error");
    }
  }

  const handleUpdateItem = async (item) => {
    const { _id, isDone, taskName } = item;
    const obj = {
      taskName,
      isDone: isDone
    }
    try {
      const { success, message } = await UpdateTaskById(_id, obj);
      if (success) {
        // show success toast
        notify(message, "success")
      } else {
        // show error toast
        notify(message, "error")
      }
      fetchAllTasks();
    } catch (err) {
      console.error(err)
      notify("failed to update the task", "error");
    }
    setinput("");
    setUpdateTask(null);
  }

  const handleSearch = (e) => {
    const term = e.target.value.toLowerCase();
    const oldTasks = [...copyTasks];
    const results = oldTasks.filter((item) => item.TaskName.toLowerCase().includes(term));
    settasks(results);
  }


  return (
    <div className='d-flex flex-column align-items-center w-50 m-auto mt-5'>
      <h1 className='mb-4 '>Task Manager App</h1>

      {/* input and search box  */}
      <div className='d-flex justify-content-between align-items-center mb-4 w-100'>
        <div className='input-group flex-grow-1 me-1'>
          <input type="text"
            value={input}
            onChange={(e) => setinput(e.target.value)}
            className='form-control me-1'
            placeholder='add a new task'
          />
          <button onClick={handleTask} className='btn btn-success btn-sm me-2'><FaPlus className='m-2' /></button>
        </div>

        <div className='input-group flex-grow-1'>
          <span className='input-group-text'><FaSearch /></span>
          <input
            onChange={handleSearch}
            className='form-control'
            type="text"
            placeholder='search tasks'
          />
        </div>
      </div>

      {/* list of items */}
      <div className='d-flex flex-column w-100'>
        {
          tasks.map((item) => (
            <div key={item._id} className="m-2 p-2 border bg-light w-100 rounded-3 d-flex justify-content-between align-items-center">
              <span className={item.isDone ? 'text-decoration-line-through' : ''}>{item.taskName}</span>
              <div>
                <button onClick={() => handleCheckAndUncheck(item)} className='btn btn-success btn-sm me-2'><FaCheck /></button>
                <button onClick={() => setUpdateTask(item)} className='btn btn-primary btn-sm me-2'><FaPencilAlt /></button>
                <button onClick={() => handleDeleteTask(item._id)} className='btn btn-danger btn-sm me-2'><FaTrash /></button>
              </div>
            </div>
          ))
        }
      </div>

      {/* Toastify */}
      <ToastContainer
        position='top-right'
        autoClose={3000}
        hideProgressBar={false}
      />

    </div>
  )
}

export default TaskManager

