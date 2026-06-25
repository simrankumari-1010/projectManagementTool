import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem("projectTasks");
    return saved ? JSON.parse(saved) : [];
  });
  const [input, setInput] = useState("");

  useEffect(() => {
    localStorage.setItem("projectTasks", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = () => {
    if (!input) return;
    setTasks([...tasks, { id: Date.now(), text: input, status: "todo" }]);
    setInput("");
  };

  return (
    <div className="App">
      <h1>Project Management Tool</h1>
      <div className="input-box">
        <input value={input} onChange={(e) => setInput(e.target.value)} placeholder="नया टास्क लिखें..." />
        <button onClick={addTask}>Add Task</button>
      </div>

      <div className="board">
        {['todo', 'inprogress', 'done'].map(status => (
          <div className="column" key={status}>
            <h2>{status.toUpperCase()}</h2>
            {tasks.filter(t => t.status === status).map(t => (
              <div className="task-card" key={t.id}>
                {t.text}
                <div className="actions">
                  {status !== 'todo' && <button onClick={() => setTasks(tasks.map(x => x.id === t.id ? {...x, status: 'todo'} : x))}>To-Do</button>}
                  {status !== 'inprogress' && <button onClick={() => setTasks(tasks.map(x => x.id === t.id ? {...x, status: 'inprogress'} : x))}>In-Progress</button>}
                  {status !== 'done' && <button onClick={() => setTasks(tasks.map(x => x.id === t.id ? {...x, status: 'done'} : x))}>Done</button>}
                  <button onClick={() => setTasks(tasks.filter(x => x.id !== t.id))}>Delete</button>
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
export default App;