import { prisma } from '@/lib/prisma';
import TaskBoard from '@/components/TaskBoard';

export const dynamic = 'force-dynamic';

export default async function TasksPage() {
  const tasks = await prisma.task.findMany({
    orderBy: { createdAt: 'desc' },
  });

  console.log(tasks);

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex flex-col gap-2">
        <h1 className="text-4xl font-bold tracking-tight text-white">Task Board</h1>
        <p className="text-gray-400">Manage annotation tasks and track project progress.</p>
      </div>

      <TaskBoard initialTasks={tasks} />
    </div>
  );
}
