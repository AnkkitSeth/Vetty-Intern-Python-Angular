// src/app/pages/board/board.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BoardService, ColumnKey } from '../../services/board.service';
import { Task } from '../../models/task.model';
import { CdkDragDrop, DragDropModule, moveItemInArray, transferArrayItem } from '@angular/cdk/drag-drop';
import { TaskModalComponent } from '../../components/task-modal/task-modal';
import { TaskCardComponent } from '../../components/task-card/task-card';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-board',
  standalone: true,
  imports: [CommonModule, DragDropModule, TaskModalComponent, TaskCardComponent],
  templateUrl: './board.html',
  styleUrls: ['./board.scss']
})
export class BoardComponent implements OnInit {
  columnsMeta: { key: ColumnKey; name: string }[] = [
    { key: 'todo', name: 'To Do' },
    { key: 'inprogress', name: 'In Progress' },
    { key: 'review', name: 'Need Review' },
    { key: 'completed', name: 'Completed' }
  ];

  showModal = false;
  modalColumn: ColumnKey = 'todo';

  constructor(public board: BoardService) {}

  ngOnInit() {
    // nothing else — board service already loaded from localStorage
  }

  openModalFor(key: ColumnKey) {
    this.modalColumn = key;
    this.showModal = true;
  }

  onModalClose() {
    this.showModal = false;
  }

  onAddTask(task: Task) {
    this.board.addTask(this.modalColumn, task);
    this.showModal = false;
  }

  drop(event: CdkDragDrop<Task[]>, columnKey: ColumnKey) {
    if (event.previousContainer === event.container) {
      moveItemInArray(event.container.data, event.previousIndex, event.currentIndex);
      this.board.reorder(columnKey, event.previousIndex, event.currentIndex);
    } else {
      const fromKey = event.previousContainer.id as ColumnKey;
      const toKey = event.container.id as ColumnKey;
      transferArrayItem(event.previousContainer.data, event.container.data, event.previousIndex, event.currentIndex);
      this.board.moveTask(fromKey, toKey, event.previousIndex, event.currentIndex);
    }
  }

  logout() {
    localStorage.removeItem('isLoggedIn');
    // simple reload to go to login (router would also work if you inject Router)
    window.location.href = '/login';
  }
}
