import {
  Injectable,
  NotFoundException,
  OnApplicationBootstrap,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { dayOffset, seedIfEmpty } from '../common/dev-seed';
import { TaskEntity } from './task.entity';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';

@Injectable()
export class TasksService implements OnApplicationBootstrap {
  constructor(
    @InjectRepository(TaskEntity)
    private readonly tasks: Repository<TaskEntity>,
  ) {}

  /** Open tasks first, then by due date (no date last). */
  findAll(): Promise<TaskEntity[]> {
    return this.tasks.find({
      order: { done: 'ASC', dueOn: { direction: 'ASC', nulls: 'LAST' } },
    });
  }

  async findOne(id: string): Promise<TaskEntity> {
    const task = await this.tasks.findOneBy({ id });
    if (!task) throw new NotFoundException(`Task ${id} not found`);
    return task;
  }

  create(dto: CreateTaskDto): Promise<TaskEntity> {
    return this.tasks.save(
      this.tasks.create({ ...dto, title: dto.title.trim() }),
    );
  }

  async update(id: string, dto: UpdateTaskDto): Promise<TaskEntity> {
    const task = await this.findOne(id);
    Object.assign(task, dto, dto.title ? { title: dto.title.trim() } : {});
    return this.tasks.save(task);
  }

  async remove(id: string): Promise<void> {
    const { affected } = await this.tasks.delete({ id });
    if (!affected) throw new NotFoundException(`Task ${id} not found`);
  }

  onApplicationBootstrap() {
    return seedIfEmpty(this.tasks, (): Partial<TaskEntity>[] => [
      {
        title: 'Renew car insurance',
        dueOn: dayOffset(4),
        priority: 'high',
        list: 'Errands',
      },
      {
        title: 'Book PSK appointment for passport',
        dueOn: dayOffset(10),
        priority: 'high',
        list: 'Errands',
      },
      {
        title: 'Pay electricity bill',
        dueOn: dayOffset(-1),
        priority: 'high',
        list: 'Home',
      },
      {
        title: 'Call plumber about kitchen tap',
        dueOn: dayOffset(1),
        priority: 'medium',
        list: 'Home',
      },
      {
        title: "Order Amma's birthday cake",
        dueOn: dayOffset(6),
        priority: 'medium',
        list: 'Family',
      },
      {
        title: 'Submit expense report',
        dueOn: dayOffset(2),
        priority: 'medium',
        list: 'Work',
      },
      { title: 'Return library books', priority: 'low', list: 'Errands' },
      {
        title: 'Clean out old emails',
        priority: 'low',
        list: 'Work',
        done: true,
      },
      { title: 'Water the plants', priority: 'low', list: 'Home', done: true },
    ]);
  }
}
