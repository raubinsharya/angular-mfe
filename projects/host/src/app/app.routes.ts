import { Routes } from '@angular/router';
import { Home } from './home/home';
import { loadRemoteModule } from '@angular-architects/native-federation';

export const routes: Routes = [
  {
    path: '',
    component: Home,
    pathMatch: 'full'
  },
  {
    path: 'remote-app',
    loadChildren: () => loadRemoteModule({
      remoteName: 'remote',
      exposedModule: './routes'
    }).then(m => m.routes)
  }
];
