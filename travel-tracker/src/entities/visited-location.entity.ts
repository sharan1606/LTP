import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn, ManyToOne } from 'typeorm';
import { User } from './user.entity';

@Entity('visited_locations')
export class VisitedLocation {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  country: string;

  @Column()
  city: string;

  @Column({ nullable: true })
  description: string;

  @Column({ type: 'date' })
  visitDate: Date;

  @Column({ nullable: true })
  rating: number;

  @ManyToOne(() => User, (user) => user.visitedLocations)
  user: User;

  @Column()
  userId: number;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
