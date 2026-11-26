import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

export type ButtonVariant = 'primary' | 'burgundy' | 'leather' | 'outline' | 'outline-light';
export type ButtonSize = 'sm' | 'md' | 'lg';

@Component({
  imports: [RouterLink],
  selector: 'app-button',
  styleUrl: './button.scss',
  templateUrl: './button.html',
})
export class Button {
  readonly variant = input<ButtonVariant>('primary');
  readonly size = input<ButtonSize>('md');
  readonly type = input<'button' | 'submit' | 'reset'>('button');
  readonly disabled = input<boolean>(false);
  readonly routerLink = input<string | null>(null);
  readonly ariaLabel = input<string | null>(null);

  protected get buttonClasses(): string {
    const classes = ['btn', `btn--${this.variant()}`];

    if (this.size() !== 'md') {
      classes.push(`btn--${this.size()}`);
    }

    if (this.disabled()) {
      classes.push('btn--disabled');
    }

    return classes.join(' ');
  }
}
