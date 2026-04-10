import { prisma } from '../lib/prisma';

async function main() {
  console.log('Starting seeding...');

  // Seed Agents
  const patronOrchestrator = await prisma.agent.upsert({
    where: { name: 'Patron Orchestrator' },
    update: {},
    create: {
      name: 'Patron Orchestrator',
      status: 'ACTIVE',
    },
  });

  const analysisAgent = await prisma.agent.upsert({
    where: { name: 'Analysis Agent' },
    update: {},
    create: {
      name: 'Analysis Agent',
      status: 'ACTIVE',
    },
  });

  console.log('Seeded Agents:', { patronOrchestrator, analysisAgent });
  console.log('Seeding finished.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
