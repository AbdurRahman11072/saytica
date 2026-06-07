import { prisma } from '@/lib/prisma';
import LeaderboardTable from '@/components/LeaderboardTable';

// Force dynamic to ensure data is fresh if we were adding new models
export const dynamic = 'force-dynamic';

export default async function Home() {
  const models = await prisma.model.findMany({
    orderBy: { name: 'asc' },
  });

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex flex-col gap-2">
        <h1 className="text-4xl font-bold tracking-tight text-white">Model Leaderboard</h1>
        <p className="text-gray-400">Compare AI models based on performance, speed, and cost.</p>
      </div>

      <LeaderboardTable initialModels={models} />
    </div>
  );
}
