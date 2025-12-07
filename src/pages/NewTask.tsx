import { useState } from "react";
import { useNavigate } from "react-router-dom";
import styles from "./newtask.module.css"

const NewTask = () => {

    const navigate = useNavigate();

    const [task, setTask] = useState({
        title: "",
        description: "",
        status: "pending",
        due_date: "",
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement> | React.ChangeEvent<HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setTask((prevTask) => ({
            ...prevTask,
            [name]: value,
        }));
    };

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        
        const response = await fetch('http://localhost:4000/api/create_task', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(task),
            
        });

        const created = await response.json();

        navigate('/tasks', { state: { created } });
    };

    return (
        <section className={styles.container}>
            <div className={styles.card}>

                <div className={styles.header}>
                <button className={styles.backButton} onClick={() => navigate('/')}>Back</button>
                <h2 className={styles.title}>New Task Creation</h2>
            </div>
            
            <form className={styles.form} onSubmit={handleSubmit}>
                <div className={styles.formGroup}>
                    <label htmlFor="title" className={styles.label}>Title:</label>
                    <input 
                        type="text" 
                        id="title" 
                        name="title" 
                        value={task.title} 
                        onChange={handleChange} 
                        className={styles.input}
                        required
                    />
                </div>

                <div className={styles.formGroup}>
                    <label htmlFor="description" className={styles.label}>Description:</label>
                    <textarea 
                        id="description" 
                        name="description" 
                        placeholder="Task Description" 
                        value={task.description} 
                        onChange={handleChange}
                        className={styles.textarea}
                    ></textarea>
                </div>

                <div className={styles.formGroup}>
                    <label htmlFor="dueDate" className={styles.label}>Due Date:</label>
                    <input 
                        type="datetime-local" 
                        id="dueDate" 
                        name="due_date" 
                        value={task.due_date} 
                        onChange={handleChange}
                        className={styles.input}
                        required
                    />
                </div>

                <div>
                    <button type="submit" className={styles.submitButton}>Create Task</button>
                </div>
                </form>
            </div>
            
            
        </section>
    )
}

export default NewTask;