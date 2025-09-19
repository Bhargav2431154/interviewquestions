import { Component, signal } from '@angular/core';
import { Header } from './components/header/header';
import { Navbar } from './components/navbar/navbar';
import { RouterOutlet } from '@angular/router';
import { LoadingComponent } from './components/loading/loading';
import { NotificationComponent } from './components/notification/notification';
import { LoadingService } from './services/loading.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, LoadingComponent, NotificationComponent, CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('estore');
  
  constructor(public loadingService: LoadingService) {}
}
