import { useState } from "react";
import "./App.css";

function App() {
  // State
  const [count, setCount] = useState(0);
  const [name, setName] = useState("");
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);

  // Counter Events
  const increaseCount = () => {
    setCount(count + 1);
  };

  const decreaseCount = () => {
    if (count > 0) {
      setCount(count - 1);
    }
  };

  const resetCount = () => {
    setCount(0);
  };

  // Add Task Event
  const addTask = (e) => {
    e.preventDefault();

    if (task.trim() === "") {
      return;
    }

    setTasks([...tasks, task]);
    setTask("");
  };

  // Delete Task Event
  const deleteTask = (index) => {
    const updatedTasks = tasks.filter((item, i) => i !== index);
    setTasks(updatedTasks);
  };

  return (
    <div className="app">

      {/* Navbar */}
      <nav className="navbar">
        <div className="logo">ReactAssignment</div>

        <div className="nav-links">
          <a href="#state">State</a>
          <a href="#events">Events</a>
          <a href="#tasks">Tasks</a>
        </div>
      </nav>

      {/* Hero */}
      <section className="hero">

        <h1>
          REACT ASSIGNMENT 03
        </h1>

      </section>

      {/* State Section */}
      <section className="section" id="state">

        <div className="section-heading">
          <span>01</span>
          <div>
            <h2>What is State?</h2>
            <p>
              State is an object which contain internal memory of components.
            </p>
          </div>
        </div>

        <div className="counter-card">

          <div className="counter-info">
            <h3>Counter State</h3>
            
          </div>

          <div className="counter-number">
            {count}
          </div>

          <div className="counter-buttons">
            <button onClick={decreaseCount}>−</button>

            <button onClick={resetCount} className="reset-btn">
              Reset
            </button>

            <button onClick={increaseCount}>+</button>
          </div>

        </div>
      </section>

      {/* Event Handling */}
      <section className="section" id="events">

        <div className="section-heading">
          <span>02</span>
          <div>
            <h2>Handling Events</h2>
            <p>
              React uses event such as onClick, onChange
              and onSubmit to respond to user actions.
            </p>
          </div>
        </div>

        <div className="event-card">

          <label>Enter Your Name</label>

          <input
            type="text"
            placeholder="Write your name..."
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <div className="name-result">
            {name ? (
              <>
                Hello, <strong>{name}</strong>!
              </>
            ) : (
              "Your name will appear here."
            )}
          </div>

        </div>
      </section>

      {/* State Management */}
      <section className="section" id="tasks">

        <div className="section-heading">
          <span>03</span>
          <div>
            <h2>State Management</h2>
            <p>
              State management means storing and updating data so
              the UI always displays the latest information.
            </p>
          </div>
        </div>

        <div className="task-card">

          <form onSubmit={addTask} className="task-form">

            <input
              type="text"
              placeholder="Enter a task..."
              value={task}
              onChange={(e) => setTask(e.target.value)}
            />

            <button type="submit">
              Add Task
            </button>

          </form>

          <div className="task-header">
            <h3>My Tasks</h3>
            <span>{tasks.length} Tasks</span>
          </div>

          <div className="task-list">

            {tasks.length === 0 ? (
              <p className="empty">
                No tasks added yet.
              </p>
            ) : (
              tasks.map((item, index) => (
                <div className="task-item" key={index}>

                  <span>{item}</span>

                  <button onClick={() => deleteTask(index)}>
                    Delete
                  </button>

                </div>
              ))
            )}

          </div>

        </div>
      </section>

      {/* Re-render Section */}
      <section className="section">

        <div className="section-heading">
          <span>04</span>
          <div>
            <h2>When Does a Component Re-render?</h2>
            <p>
              A component normally re-renders when its state or props
              change.
            </p>
          </div>
        </div>

        <div className="render-grid">

          <div className="render-box">
            <div className="render-icon">01</div>
            <h3>State Changes</h3>
            <p>
              When setCount(), setName(), setTask() or setTasks()
              changes state, React renders the component again.
            </p>
          </div>

          <div className="render-box">
            <div className="render-icon">02</div>
            <h3>Props Change</h3>
            <p>
              When a parent component sends new props to a child
              component, the child can re-render.
            </p>
          </div>

          <div className="render-box">
            <div className="render-icon">03</div>
            <h3>Parent Re-renders</h3>
            <p>
              When a parent component re-renders, its child components
              may also re-render.
            </p>
          </div>

        </div>
      </section>

      {/* Footer */}
      <footer>
        <h3>React Assignment</h3>
        <p>made by Sufiyan Shahid Dev.</p>
      </footer>

    </div>
  );
}

export default App;