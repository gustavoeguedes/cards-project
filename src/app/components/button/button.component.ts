import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-button',
  templateUrl: './button.component.html',
  styleUrls: ['./button.component.scss']
})
export class ButtonComponent {
  @Input({required: true, alias: 'text'}) buttonText: string = '';
  @Input({required: true, alias: 'variant'}) buttonStyle: 'purple' | 'white' = 'white';

  @Output('clicked') buttonClickedEmitt = new EventEmitter<void>();

  onButtonClicked() {
    this.buttonClickedEmitt.emit();
  }
}
