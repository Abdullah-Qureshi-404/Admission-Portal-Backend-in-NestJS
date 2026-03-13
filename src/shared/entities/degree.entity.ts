import { UserApplication } from '../entities/user-application.entity';
import {
  Entity,
  PrimaryColumn,
  Column,
  OneToMany,
  PrimaryGeneratedColumn,
  JoinColumn,
} from 'typeorm';

@Entity('degree')
export class Degree {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  name: string;

  @Column('decimal', { precision: 5, scale: 1, nullable: true })
  merit_criteria: number;

  @OneToMany(() => UserApplication, (app) => app.degree)
  applications: UserApplication[];
}
