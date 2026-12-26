import { Component, input } from '@angular/core';

export type IconName =
  | 'arrow-down'
  | 'arrow-up'
  | 'arrow-up-right'
  | 'check'
  | 'code-xml'
  | 'copy'
  | 'download'
  | 'file-text'
  | 'github'
  | 'layers'
  | 'linkedin'
  | 'mail'
  | 'map-pin'
  | 'menu'
  | 'moon'
  | 'panels-top-left'
  | 'sun'
  | 'workflow'
  | 'x';

@Component({
  selector: 'svg[appIcon]',
  host: {
    'aria-hidden': 'true',
    focusable: 'false',
    width: '24',
    height: '24',
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    'stroke-width': '2',
    'stroke-linecap': 'round',
    'stroke-linejoin': 'round',
  },
  template: `<svg:use [attr.href]="'images/icons.svg#' + appIcon()" />`,
})
export class IconComponent {
  readonly appIcon = input.required<IconName>();
}
