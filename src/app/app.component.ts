import { Component } from '@angular/core';
import { ComponentsModule } from "./components/components.module";

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'cards-project';

  buttonClicked() {
    console.log('Button was clicked!');
  }
}
