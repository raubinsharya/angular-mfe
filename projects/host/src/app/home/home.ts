import { Component, OnInit, Type } from '@angular/core';
import { CommonModule } from '@angular/common';
import { loadRemoteModule } from '@angular-architects/native-federation';

@Component({
  selector: 'app-home',
  imports: [CommonModule],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home implements OnInit {
  activeTab = 'local';
  RemoteTabComponent: Type<any> | null = null;
  loadingError = false;

  async ngOnInit() {
    try {
      const m = await loadRemoteModule({
        remoteName: 'remote',
        exposedModule: './RemoteTab'
      });
      this.RemoteTabComponent = m.RemoteTab;
    } catch (e) {
      console.error('Error loading remote tab', e);
      this.loadingError = true;
    }
  }

  setTab(tab: string) {
    this.activeTab = tab;
  }
}
