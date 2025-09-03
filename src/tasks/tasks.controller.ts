import { Controller, Get, Post, Put, Delete, Param, Body, NotFoundException } from '@nestjs/common';
import { TasksService } from './tasks.service';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';

@Controller('tasks')
export class TasksController {
  constructor(private readonly tasksService: TasksService) {}

  @Get()
  findAll(): any[] { // Retorna array de qualquer tipo por enquanto
    return this.tasksService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string): any {
    const task = this.tasksService.findOne(id);
    if(!task){
      throw new NotFoundException(`Tarefa com ID ${id} não encontrado.`);
    }
    return task;
  }

  @Post()
  create(@Body() createTaskDto: CreateTaskDto): any {
    return this.tasksService.create(createTaskDto);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() updateTaskDto: UpdateTaskDto): any{
    const task = this.tasksService.update(id, updateTaskDto);
    if(!task){
      throw new NotFoundException(`Task com ID ${id} não encontrado para atualizar.`);
    }
    return task;
  }

  @Delete(':id')
  remove(@Param('id') id: string): any{
    const removed = this.tasksService.remove(id);
    if(!removed){
      throw new NotFoundException(`Tarefa comID ${id} não encontrado para remover.`);
    }
    return {message:`Tarefa com ID ${id} removido com sucesso.`};
  }
}
