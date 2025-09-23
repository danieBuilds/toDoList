import { useState } from "react";
import "./HomePage.css"; // Importing the CSS file for styling
export default function HomePage(props) {
  const [content, setContent] = useState(0);
  const [taskNames, setTaskName] = useState([]); // State for task name
  const [addTask, setAddTask] = useState(false); // State to control the visibility of the form
  function handleFormSubmit(formData) {
    const receivedTaskName = formData.get("taskName");
    setTaskName(prevTaskName => [...prevTaskName, receivedTaskName]); // Add new task to the list
    setAddTask(false); // Hide the form after submission
  };
  function add() {
    setAddTask(prevAddTask => !prevAddTask);
  }
  function deleteToDo(taskToDelete) {
    setTaskName(prevTaskName=> prevTaskName.filter(task => task!==taskToDelete))
  
  }
  return (
    <>
      
      <div className="header">
        <span>life Ordered</span>
        {/* {taskNames.length === 0 && <button onClick={props.goToSignUpPage}>signUp</button>} */}
        <button onClick={add}>+</button>
      </div>
      {taskNames.length > 0 && <div className="navigation">
        {taskNames.map(
          taskName=> <div className="todo-items">
            <input type="checkbox" name="" id="" />
            <div className="content">{taskName}</div>
            <button onClick={()=> deleteToDo(taskName)} type="button">delete</button>
          </div>)}
      </div>}
      {addTask === false && taskNames.length === 0 &&
        <div className="home">
          <h1>Welcome{props.text} to the To-Do List App</h1>
          <p>Your personal task manager</p>
          <p>Keep track of your tasks and stay organized!</p>
          <p>tap the "+" button to start</p>
        </div>
      }
      
      {addTask === true && 
      <div className="addToList">
        <h2>Add a New Task</h2>
        <form action={handleFormSubmit}>
          <input
            type="text"
            placeholder="work"
            name="taskName"
          />
          <textarea name="taskName" id="textArea"></textarea>
          <button type="submit">Add Task</button>
        </form>
      </div>}
     
      <div className="footer">
        <footer></footer>
      </div>
    </>
  );
}