import { Component, inject } from '@angular/core';
import { IonHeader, IonToolbar, IonTitle, IonContent } from '@ionic/angular';
import { PlantSensorService } from '../services/plant-sensor-service';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  imports: [IonHeader, IonToolbar, IonTitle, IonContent],
})
export class HomePage {
  readonly plantSensorService = inject(PlantSensorService);

  humidity: number = this.plantSensorService.getHumidity();
  isClicked: boolean = false;

  onClick() {
    if (!this.isClicked) {
      this.humidity = this.plantSensorService.getHumidity();  
    }
  }
}