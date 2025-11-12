import { Routes } from '@angular/router';
import { App } from './app';
import { ListaMesversario } from './lista-mesversario/lista-mesversario';


export const routes: Routes = [
    { path: '', component: App }, // Página inicial
    { path: 'home', component: ListaMesversario },
];
