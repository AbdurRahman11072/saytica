import { PrismaClient } from '@prisma/client'
import modelsData from './models.json'
import tasksData from './tasks.json'

const prisma = new PrismaClient()

async function main() {
  console.log('Start seeding...')

  // Clear existing data
  await prisma.model.deleteMany()
  await prisma.task.deleteMany()

  // Seed Models
  for (const m of modelsData) {
    await prisma.model.create({
      data: {
        id: m.id,
        name: m.name,
        provider: m.provider,
        accuracy: m.accuracy,
        latencyMs: m.latencyMs,
        costPer1k: m.costPer1k,
        evaluatedAt: m.evaluatedAt,
      },
    })
  }

  // Seed Tasks
  for (const t of tasksData) {
    let status = t.status
    // Handle dirty data for status
    if (status !== 'pending' && status !== 'in_progress' && status !== 'done') {
      status = 'pending' // Default to pending if missing or invalid
    }
    
    await prisma.task.create({
      data: {
        id: t.id,
        title: t.title,
        projectId: t.projectId,
        projectName: t.projectName,
        clientId: t.clientId,
        assignedTo: t.assignedTo,
        status: status,
      },
    })
  }

  console.log('Seeding finished.')
}

main()
  .then(async () => {
    await prisma.$disconnect()
  })
  .catch(async (e) => {
    console.error(e)
    await prisma.$disconnect()
    process.exit(1)
  })
