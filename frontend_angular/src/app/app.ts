import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ListaMesversario } from './lista-mesversario/lista-mesversario';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, ListaMesversario],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected title = 'frontend_angular';
}
