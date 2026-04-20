import { getTasks } from '@/lib/tasks';
import React from 'react';
import From from '../components/From';
import { addUser } from '../../../formAciton';

const TasksPage = async () => {
    const Tasks = await getTasks()
    return (
        <div>
            <From addUser={addUser} />
            thaks:{Tasks.length}
        </div>
    );
};

export default TasksPage;