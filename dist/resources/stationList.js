"use strict";
// src/resources/stationList.ts
Object.defineProperty(exports, "__esModule", { value: true });
exports.getStationCode = getStationCode;
exports.searchStations = searchStations;
const stationMap = {
    delhi: "NDLS",
    newdelhi: "NDLS",
    ndls: "NDLS",
    mumbai: "BCT",
    bombay: "BCT",
    bct: "BCT",
    kolkata: "HWH",
    howrah: "HWH",
    hwh: "HWH",
    sealdah: "SDAH",
    sdah: "SDAH",
    chennai: "MAS",
    mas: "MAS",
    bangalore: "SBC",
    bengaluru: "SBC",
    sbc: "SBC",
    hyderabad: "HYB",
    hyb: "HYB",
    pune: "PUNE",
    punej: "PUNE",
    ahmedabad: "ADI",
    adi: "ADI",
    patna: "PNBE",
    pnbe: "PNBE",
};
const stations = [
    { name: "New Delhi", code: "NDLS" },
    { name: "Howrah Junction", code: "HWH" },
    { name: "Sealdah", code: "SDAH" },
    { name: "Mumbai Central", code: "BCT" },
    { name: "Chennai Central", code: "MAS" },
    { name: "Bangalore City", code: "SBC" },
    { name: "Hyderabad Deccan", code: "HYB" },
    { name: "Pune Junction", code: "PUNE" },
    { name: "Ahmedabad Junction", code: "ADI" },
    { name: "Patna Junction", code: "PNBE" },
];
function normalize(input) {
    return input.toLowerCase().replace(/\s+/g, "");
}
function getStationCode(input) {
    const key = normalize(input);
    return stationMap[key] || input.toUpperCase();
}
function searchStations(query) {
    const q = query.toLowerCase();
    return stations.filter((s) => s.name.toLowerCase().includes(q) ||
        s.code.toLowerCase().includes(q));
}
