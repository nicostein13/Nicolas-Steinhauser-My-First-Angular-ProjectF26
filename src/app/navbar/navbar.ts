import { Component, inject } from '@angular/core';
import {RouterLink, RouterLinkActive} from '@angular/router';
import { Guard } from '../guard';
import {LoadingService} from '../services/loading-service';
import {MatIcon} from '@angular/material/icon';
import {MatProgressBar} from '@angular/material/progress-bar';
import {MatButton} from '@angular/material/button';
import {MatToolbarModule} from '@angular/material/toolbar';

@Component({
  imports: [RouterLink, MatToolbarModule, RouterLinkActive, MatIcon, MatProgressBar, MatButton],
  selector: 'app-navbar',
  styleUrl: './navbar.css',
  templateUrl: './navbar.html',
})
export class Navbar {
  guardService = inject(Guard);
  private loadingService = inject(LoadingService);
  isLoading = this.loadingService.isLoading
}
