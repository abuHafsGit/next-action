import { getTasks } from '@/lib/tasks';
import React from 'react';
import From from '../components/From';
import { addUser } from '../../../formAciton';

const TasksPage = async () => {
    // const Tasks = await getTasks()

    const res = await fetch('http://localhost:3001/tasks', { next: { revalidate: 9 } })
    const Tasks = await res.json()
    return (
        <div>
            {/* <From addUser={addUser} /> */}
            thaks:{Tasks.length}
            {
                Tasks.map((task) => (
                    <div key={task.id}>
                        <p>{task.title}</p>
                    </div>
                ))
            }
        </div>
    );
};

export default TasksPage;