import { Degree } from '../src/shared/entities/degree.entity';
import { DataSource } from 'typeorm';

export const seedDegree = async (dataSource: DataSource) => {
  const degreeRepo = dataSource.getRepository(Degree);

  const degrees = [
   { name: 'Software Engineering', merit_criteria: 85.0 },
    { name: 'Computer Science', merit_criteria: 80.0 },
    { name: 'Information Technology', merit_criteria: 78.0 },
    { name: 'Electrical Engineering', merit_criteria: 82.0 },
    { name: 'Mechanical Engineering', merit_criteria: 76.0 },
    { name: 'Civil Engineering', merit_criteria: 75.0 },
    { name: 'Artificial Intelligence', merit_criteria: 88.0 },
    { name: 'Data Science', merit_criteria: 84.0 },
    { name: 'Information Systems', merit_criteria: 77.0 },
    {
      name: 'Software & Communication Engineering',
      merit_criteria: 81.0,
    },
  ];

  for (const degree of degrees) {
    const exist = await degreeRepo.findOne({ where: { name: degree.name } });
    if (!exist) {
      await degreeRepo.save(degree);
    }
  }
  console.log('Degree  added to the table');
};
