import { Injectable, NotFoundException } from '@nestjs/common';
import { v4 as uuid } from 'uuid';

import { Car } from './interfaces/car.interface';
import { UpdateCarDto,CreateCarDto } from './dto';

@Injectable()
export class CarsService {

    private cars: Car[] = [
   /*      {
            id: uuid(),
            brand: 'Mazda',
            model: 'CX-5',

        },
        {
            id: uuid(),
            brand: 'Toyota',
            model: 'Rav4'
        }, 
        {
            id: uuid(),
            brand: 'Honda',
            model: 'Civic'
        } */
    ];

    findAll(){
        return this.cars;
    }

    findOneById(id: string){

        const car = this.cars.find(car => car.id === id);

        if (!car) throw new NotFoundException(`Car with id '${id}' not found`);
        return car;
    }

    create( createCarDto: CreateCarDto){

        const car = {
            id: uuid(),
            ...createCarDto
        };

        this.cars.push(car)

        return car;
    }

    update( id: string, updateCarDto: UpdateCarDto){

        let carDB = this.findOneById(id);

        if (updateCarDto.id && updateCarDto.id !== id)
            throw new NotFoundException(`Car with id '${updateCarDto.id}' not found in body`);

        this.cars = this.cars.map(car => {
            if (car.id === id) {
                carDB = {
                    ...car,
                    ...updateCarDto,
                    id //no cambiar el id si viene en el body, se mantiene el id original
                };
                return carDB;
            }
            return car;
        });

        return carDB;
    }

    delete(id: string){

        this.findOneById(id);

        this.cars = this.cars.filter(car => car.id !== id);

        return 'Carro eliminado correctamente';

    }

    fillCarsWithSeedData(cars: Car[]){
        this.cars = cars;
    }


}
