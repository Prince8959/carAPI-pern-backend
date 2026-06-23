import express from 'express';

const app = express();
const port = 3000;
const router = express.Router();

// Middleware
app.use(express.json());

// Sample data
let cars = [
    {
        id: 1,
        make: 'Toyota',
        model: 'Camry',
        price: 24000,
        year: 2020
    },
    {
        id: 2,
        make: 'Honda',
        model: 'Civic',
        price: 22000,
        year: 2019
    },
    {
        id: 3,
        make: 'Ford',
        model: 'Mustang',
        price: 35000,
        year: 2021
    }
];

// Root route
app.get('/', (req, res) => {
    res.send('Cars API is running');
});

// GET all cars
router.get('/cars', (req, res) => {
    res.json(cars);
});

// GET single car
router.get('/cars/:id', (req, res) => {
    const id = parseInt(req.params.id);

    const car = cars.find(c => c.id === id);

    if (!car) {
        return res.status(404).json({
            message: 'Car not found'
        });
    }

    res.json(car);
});

// POST new car
router.post('/cars', (req, res) => {

    const { make, model, price, year } = req.body;

    const newCar = {
        id: cars.length ? cars[cars.length - 1].id + 1 : 1,
        make,
        model,
        price,
        year
    };

    cars.push(newCar);

    res.status(201).json({
        message: 'Car created successfully',
        car: newCar
    });
});

// PUT update car
router.put('/cars/:id', (req, res) => {

    const id = parseInt(req.params.id);

    const car = cars.find(c => c.id === id);

    if (!car) {
        return res.status(404).json({
            message: 'Car not found'
        });
    }

    const { make, model, price, year } = req.body;

    car.make = make ?? car.make;
    car.model = model ?? car.model;
    car.price = price ?? car.price;
    car.year = year ?? car.year;

    res.json({
        message: 'Car updated successfully',
        car
    });
});

// DELETE car
router.delete('/cars/:id', (req, res) => {

    const id = parseInt(req.params.id);

    const index = cars.findIndex(c => c.id === id);

    if (index === -1) {
        return res.status(404).json({
            message: 'Car not found'
        });
    }

    const deleted = cars.splice(index, 1)[0];

    res.json({
        message: 'Car deleted successfully',
        car: deleted
    });
});

// Mount router
app.use('/api/v1', router);

// Start server
app.listen(port, () => {
    console.log(`Server running on http://localhost:${port}`);
});