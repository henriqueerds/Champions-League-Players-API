import { PlayerModel } from "../models/player-model";
import { StatisticsModel } from "../models/statistics-model";
const database: PlayerModel[] = [
    {
        id: 1,
        name: "Ronaldo",
        club: "Manchester United",
        nationality: "Portugal",
        position: "Forward",
        statistics: {
            Overall: 92,
            Pace: 87,
            Shooting: 93,
            Passing: 82,
            Dribbling: 88,
            Defending: 35,
            Physical: 78
        }
    },
    {
        id: 2,
        name: "Messi",
        club: "FC Barcelona",
        nationality: "Argentina",
        position: "Forward",
        statistics: {
            Overall: 93,
            Pace: 89,
            Shooting: 94,
            Passing: 90,
            Dribbling: 95,
            Defending: 38,
            Physical: 76
        }

    },
    {
        id: 3,
        name: "Neymar",
        club: "Paris Saint-Germain",
        nationality: "Brazil",
        position: "Forward",
        statistics: {
            Overall: 90,
            Pace: 92,
            Shooting: 89,
            Passing: 88,
            Dribbling: 94,
            Defending: 35,
            Physical: 75
        }
    },
    {
        id: 4,
        name: "Kylian Mbappé",
        club: "Paris Saint-Germain",
        nationality: "France",
        position: "Forward",
        statistics: {
            Overall: 92,
            Pace: 94,
            Shooting: 91,
            Passing: 87,
            Dribbling: 93,
            Defending: 35,
            Physical: 78
        }
    },
    {
        id: 5,
        name: "Kevin De Bruyne",
        club: "Manchester City",
        nationality: "Belgium",
        position: "Midfielder",
        statistics: {
            Overall: 91,
            Pace: 88,
            Shooting: 89,
            Passing: 94,
            Dribbling: 92,
            Defending: 85,
            Physical: 79
        }
    },
    {
        id: 6,
        name: "Lionel Messi",
        club: "FC Barcelona",
        nationality: "Argentina",
        position: "Forward",
        statistics: {
            Overall: 93,
            Pace: 89,
            Shooting: 94,
            Passing: 90,
            Dribbling: 95,
            Defending: 38,
            Physical: 76
        }
    },
    {
        id: 7,
        name: "Virgil van Dijk",
        club: "Liverpool",
        nationality: "Netherlands",
        position: "Defender",
        statistics: {
            Overall: 90,
            Pace: 85,
            Shooting: 75,
            Passing: 80,
            Dribbling: 82,
            Defending: 94,
            Physical: 92
        }
    },
    {
        id: 8,
        name: "Sergio Ramos",
        club: "Real Madrid",
        nationality: "Spain",
        position: "Defender",
        statistics: {
            Overall: 89,
            Pace: 80,
            Shooting: 70,
            Passing: 75,
            Dribbling: 78,
            Defending: 92,
            Physical: 88
        }
    },
    {
        id: 9,
        name: "Mohamed Salah",
        club: "Liverpool",
        nationality: "Egypt",
        position: "Forward",
        statistics: {
            Overall: 90,
            Pace: 92,
            Shooting: 89,
            Passing: 88,
            Dribbling: 94,
            Defending: 35,
            Physical: 75
        }
    },
    {
        id: 10,
        name: "Robert Lewandowski",
        club: "Bayern Munich",
        nationality: "Poland",
        position: "Forward",
        statistics: {
            Overall: 90,
            Pace: 85,
            Shooting: 94,
            Passing: 88,
            Dribbling: 92,
            Defending: 35,
            Physical: 78
        }
    }
];

export const findAllPlayers = async (): Promise<PlayerModel[]> => {
    return database;
}
export const findPlayerById = async (id: number): Promise<PlayerModel | undefined> => {
    return database.find((player) => player.id === id);
}

export const insertPlayer = async (player: PlayerModel) => {
    database.push(player);
};

export const deletePlayer = async (id: number) => {
    const index = database.findIndex((player) => player.id === id);
    if (index !== -1) {
        database.splice(index, 1);
    }
};

export const findAndModifyPlayer = async (id: number, statistics: StatisticsModel) => {
    const player = database.findIndex((player) => player.id === id);
    if (player !== -1) {
        database[player].statistics = statistics;  
    }
    return database[player];
};