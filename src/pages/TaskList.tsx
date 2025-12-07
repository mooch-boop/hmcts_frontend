import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import styles from "./tasklist.module.css";
import { useNavigate } from "react-router-dom";

const TaskList = () => {
    interface Task {
        id: number;
        title: string;
        description?: string;
        status: number;
        created_at: string;
        due_date: string;
    }

    const [tasks, setTasks] = useState<Task[]>([]);
    const location = useLocation();
    const createdTask = location.state?.createdTask;

    const navigate = useNavigate();

    const formatDate = (raw: String) => {
        if (!raw) return "No date";
        const dt = new Date(raw.replace(" ", "T"));
        return dt.toLocaleString("en-GB", {
            day: "2-digit",
            month: "short",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit",
        });
    };

    const loadTasks = async () => {
        const response = await fetch("http://localhost:4000/api/get_tasks");
        const data = await response.json();
        setTasks(data);
    };

    useEffect(() => {
        loadTasks();
    }, []);

    const markComplete = async (id: number) => {
        await fetch(`http://localhost:4000/api/mark_complete/${id}`, {
            method: "PUT",
        });
        await loadTasks();
    };

    return (
        <div className={styles.container}>
            <div className={styles.wrapper}>
                <div className={styles.header}>
                <button className={styles.backButton} onClick={() => navigate("/")}>Back</button>
                <h2 className={styles.heading}>All Tasks</h2>
            </div>

            {createdTask && (
                <div className={styles.successBanner}>
                    <strong>Task Created Successfully!</strong>
                    <p>Title: {createdTask.title}</p>
                    <p>Status: {createdTask.status}</p>
                    <p>Due: {createdTask.dueDate}</p>
                </div>
            )}

            {tasks.length === 0 ? (
                <div className={styles.emptyState}>
                    <p>No tasks yet. Create your first task!</p>
                </div>
            ) : (
                <ul className={styles.taskList}>
                    {tasks.map((t) => (
                        <li key={t.id} className={styles.taskItem}>
                            <h3 className={styles.taskTitle}>{t.title}</h3>

                            <p className={styles.taskDetail}>
                                <strong>Description:</strong> {t.description || "No description"}
                            </p>

                            <p className={styles.taskDetail}>
                                <strong>Status:</strong>{" "}
                                <span className={`${styles.statusBadge} ${t.status === 0 ? styles.statusPending : styles.statusCompleted}`}>
                                    {t.status === 0 ? "Pending" : "Completed"}
                                </span>
                            </p>

                            <p className={styles.taskDetail}>
                                <strong>Created:</strong> {formatDate(t.created_at)}
                            </p>

                            <p className={styles.taskDetail}>
                                <strong>Due Date:</strong> {formatDate(t.due_date)}
                            </p>

                            {t.status === 0 && (
                                <button
                                    className={styles.completeButton}
                                    onClick={() => markComplete(t.id)}
                                >
                                    Mark Complete
                                </button>
                            )}
                        </li>
                    ))}
                </ul>
            )}
            </div>
            
        </div>
    );
};

export default TaskList;