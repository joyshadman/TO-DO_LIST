import React, { useState, useEffect } from 'react'
import { ToastContainer, toast, Bounce } from 'react-toastify'
import { getDatabase, ref, set, push, onValue, remove } from "firebase/database"
import 'react-toastify/dist/ReactToastify.css'

const Btn = () => {
  const [toDo, setToDo] = useState("")
  const [todoList, setTodoList] = useState([])
  const [editId, setEditId] = useState(false)
  
  const notify = (type) => {
    if (type === 'error') {
      toast.error('Please, enter your task', {
        position: "top-right",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: false,
        pauseOnHover: true,
        draggable: true,
        progress: true,
        transition: Bounce,
        theme: "dark",
      })
    } else {
      toast.success('Your task has successfully submitted', {
        position: "top-right",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: false,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        transition: Bounce,
        theme: "colored",
      })
    }
  }

  
  const handleClick = (e) => {
    e.preventDefault();
    if (toDo === "") {
      notify('error');
    } else {
      const db = getDatabase();
      set(push(ref(db, "Todo/")), {
        TodoName: toDo,
      }).then(() => {
        notify('success');
        setToDo("");
      });
    }
  };


  useEffect(() => {
    const db = getDatabase();
    const todoRef = ref(db, "Todo/");
    onValue(todoRef, (snapshot) => {
      const arr = [];
      snapshot.forEach((item) => {
        arr.push({
          id: item.key,
          ...item.val()
        });
      });
      setTodoList(arr);
    });
  }, []);



  const handleDelete = (itemId) => {
    const db = getDatabase();
    const todoRef = ref(db, `Todo/${itemId}`);
    remove(todoRef);
  };


  const handleEdit = (itemId) => {
    setEditId(itemId);
    const todoToEdit = todoList.find(item => item.id === itemId);
    setToDo(todoToEdit.TodoName);
  };


  const handleUpdate = (e) => {
    e.preventDefault();
    if (toDo === "") {
      notify('error');
    } else {
      const db = getDatabase();
      set(ref(db, `Todo/${editId}`), {
        TodoName: toDo,
      }).then(() => {
        setEditId(false);
        setToDo("");
        notify('success');
      });
    }
  };

  return (
    <div>
      <div className="container mx-auto flex flex-col items-center justify-center mt-10">
        <input
          type="text"
          value={toDo}
          onChange={(e) => setToDo(e.target.value)}
          className="w-[700px] block mx-auto p-3 mt-30 text-gray-300 bg-gray-900 border border-amber-600 rounded-lg 
            hover:border-amber-400 hover:scale-[1.32] 
            focus:border-amber-300 focus:scale-[1.32] 
            focus:outline-none transition-all duration-700
            placeholder-gray-500"
          placeholder="Add a new task..."
        />
        <button 
          onClick={editId ? handleUpdate : handleClick} 
          className="cursor-pointer mt-20 transition-all duration-700 relative inline-flex items-center justify-center p-0.5 mb-2 me-2 overflow-hidden text-sm font-medium text-gray-900 rounded-lg group bg-gradient-to-br from-red-200 via-red-300 to-yellow-200 group-hover:from-red-200 group-hover:via-red-300 group-hover:to-yellow-200 dark:text-white dark:hover:text-gray-900 focus:ring-4 focus:outline-none focus:ring-red-100 dark:focus:ring-red-400 hover:scale-[1.32]"
        >
          <span className="relative px-5 py-2.5 transition-all ease-in duration-75 bg-white dark:bg-gray-900 rounded-md group-hover:bg-transparent group-hover:dark:bg-transparent">
            {editId ? 'Update Task' : 'Add Task'}
          </span>
        </button>
        <ToastContainer />
      </div>
      <div className="flex flex-col items-center justify-center mt-40">
        <h1 className="text-white text-4xl font-extrabold mb-6">Your Tasks</h1>
        <div className="w-[700px] rounded-lg p-4">
          <ul>
            {todoList.map((item) => (
              <li
                key={item.id}
                className="w-full border-gray-600 border-b-2 p-5 flex justify-between items-center hover:bg-gray-600 transition duration-200 ease-in-out text-white"
              >
                <span>{item.TodoName}</span>
                <div className="flex gap-2">
                  <button
                    onClick={() => handleEdit(item.id)}
                    className="cursor-pointer px-3 py-1 text-sm bg-blue-500 hover:bg-blue-600 rounded-lg text-white"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(item.id)}
                    className="cursor-pointer px-3 py-1 text-sm bg-red-500 hover:bg-red-600 rounded-lg text-white"
                  >
                    Delete
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}

export default Btn