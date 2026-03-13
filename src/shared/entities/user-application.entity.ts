import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { Status } from '../../user-application/enum/applicationStatus.enum';
import { Auth } from '../../shared/entities/auth.entity';
import { Degree } from 'src/shared/entities/degree.entity';

@Entity()
export class UserApplication {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({
    type: 'enum',
    enum: Status,
    default: Status.PENDING,
  })
  status: Status;

  @Column({ type: 'timestamp', nullable: true })
  submittedAt: Date;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @Column('float', { nullable: true })
  metric: number;

  @Column('float', { nullable: true })
  FSC: number;

  @Column({ nullable: true })
  meritScore: number;

  @Column('text', { array: true, nullable: true })
  imageFile: string[];

  @Column({ nullable: true })
  userId: string;

  @OneToOne(() => Auth, {
    onDelete: 'SET NULL',
  })
  @JoinColumn({ name: 'userId' })
  user: Auth;

  @Column({ nullable: true })
  degreeId: string;

  @ManyToOne(() => Degree, (degree) => degree.applications, {
    onDelete: 'SET NULL',
  })
  @JoinColumn({ name: 'degreeId' })
  degree: Degree;
}
