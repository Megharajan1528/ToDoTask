import { useState } from "react"

export default function Taskform({addTask}) {
    const [task,setTask] = useState('');
    const [priority,setPriority] = useState('Medium');
    const [category,setCategory] = useState('General');

    const handlesubmit = (e) => {
        e.preventDefault();
        addTask({text: task, priority, category, completed: false});

        setTask('');
        setPriority("medium");
        setCategory("General");
    }
    return (
        <form onSubmit={handlesubmit} className="task-form">
            <div id="inp">
                <input type="text" placeholder="Enter your task" onChange={(e)=> setTask(e.target.value)}/>
                <button type="submit">Add task</button>
            </div>
            <div id="btns">
                <select onChange={(e)=> setPriority(e.target.value)}>
                    <option value = "Medium">Medium</option>
                    <option value = "High">High</option>
                    <option value = "Low">Low</option>
                </select>
                <select onChange={(e)=> setCategory(e.target.value)}>
                    <option value = "General">General</option>
                    <option value = "Personal">Pesonal</option>
                    <option value = "Work">Work</option>
                </select>
            </div>
             {/* <h1>{task} {priority} {category}</h1> */}
        </form>
    )
}