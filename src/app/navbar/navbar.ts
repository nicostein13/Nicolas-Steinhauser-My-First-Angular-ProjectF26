import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { BreakpointObserver, Breakpoints } from '@angular/cdk/layout';
import { toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButton, MatIconButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { MatProgressBar } from '@angular/material/progress-bar';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatListModule } from '@angular/material/list';
import { Guard } from '../guard';
import { LoadingService } from '../services/loading-service';

@Component({
  imports: [RouterLink, RouterLinkActive, MatToolbarModule, MatButton, MatIconButton, MatIcon,
    MatProgressBar, MatSidenavModule, MatListModule],
  selector: 'app-navbar',
  styleUrl: './navbar.css',
  templateUrl: './navbar.html',
})
export class Navbar {
  guardService = inject(Guard);
  private loadingService = inject(LoadingService);
  isLoading = this.loadingService.isLoading;

  private breakpoints = inject(BreakpointObserver);
  isHandset = toSignal(
    this.breakpoints.observe(Breakpoints.Handset).pipe(map((r) => r.matches)),
    { initialValue: false },
  );
}
