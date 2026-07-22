import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

function App() {

  const [tasks, setTasks] = useState([]);
  const [text, setText] = useState("");
  const [editId, setEditId] = useState(null);
  const [editText, setEditText] = useState("");

  const API = "http://localhost:5000";

  const fetchTasks = async () => {
    const res = await axios.get(`${API}/tasks`);
    setTasks(res.data);
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const addTask = async () => {
    if (text.trim() === "") return;

    await axios.post(`${API}/add`, { text });

    setText("");
    fetchTasks();
  };

  const deleteTask = async (id) => {
    await axios.delete(`${API}/delete/${id}`);
    fetchTasks();
  };

  const updateTask = async (id) => {
    if (editText.trim() === "") return;

    await axios.put(`${API}/update/${id}`, {
      text: editText,
    });

    setEditId(null);
    setEditText("");

    fetchTasks();
  };

  return (
    <div className="container">

      <h1>MERN ToDo App</h1>

      <div className="inputBox">

        <input
          type="text"
          placeholder="Enter Task"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />

        <button onClick={addTask}>
          Add Task
        </button>

      </div>

      <ul>

        {tasks.map((task) => (

          <li key={task._id}>

            {editId === task._id ? (
              <>
                <input
                  value={editText}
                  onChange={(e) => setEditText(e.target.value)}
                />

                <button onClick={() => updateTask(task._id)}>
                  Save
                </button>
              </>
            ) : (
              <>
                {task.text}

                <button
                  onClick={() => {
                    setEditId(task._id);
                    setEditText(task.text);
                  }}
                  style={{ marginLeft: "10px" }}
                >
                  Edit
                </button>

                <button
                  onClick={() => deleteTask(task._id)}
                  style={{
                    marginLeft: "10px",
                    backgroundColor: "red",
                    color: "white",
                    border: "none",
                    padding: "5px 10px",
                    cursor: "pointer",
                    borderRadius: "5px",
                  }}
                >
                  Delete
                </button>
              </>
            )}

          </li>

        ))}

      </ul>

    </div>
  );
}

export default App;