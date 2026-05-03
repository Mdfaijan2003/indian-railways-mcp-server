"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.searchTrains = searchTrains;
exports.checkSeatAvailability = checkSeatAvailability;
exports.searchStation = searchStation;
exports.checkPnrStatus = checkPnrStatus;
exports.getLiveStatus = getLiveStatus;
exports.getFare = getFare;
// api/railwaysClient.ts — Stage 1
const axios_1 = __importDefault(require("axios"));
const BASE_URL = "https://irctc1.p.rapidapi.com";
async function searchTrains(from, to, date) {
    try {
        const response = await axios_1.default.get('https://irctc1.p.rapidapi.com/api/v3/trainBetweenStations', {
            params: {
                fromStationCode: from,
                toStationCode: to,
                dateOfJourney: date,
            },
            headers: {
                "X-RapidAPI-Key": "256e303a96msha3cb31ee780b15cp12ad2fjsndb0d3d25fb8c",
                "X-RapidAPI-Host": "irctc1.p.rapidapi.com",
            },
        });
        return response.data;
    }
    catch (err) {
        console.error("Search API Error:", err.response?.data);
        throw err;
    }
}
async function checkSeatAvailability(train_number, date, { class_code, from_station_code, quota, to_station_code, }) {
    try {
        const response = await axios_1.default.get("https://irctc1.p.rapidapi.com/api/v1/checkSeatAvailability", {
            params: {
                trainNo: train_number,
                travelDate: date,
                classType: class_code,
                fromStationCode: from_station_code,
                toStationCode: to_station_code,
                quota,
            },
            headers: {
                "X-RapidAPI-Key": "256e303a96msha3cb31ee780b15cp12ad2fjsndb0d3d25fb8c",
                "X-RapidAPI-Host": "irctc1.p.rapidapi.com",
                'Content-Type': 'application/json'
            },
        });
        return response.data;
    }
    catch (error) {
        console.error("Seat API Error:", error.response?.data);
        throw error;
    }
}
async function searchStation(query) {
    try {
        const response = await axios_1.default.get("https://irctc1.p.rapidapi.com/api/v1/searchStation", {
            params: { query: query },
            headers: {
                "X-RapidAPI-Key": "256e303a96msha3cb31ee780b15cp12ad2fjsndb0d3d25fb8c",
                "X-RapidAPI-Host": "irctc1.p.rapidapi.com",
                'Content-Type': 'application/json'
            },
        });
        return response.data;
    }
    catch (err) {
        console.error("Search API Error:", err.response?.data);
        throw err;
    }
}
async function checkPnrStatus(pnr_number) {
    try {
        const response = await axios_1.default.get("https://irctc1.p.rapidapi.com/api/v3/getPNRStatus", {
            params: { pnrNumber: pnr_number },
            headers: {
                "X-RapidAPI-Key": "256e303a96msha3cb31ee780b15cp12ad2fjsndb0d3d25fb8c",
                "X-RapidAPI-Host": "irctc1.p.rapidapi.com",
                'Content-Type': 'application/json'
            },
        });
        return response.data;
    }
    catch (error) {
        console.error("PNR API Error:", error.response?.data);
        throw error;
    }
}
async function getLiveStatus(train_number, start_day) {
    try {
        const response = await axios_1.default.get("https://irctc1.p.rapidapi.com/api/v1/liveTrainStatus", {
            params: {
                trainNo: train_number,
                startDay: start_day,
            },
            headers: {
                "X-RapidAPI-Key": "256e303a96msha3cb31ee780b15cp12ad2fjsndb0d3d25fb8c",
                "X-RapidAPI-Host": "irctc1.p.rapidapi.com",
                'Content-Type': 'application/json'
            },
        });
        return response.data;
    }
    catch (error) {
        console.error("Live Status API Error:", error.response?.data);
        throw error;
    }
}
async function getFare(train_number, from_station_code, to_station_code) {
    try {
        const response = await axios_1.default.get("https://irctc1.p.rapidapi.com/api/v2/getFare", {
            params: {
                trainNo: train_number,
                fromStationCode: from_station_code,
                toStationCode: to_station_code, // ✅ FIXED
            },
            headers: {
                "X-RapidAPI-Key": process.env.RAPIDAPI_KEY,
                "X-RapidAPI-Host": process.env.RAPIDAPI_HOST,
            },
        });
        return response.data;
    }
    catch (error) {
        console.error("Fare API Error:", error.response?.data);
        throw error;
    }
}
