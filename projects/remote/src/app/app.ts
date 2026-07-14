import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { RemoteTab } from './remote-tab/remote-tab';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RemoteTab],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('remote');
}
