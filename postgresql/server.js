import express from "express";
import { db } from "../db/index.js";
import { cars } from "../db/schema.js";
import { eq } from "drizzle-orm";

const router = express.Router();


// GET all cars
router.get("/cars", async (req, res) => {
  try {
    const allCars = await db.select().from(cars);
    res.json(allCars);
  } catch (error) {
    console.error(error);
    res.status(500).json({
      error: "Failed to fetch cars",
    });
  }
});


// CREATE a new car
router.post("/cars", async (req, res) => {
  try {
    const { make, model, year, price } = req.body;

    if (!make || !model || !year || !price) {
      return res.status(400).json({
        error: "Please provide make, model, year, and price",
      });
    }

    const [newCar] = await db
      .insert(cars)
      .values({
        make,
        model,
        year,
        price,
      })
      .returning();

    res.status(201).json(newCar);
  } catch (error) {
    console.error(error);
    res.status(500).json({
      error: "Failed to create car",
    });
  }
});


// UPDATE a car
router.put("/cars/:id", async (req, res) => {
  try {
    const carId = parseInt(req.params.id);

    const { make, model, year, price } = req.body;

    const [updatedCar] = await db
      .update(cars)
      .set({
        make,
        model,
        year,
        price,
      })
      .where(eq(cars.id, carId))
      .returning();

    if (!updatedCar) {
      return res.status(404).json({
        error: "Car not found",
      });
    }

    res.json(updatedCar);
  } catch (error) {
    console.error(error);
    res.status(500).json({
      error: "Failed to update car",
    });
  }
});


// DELETE a car
router.delete("/cars/:id", async (req, res) => {
  try {
    const carId = parseInt(req.params.id);

    const [deletedCar] = await db
      .delete(cars)
      .where(eq(cars.id, carId))
      .returning();

    if (!deletedCar) {
      return res.status(404).json({
        error: "Car not found",
      });
    }

    res.json({
      message: "Car deleted successfully",
      deletedCar,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      error: "Failed to delete car",
    });
  }
});

export default router;