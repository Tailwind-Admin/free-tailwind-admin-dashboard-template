import { Component, ViewEncapsulation, inject, input, output } from '@angular/core';
import { RouterModule } from '@angular/router';
import { TablerIconComponent } from '@tabler/icons-angular';

import { MaterialModule } from 'src/app/material.module';
import { CoreService } from 'src/app/services/core.service';

interface Notification {
  id: number;
  img: string;
  title: string;
  subtitle: string;
}

@Component({
  selector: 'app-header',
  imports: [RouterModule, TablerIconComponent, MaterialModule],
  templateUrl: './header.component.html',
  encapsulation: ViewEncapsulation.None,
})
export class HeaderComponent {
  private readonly settings = inject(CoreService);

  readonly showToggle = input(true);
  readonly toggleMobileNav = output<void>();

  readonly options = this.settings.options;

  setlightDark(theme: 'light' | 'dark') {
    this.settings.setOptions({ theme });
  }

  readonly notifications: Notification[] = [
    {
      id: 1,
      img: '/assets/images/profile/user-1.jpg',
      title: 'Roman Joined thes Team!',
      subtitle: 'Congratulate him',
    },
    {
      id: 2,
      img: '/assets/images/profile/user-2.jpg',
      title: 'New message received',
      subtitle: 'Salma sent you new message',
    },
    {
      id: 3,
      img: '/assets/images/profile/user-3.jpg',
      title: 'New Payment received',
      subtitle: 'Check your earnings',
    },
    {
      id: 4,
      img: '/assets/images/profile/user-4.jpg',
      title: 'Jolly completed tasks',
      subtitle: 'Assign her new tasks',
    },
    {
      id: 5,
      img: '/assets/images/profile/user-5.jpg',
      title: 'Roman Joined the Team!',
      subtitle: 'Congratulatse him',
    },
  ];
}
