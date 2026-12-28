import { BreakpointObserver } from '@angular/cdk/layout';
import { Component, ViewEncapsulation, effect, inject, viewChild } from '@angular/core';
import { takeUntilDestroyed, toSignal } from '@angular/core/rxjs-interop';
import { MatSidenavContent } from '@angular/material/sidenav';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { NgScrollbarModule } from 'ngx-scrollbar';
import { filter, map } from 'rxjs';

import { MaterialModule } from 'src/app/material.module';
import { CoreService } from 'src/app/services/core.service';
import { HeaderComponent } from './header/header.component';
import { AppNavItemComponent } from './sidebar/nav-item/nav-item.component';
import { navItems } from './sidebar/sidebar-data';
import { SidebarComponent } from './sidebar/sidebar.component';

const BELOW_MONITOR_VIEW = 'screen and (max-width: 1023px)';

@Component({
  selector: 'app-full',
  imports: [
    RouterOutlet,
    AppNavItemComponent,
    MaterialModule,
    SidebarComponent,
    NgScrollbarModule,
    HeaderComponent,
  ],
  templateUrl: './full.component.html',
  encapsulation: ViewEncapsulation.None,
})
export class FullComponent {
  readonly navItems = navItems;
  readonly options = inject(CoreService).options;

  private readonly content = viewChild<MatSidenavContent>('content');

  readonly isOver = toSignal(
    inject(BreakpointObserver)
      .observe(BELOW_MONITOR_VIEW)
      .pipe(map((state) => state.matches)),
    { initialValue: false }
  );

  constructor() {
    // Keep the theme classes on <html> in step with the settings
    effect(() => {
      const { theme, activeTheme } = this.options();
      const html = document.documentElement;
      html.classList.toggle('dark-theme', theme === 'dark');
      html.classList.toggle('light-theme', theme !== 'dark');
      for (const name of Array.from(html.classList)) {
        if (name.endsWith('_theme') && name !== activeTheme) {
          html.classList.remove(name);
        }
      }
      html.classList.add(activeTheme);
    });

    // When the sidebar docks or undocks, charts measure the page before it has settled.
    // Ask them to measure again afterwards.
    effect((onCleanup) => {
      this.isOver();
      const timer = setTimeout(() => window.dispatchEvent(new Event('resize')), 500);
      onCleanup(() => clearTimeout(timer));
    });

    // Scroll back to the top after each navigation
    inject(Router)
      .events.pipe(
        filter((event) => event instanceof NavigationEnd),
        takeUntilDestroyed()
      )
      .subscribe(() => this.content()?.scrollTo({ top: 0 }));
  }
}
