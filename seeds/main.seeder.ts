import { AppDataSource } from '../src/config/dataSource';
import { seedDegree } from './degree.seed';

async function run() {
  console.log('Seeding started...');

  try {
    await AppDataSource.initialize();
    await seedDegree(AppDataSource); 
    console.log('Seeding completed.');
  } catch (err) {
    console.error('Seeding failed:', err);
  } finally {
    await AppDataSource.destroy();
  }
}

run();
