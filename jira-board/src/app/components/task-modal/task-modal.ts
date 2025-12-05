// src/app/components/task-modal/task-modal.ts
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Task } from '../../models/task.model';
import type { ColumnKey } from '../../services/board.service';

@Component({
  selector: 'app-task-modal',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './task-modal.html',
  styleUrls: ['./task-modal.scss']
})
export class TaskModalComponent {
  @Input() columnKey: ColumnKey = 'todo';
  @Output() close = new EventEmitter<void>();
  @Output() addTask = new EventEmitter<Task>();

  title = '';
  id = '';
  description = '';

  submit() {
    if (!this.title || !this.id) {
      alert('Fill Title and Task ID');
      return;
    }
    this.addTask.emit({
      id: this.id,
      title: this.title,
      description: this.description
    });
    this.reset();
  }

  cancel() {
    this.close.emit();
  }

  private reset() {
    this.title = '';
    this.id = '';
    this.description = '';
  }
}
