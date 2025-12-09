import { Directive, ElementRef, HostListener, Renderer2, inject } from '@angular/core';

@Directive({
  selector: '[appHoverHighlight]',
  standalone: true
})
export class HoverHighlightDirective {
  private el = inject(ElementRef);
  private renderer = inject(Renderer2);
  private originalBg: string = '';

  @HostListener('mouseenter') onMouseEnter() {
    this.originalBg = this.el.nativeElement.style.backgroundColor || '';
    this.renderer.setStyle(this.el.nativeElement, 'backgroundColor', '#f0f9ff');
    this.renderer.setStyle(this.el.nativeElement, 'transition', 'background-color 0.3s ease');
  }

  @HostListener('mouseleave') onMouseLeave() {
    this.renderer.setStyle(this.el.nativeElement, 'backgroundColor', this.originalBg);
  }
}

