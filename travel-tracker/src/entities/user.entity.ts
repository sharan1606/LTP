import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn, OneToMany } from 'typeorm';
import { NestjsTpRole } from '../enums/nestjs-tp-role.enum';
import { VisitedLocation } from './visited-location.entity';

@Entity('users')
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true })
  email: string;

  @Column()
  password: string;

  @Column({ type: 'varchar', default: NestjsTpRole.USER })
  role: NestjsTpRole;

  @Column({ type: 'datetime', nullable: true })
  emailValidatedAt: Date | null;

  @Column({ type: 'varchar', nullable: true })
  emailToken: string | null;

  @Column({ type: 'datetime', nullable: true })
  emailTokenExpiry: Date | null;

  @OneToMany(() => VisitedLocation, (location) => location.user)
  visitedLocations: VisitedLocation[];

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
