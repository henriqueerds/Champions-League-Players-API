import { ClubModel } from "../models/club-model";
import fs from 'fs/promises';

const database = fs.readFile('./src/data/clubs.json', 'utf-8')

export const findAllClubs = async (): Promise<ClubModel[]> => {
    const clubsData = await database;
    return JSON.parse(clubsData);
}