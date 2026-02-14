import { useEffect, useState } from 'react';
import { fetchTasks } from '../services/taskServices.js';
import TaskItem from './TaskItem.jsx';


export const TaskList = () => {

    const[tasks, setTasks] = useState([]);
    const[loading, setLoading] = useState(true);
    const[error, setError] = useState(null);

    useEffect(() => {
        const loadTasks = async () => {
            try {
                const data = await fetchTasks();
                setTasks(data);
            } catch (err) {
                setError('Failed to fetch tasks');
            } finally {
                setLoading(false);
            }
        };

        loadTasks();
    }, []);

    if (loading)
         return <div>Loading...</div>;
    if (error)
         return <div className="text-danger" >{error}</div>;
    if (tasks.length === 0)
            return <div>No tasks found.</div>;
return (
    <div className='mb-4'>
        <h4>Tasks</h4>
        {tasks.map(task => (
            <TaskItem key={task._id} task={task} />
        ))}
    </div>
    );
}


    