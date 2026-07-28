import { Component, signal, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { BaseChartDirective } from 'ng2-charts';
import { Chart, ChartConfiguration, ChartData, ChartType, registerables } from 'chart.js';
import { AddTaskDialogComponent } from './add-task-dialog/add-task-dialog.component';

Chart.register(...registerables);

export interface Task {
  id: number;
  name: string;
  completed: boolean;
}

export interface MessageItem {
  sender: string;
  text: string;
  time: string;
}

export interface MailItem {
  from: string;
  subject: string;
  date: string;
}

export interface FeedbackItem {
  user: string;
  rating: number;
  comment: string;
}

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatButtonModule,
    MatIconModule,
    MatDialogModule,
    BaseChartDirective
  ],
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.css'],
})
export class Dashboard {
  private dialog = inject(MatDialog);

  readonly activeTab = signal<string>('dashboard');

  // Toggle States for Detail Panels
  readonly activeDetailPanel = signal<'users' | 'messages' | 'mails' | 'feedback' | null>(null);

  // Mock Data Signals
  readonly usersList = signal<string[]>(["ahmed", "ali", "hisham", "hoda", "samar"]);

  readonly messagesList = signal<MessageItem[]>([
    { sender: 'Ali', text: 'Hey, did you check the updated design specs?', time: '10:45 AM' },
    { sender: 'Hoda', text: 'The frontend build was successful!', time: '11:20 AM' },
    { sender: 'Samar', text: 'Can we schedule a quick sync call today?', time: '01:15 PM' }
  ]);

  readonly mailsList = signal<MailItem[]>([
    { from: 'support@angular.io', subject: 'Angular 21 Feature Updates Released', date: 'Jul 26' },
    { from: 'hr@techcorp.com', subject: 'Interview Confirmation - Senior Frontend Engineer', date: 'Jul 27' },
    { from: 'billing@cloud.com', subject: 'Monthly Infrastructure Invoice', date: 'Jul 28' }
  ]);

  readonly feedbackList = signal<FeedbackItem[]>([
    { user: 'Ahmed', rating: 5, comment: 'Dashboard performance is super smooth!' },
    { user: 'Sarah', rating: 4, comment: 'Great UI, love the interactive signal updates.' },
    { user: 'Karim', rating: 5, comment: 'Clean charts and clear statistics layout.' }
  ]);

  readonly tasks = signal<Task[]>([
  { id: 1, name: 'Review component pull requests', completed: false },
  { id: 2, name: 'Update Angular signal state logic', completed: true },
  { id: 3, name: 'Optimize dashboard CSS grid layout', completed: false },
  { id: 4, name: 'Fix Material Icon rendering issue', completed: false },
  { id: 5, name: 'Sync with backend engineering team', completed: false },
]);

  // Chart Setup
  public barChartType: ChartType = 'bar';
  public barChartData: ChartData<'bar'> = {
    labels: ['Type 0', 'Type 14', 'Type 28', 'Type 42', 'Type 56', 'Type 70', 'Type 84', 'Type 98'],
    datasets: [
      { data: [-40, -10, 35, 20, 50, 75, 40, 110], label: 'Example data1', backgroundColor: '#ffa000', borderRadius: 4 },
      { data: [-20, 15, 45, 30, 65, 80, 50, 120], label: 'Example data2', backgroundColor: '#ffca28', borderRadius: 4 }
    ]
  };

  public barChartOptions: ChartConfiguration['options'] = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { display: true, position: 'top' } }
  };

  // Panel Control Method
  toggleDetailPanel(panel: 'users' | 'messages' | 'mails' | 'feedback'): void {
    if (this.activeDetailPanel() === panel) {
      this.activeDetailPanel.set(null); // Close if already open
    } else {
      this.activeDetailPanel.set(panel); // Open clicked panel
    }
  }

  closeDetailPanel(): void {
    this.activeDetailPanel.set(null);
  }

  setActiveTab(tabName: string): void {
    this.activeTab.set(tabName);
  }

  toggleTask(taskId: number): void {
    this.tasks.update((current) =>
      current.map((t) => (t.id === taskId ? { ...t, completed: !t.completed } : t))
    );
  }

  addNewTask(): void {
    const dialogRef = this.dialog.open(AddTaskDialogComponent, { width: '400px' });
    dialogRef.afterClosed().subscribe((result: string | undefined) => {
      if (result) {
        this.tasks.update((current) => [
          ...current,
          { id: Date.now(), name: result, completed: false }
        ]);
      }
    });
  }
}