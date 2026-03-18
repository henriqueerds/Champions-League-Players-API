import { Request, Response } from 'express';
import * as service from '../services/players-service';
import { noContent } from '../utils/http-helper';
import { StatisticsModel } from '../models/statistics-model';

export const getPlayer = async (req: Request, res: Response) => {
        const httpResponse = await service.getPlayerService();
        
        res.status(httpResponse.statusCode).json(httpResponse.body);
};

export const getPlayerById = async (req: Request, res: Response) => {
    const { id } = req.params;
    const httpResponse = await service.getPlayerByIdService(Number(id));

    res.status(httpResponse.statusCode).json(httpResponse.body);
};

export const postPlayer = async (req: Request, res: Response) => {
    const bodyvalues = req.body;
    const httpResponse = await service.createPlayerService(bodyvalues);

    if (httpResponse) {
        return res.status(httpResponse.statusCode).json(httpResponse.body);
    } else {
        const response = await noContent();
        return res.status(response.statusCode).json(response.body);
    }
};

export const deletePlayer = async (req: Request, res: Response) => {
    const { id } = req.params;
    const httpResponse = await service.deletePlayerService(Number(id));

    res.status(httpResponse.statusCode).json(httpResponse.body);
}
export const updatePlayer = async(req: Request, res: Response) => {
    const { id } = req.params;
    const bodyvalues: StatisticsModel = req.body;
    const httpResponse = await service.updatePlayerService(Number(id), bodyvalues);  
    res.status(httpResponse.statusCode).json(httpResponse.body);  
}

