import { Injectable } from '@angular/core';
import { Task } from '../models/task.model';

export type ColumnKey = 'todo' | 'inprogress' | 'review' | 'completed';

@Injectable({
  providedIn: 'root'
})
export class BoardService {

  columns: Record<ColumnKey, Task[]> = {
    todo: [],
    inprogress: [],
    review: [],
    completed: []
  };

  constructor() {
    this.loadInitialData();
  }

  private loadInitialData() {
    localStorage.clear();

    const saved = localStorage.getItem('board');

    if (saved) {
      this.columns = JSON.parse(saved);
      return;
    }

    this.columns = {
      todo: [
        { id: 'TD-101', title: 'Create wireframes', description: 'Initial UI sketches' },
        { id: 'TD-102', title: 'Setup project repo', description: 'Initialize repository' },
        { id: 'TD-103', title: 'Define user stories', description: 'Write acceptance criteria' }
      ],

      inprogress: [
        { id: 'IP-201', title: 'API integration', description: 'Connect backend services' },
        { id: 'IP-202', title: 'Dashboard UI', description: 'Implement Jira-style layout' },
        { id: 'IP-203', title: 'Drag & Drop', description: 'Enable CDK drag operations' }
      ],

      review: [
        { id: 'NR-301', title: 'Auth flow', description: 'JWT + Login validation' },
        { id: 'NR-302', title: 'Sidebar refinements', description: 'Hover + active styles' }
      ],

      completed: [
        { id: 'C-401', title: 'Landing page', description: 'Hero + branding done' },
        { id: 'C-402', title: 'Typography setup', description: 'Global font scaling' }
      ]
    };

    this.save();
  }

  addTask(column: ColumnKey, task: Task) {
    this.columns[column].push(task);
    this.save();
  }

  moveTask(from: ColumnKey, to: ColumnKey, prevIndex: number, newIndex: number) {
    const task = this.columns[from].splice(prevIndex, 1)[0];
    this.columns[to].splice(newIndex, 0, task);
    this.save();
  }
  
  reorder(column: ColumnKey, prev: number, next: number) {
    const col = this.columns[column];
    const moved = col.splice(prev, 1)[0];
    col.splice(next, 0, moved);
    this.save();
  }

  private save() {
    localStorage.setItem('board', JSON.stringify(this.columns));
  }
}
