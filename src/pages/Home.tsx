import { useNavigate } from "react-router-dom";
import styles from "./home.module.css";

const Home = () => {
    const navigate = useNavigate();

    return (
        <div className={styles.container}>
            <div className={styles.card}>
                <h1 className={styles.title}>Task Tracker</h1>
                
                <div className={styles.buttonGroup}>
                    <button 
                        className={`${styles.button} ${styles.buttonPrimary}`}
                        onClick={() => navigate('/new')}
                    >
                        New Task
                    </button>
                    <button 
                        className={`${styles.button} ${styles.buttonSecondary}`}
                        onClick={() => navigate('/tasks')}
                    >
                        Task List
                    </button>
                </div>
            </div>
        </div>
    );
}

export default Home;