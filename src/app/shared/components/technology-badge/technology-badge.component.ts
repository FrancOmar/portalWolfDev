import { Component, input } from '@angular/core';
import { Technology } from '../../../core/models/technology.model';

@Component({
  selector: 'app-technology-badge',
  standalone: true,
  template: `
    <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-gray-100 text-wolf-navy border border-gray-200 transition-all duration-200 hover:border-wolf-blue-electric hover:bg-white hover:text-wolf-blue-tech">
      @if (tech().icon) {
        <i [class]="tech().icon + ' text-[10px] text-wolf-blue-tech'"></i>
      }
      {{ tech().name }}
    </span>
  `
})
export class TechnologyBadgeComponent {
  readonly tech = input.required<Technology>();
}
