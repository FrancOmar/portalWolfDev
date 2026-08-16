import { Component, input } from '@angular/core';

@Component({
  selector: 'app-section-title',
  standalone: true,
  template: `
    <div class="mb-12" [class.text-center]="centered()" [class.text-left]="!centered()">
      @if (subtitle()) {
        <span class="text-xs font-semibold text-wolf-blue-electric tracking-widest uppercase block mb-2">
          {{ subtitle() }}
        </span>
      }
      <h2 class="text-3xl sm:text-4xl font-extrabold text-wolf-navy relative inline-block">
        {{ title() }}
      </h2>
      <div class="h-1 w-20 bg-wolf-green rounded mt-3" [class.mx-auto]="centered()"></div>
    </div>
  `
})
export class SectionTitleComponent {
  readonly title = input.required<string>();
  readonly subtitle = input<string>('');
  readonly centered = input<boolean>(true);
}
