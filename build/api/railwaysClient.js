// api/railwaysClient.ts — Stage 1
import axios from "axios";
import dotenv from 'dotenv';
dotenv.config();
const host = process.env.RAPIDAPI_HOST;
export async function searchTrains(from, to, date) {
    try {
        const response = await axios.get(`https://${host}/api/v1/search`, {
            params: { from_station_code: from, to_station_code: to, date },
            headers: {
                "X-RapidAPI-Key": process.env.RAPIDAPI_KEY,
                "X-RapidAPI-Host": process.env.RAPIDAPI_HOST,
                'Content-Type': 'application/json'
            },
        });
        return response.data;
    }
    catch (err) {
        console.error(err.response?.data);
        throw err;
    }
}
export async function checkSeatAvailability(train_number, date, { class_code, from_station_code, quota, to_station_code }) {
    const options = {
        method: 'GET',
        url: `https://${host}/api/v1/checkSeatAvailability`,
        params: {
            classType: class_code,
            fromStationCode: from_station_code,
            quota: quota,
            toStationCode: to_station_code,
            trainNo: train_number,
            travelDate: date
        },
        headers: {
            'x-rapidapi-key': process.env.RAPIDAPI_KEY,
            'x-rapidapi-host': process.env.RAPIDAPI_HOST,
            'Content-Type': 'application/json'
        }
    };
    try {
        const response = await axios.request(options);
        console.error(response.data);
        return response.data;
    }
    catch (error) {
        console.error(error.response?.data);
        throw error;
    }
}
