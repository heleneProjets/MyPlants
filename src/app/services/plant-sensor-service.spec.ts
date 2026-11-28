import { TestBed } from '@angular/core/testing';
import { PlantSensorService } from './plant-sensor-service';

describe('PlantSensorServices', () => {
  let service: PlantSensorService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PlantSensorService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
