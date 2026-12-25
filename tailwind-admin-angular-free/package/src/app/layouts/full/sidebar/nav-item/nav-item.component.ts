import { Component, Signal, computed, inject, input, linkedSignal, output } from '@angular/core';
import { Router, isActive } from '@angular/router';

import { MaterialModule } from 'src/app/material.module';
import { NavService } from 'src/app/services/nav.service';
import { NavItem } from './nav-item';

@Component({
  selector: 'app-nav-item',
  imports: [MaterialModule],
  templateUrl: './nav-item.component.html',
  host: { '[attr.aria-expanded]': 'expanded()' },
})
export class AppNavItemComponent {
  private readonly router = inject(Router);
  private readonly navService = inject(NavService);

  readonly item = input.required<NavItem>();
  readonly depth = input(0);
  readonly notify = output<void>();

  /** Opens by itself when the current URL is inside this item, and can be toggled by click. */
  readonly expanded = linkedSignal(() => {
    const route = this.item().route;
    const url = this.navService.currentUrl();
    return !!route && !!url && url.startsWith(`/${route}`);
  });

  private readonly routeActive = computed(() => this.watchRoute(this.item()));

  private readonly childRoutesActive = computed(() =>
    this.descendants(this.item()).map((child) => this.watchRoute(child))
  );

  readonly active = computed(() => this.routeActive()?.() ?? false);
  readonly childActive = computed(() => this.childRoutesActive().some((active) => active?.()));

  onItemSelected() {
    const item = this.item();
    if (item.children?.length) {
      this.expanded.update((expanded) => !expanded);
    } else {
      this.router.navigate([item.route]);
    }
    window.scroll({ top: 0, left: 0, behavior: 'smooth' });
    if (!this.expanded() && window.innerWidth < 1024) {
      this.notify.emit();
    }
  }

  onSubItemSelected(item: NavItem) {
    if (!item.children?.length && this.expanded() && window.innerWidth < 1024) {
      this.notify.emit();
    }
  }

  openExternalLink(url: string | undefined): void {
    if (url) {
      window.open(url, '_blank');
    }
  }

  private watchRoute(item: NavItem): Signal<boolean> | null {
    return item.route
      ? isActive(item.route, this.router, {
          paths: 'exact',
          queryParams: 'exact',
          fragment: 'ignored',
          matrixParams: 'ignored',
        })
      : null;
  }

  private descendants(item: NavItem): NavItem[] {
    return (item.children ?? []).flatMap((child) => [child, ...this.descendants(child)]);
  }
}
