import prisma from './db';

async function seed() {
  console.log('🌱 Seeding database...');

  // Create a sample project
  const project = await prisma.project.create({
    data: {
      name: 'Energy Consumption 2024',
      description: 'Monthly energy consumption data for 2024',
      graphs: {
        create: [
          {
            title: 'Monthly Usage (kWh)',
            type: 'line',
            dataPoints: {
              create: [
                { name: 'January', value: 850 },
                { name: 'February', value: 920 },
                { name: 'March', value: 780 },
                { name: 'April', value: 650 },
                { name: 'May', value: 550 },
                { name: 'June', value: 620 },
              ],
            },
          },
          {
            title: 'Cost by Month',
            type: 'bar',
            dataPoints: {
              create: [
                { name: 'January', value: 127.5 },
                { name: 'February', value: 138 },
                { name: 'March', value: 117 },
                { name: 'April', value: 97.5 },
                { name: 'May', value: 82.5 },
                { name: 'June', value: 93 },
              ],
            },
          },
        ],
      },
    },
    include: {
      graphs: {
        include: {
          dataPoints: true,
        },
      },
    },
  });

  console.log('✅ Seeding complete!');
  console.log('📊 Created project:', project.name);
  console.log('📈 Created graphs:', project.graphs.length);
  console.log('📍 Total data points:', project.graphs.reduce((sum, g) => sum + g.dataPoints.length, 0));
}

seed()
  .catch((e) => {
    console.error('❌ Seeding failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
