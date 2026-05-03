// api/railwaysClient.ts — Stage 1
import axios from "axios";
import { SearchTrainsResponse } from "../types";
import { PNRResponse } from "../types";
import { LiveStatusResponse } from "../types";
import { FareResponse } from "../types/index";

const BASE_URL = "https://irctc1.p.rapidapi.com";

export async function searchTrains(
  from: string,
  to: string,
  date: string
) {
  try {
    const response = await axios.get<SearchTrainsResponse>(
      'https://irctc1.p.rapidapi.com/api/v3/trainBetweenStations',
      {
        params: {
          fromStationCode: from,
          toStationCode: to,
          dateOfJourney: date,
        },
        headers: {
          "X-RapidAPI-Key": "256e303a96msha3cb31ee780b15cp12ad2fjsndb0d3d25fb8c",
          "X-RapidAPI-Host": "irctc1.p.rapidapi.com",
        },
      }
    );

    return response.data;
  } catch (err: any) {
    console.error("Search API Error:", err.response?.data);
    throw err;
  }
}

import { SeatAvailabilityResponse } from "../types/index.js";

export async function checkSeatAvailability(
  train_number: string,
  date: string,
  {
    class_code,
    from_station_code,
    quota,
    to_station_code,
  }: {
    class_code: string;
    from_station_code: string;
    quota: string;
    to_station_code: string;
  }
): Promise<SeatAvailabilityResponse> {
  try {
    const response = await axios.get<SeatAvailabilityResponse>(
      "https://irctc1.p.rapidapi.com/api/v1/checkSeatAvailability",
      {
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
      }
    );

    return response.data;
  } catch (error: any) {
    console.error("Seat API Error:", error.response?.data);
    throw error;
  }
}

export async function searchStation(query: string) {
  try {
    const response = await axios.get("https://irctc1.p.rapidapi.com/api/v1/searchStation", {
      params: { query: query },
      headers: {
        "X-RapidAPI-Key": "256e303a96msha3cb31ee780b15cp12ad2fjsndb0d3d25fb8c",
        "X-RapidAPI-Host": "irctc1.p.rapidapi.com",
        'Content-Type': 'application/json'
      },
    });
    return response.data;
  } catch (err: any) {
    console.error("Search API Error:", err.response?.data);
    throw err;
  }

}

export async function checkPnrStatus(pnr_number: string): Promise<PNRResponse> {
  try {
    const response = await axios.get<PNRResponse>("https://irctc1.p.rapidapi.com/api/v3/getPNRStatus",
      {
        params: { pnrNumber: pnr_number },
        headers: {
          "X-RapidAPI-Key": "256e303a96msha3cb31ee780b15cp12ad2fjsndb0d3d25fb8c",
          "X-RapidAPI-Host": "irctc1.p.rapidapi.com",
          'Content-Type': 'application/json'
        },
      }
    );

    return response.data;

  } catch (error: any) {
    console.error("PNR API Error:", error.response?.data);
    throw error;
  }
}

export async function getLiveStatus(
  train_number: string,
  start_day: string
): Promise<LiveStatusResponse> {
  try {
    const response = await axios.get<LiveStatusResponse>(
      "https://irctc1.p.rapidapi.com/api/v1/liveTrainStatus",
      {
        params: {
          trainNo: train_number,
          startDay: start_day,
        },
        headers: {
          "X-RapidAPI-Key": "256e303a96msha3cb31ee780b15cp12ad2fjsndb0d3d25fb8c",
          "X-RapidAPI-Host": "irctc1.p.rapidapi.com",
          'Content-Type': 'application/json'
        },
      })
    return response.data;
  } catch (error: any) {
    console.error("Live Status API Error:", error.response?.data);
    throw error;
  }

}


export async function getFare(
  train_number: string,
  from_station_code: string,
  to_station_code: string
): Promise<FareResponse> {
  try {
    const response = await axios.get<FareResponse>(
      "https://irctc1.p.rapidapi.com/api/v2/getFare",
      {
        params: {
          trainNo: train_number,
          fromStationCode: from_station_code,
          toStationCode: to_station_code, // ✅ FIXED
        },
        headers: {
          "X-RapidAPI-Key": process.env.RAPIDAPI_KEY,
          "X-RapidAPI-Host": process.env.RAPIDAPI_HOST,
        },
      }
    );

    return response.data;
  } catch (error: any) {
    console.error("Fare API Error:", error.response?.data);
    throw error;
  }
}