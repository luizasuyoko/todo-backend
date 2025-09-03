import { Injectable, NotFoundException } from '@nestjs/common';

export interface Task {
id: string; // Usaremos string para simplificar por enquanto
title: string;
description: string;
status: 'PENDING' | 'DONE';
}

@Injectable()
export class TasksService {

    private tasks: Task[] = [];
    private nextId = 1;

    constructor(){
        this.create({title: "terminar tarefas", description: "terminar tarefas", status:'DONE'});
    }

  findAll(): Task[] {
    return this.tasks; 
  }

  
  findOne(id: string): Task | undefined {
    return this.tasks.find(tasks => tasks.id === id);
  }

  // Alternativa para findOne: Lança um erro se o produto não for encontrado
  findOneOrThrow(id: string): Task {
    const product = this.tasks.find(t => t.id === id);
    if (!product) {
      throw new NotFoundException(`Produto com ID ${id} não encontrado.`);
    }
    return product;
  }

  create(task: { title: string; description: string; status: 'PENDING' | 'DONE' }): Task {
    const newTask: Task = { id: String(this.nextId++), ...task };
    this.tasks.push(newTask);
    return newTask;
  }

 
  update(id: string, task: { title?: string; description?: string; status?: 'PENDING' | 'DONE' }): Task | undefined {
    const index = this.tasks.findIndex(p => p.id === id);
    if (index > -1) {
      this.tasks[index] = { ...this.tasks[index], ...task };
      return this.tasks[index];
    }
    return undefined; // Retorna undefined se não encontrou (ou lance um erro)
  }

  
  updateOrThrow(id: string, task: { title?: string; description?: string; status?: 'PENDING' | 'DONE' }): Task {
    const index = this.tasks.findIndex(p => p.id === id);
    if (index === -1) {
      throw new NotFoundException(`Tarefa com ID ${id} não encontrado para atualização.`);
    }
    this.tasks[index] = { ...this.tasks[index], ...task };
    return this.tasks[index];
  }

  
  remove(id: string): boolean {
    const initialLength = this.tasks.length;
    this.tasks = this.tasks.filter(t => t.id !== id); // Reatribuição do array
    return this.tasks.length < initialLength; // Retorna true se um produto foi removido
  }

  
  removeOrThrow(id: string): void {
    const index = this.tasks.findIndex(t => t.id === id);
    if (index === -1) {
      throw new NotFoundException(`Tarefa com ID ${id} não encontrado para remoção.`);
    }
    this.tasks.splice(index, 1); // Remove no local
  }
}