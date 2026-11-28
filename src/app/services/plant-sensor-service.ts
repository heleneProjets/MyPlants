import { Service } from '@angular/core';

@Service()
export class PlantSensorService {
    humidity: number = 32.5;

    getHumidity(): number {
        // Logic to read humidity from the sensor
        return this.humidity;
    }
}
