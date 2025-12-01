const express = require('express');
const camRoute = express.Router();
import { Request, Response } from 'express';
import moment from 'moment';
const database = require('../database/database').connection;

function getErrorMessage(error: unknown) {
    if (error instanceof Error) return error.message;
    return String(error);
}

//Get All Users
camRoute.get(
    '/camLogs',
    async (req: Request, res: Response) => {
        try {
            const logs = await database("cam_logs").select("*");
            return res.status(200).json(logs);
        } catch (err) {
            return res.status(400).send({ err: getErrorMessage(err) });
        }
    }
);

camRoute.get(
    '/camAlarms',
    async (req: Request, res: Response) => {
        try {
            const alarms = await database("cam_alarms").select("*");
            return res.status(200).json(alarms);
        } catch (err) {
            return res.status(400).send({ err: getErrorMessage(err) });
        }
    }
);

camRoute.post(
    '/carHistory',
    async (req: Request, res: Response) => {
        try {
            const { carPlate, date } = req.body;
            const carHistory = await database("cam_logs").select("*").where({ plate: carPlate }).where('enter_time', '>=', moment(date, 'YYYY-MM-DD').format('YYYY-MM-DDT00:00:00Z')).where('last_seen', '<', moment(date, 'YYYY-MM-DD').format('YYYY-MM-DDT23:59:59Z'));
            return res.status(200).json(carHistory);
        } catch (err) {
            return res.status(400).send({ err: getErrorMessage(err) });
        }
    }
);

camRoute.post(
    '/allCarsHistory',
    async (req: Request, res: Response) => {
        try {
            const { date } = req.body;
            const cars = await database('cars').select('car_plate');
            const allCarsHistory = Promise.all(
                cars.map(async (car: any) => {
                    return {
                        [car.car_plate]: await database("cam_logs").select("*").where({ plate: car.car_plate }).where('enter_time', '>=', moment(date, 'YYYY-MM-DD').format('YYYY-MM-DDT00:00:00Z')).where('last_seen', '<', moment(date, 'YYYY-MM-DD').format('YYYY-MM-DDT23:59:59Z'))
                    };
                })
            );
            return res.status(200).json(await allCarsHistory);
        } catch (err) {
            return res.status(400).send({ err: getErrorMessage(err) });
        }
    }
);

module.exports = camRoute;