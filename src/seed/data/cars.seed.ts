import { v4 as uuid } from "uuid";
import { Car } from "../../cars/interfaces/car.interface";

export const CARS_SEED: Car[] = [
    {
        id: uuid(),
        brand: 'Toyota',
        model: 'Corolla'
    },
    {
        id: uuid(),
        brand: 'Mazda',
        model: 'CX-5'
    },
    {
        id: uuid(),
        brand: 'Kia',
        model: 'Rio4'
    },


]