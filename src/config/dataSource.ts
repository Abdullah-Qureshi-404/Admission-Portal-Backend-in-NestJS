import { DataSource } from 'typeorm';
import { Degree, UserApplication, Auth } from '../shared/entities';

export const AppDataSource = new DataSource({
  type: 'postgres',
  host: 'localhost',
  port: 5432,
  username: 'postgres',
  password: '12345',
  database: 'NestJs Project',
  synchronize: false,
  entities: ['dist/**/*.entity{.ts,.js}'],
  migrations: ['dist/src/shared/migrations/*{.ts,.js}'],
  migrationsTableName: 'migration_table'
});
