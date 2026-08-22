import axios from "axios";

const API = axios.create({
  baseURL: "http://127.0.0.1:8000",
});

// Demands
export const getDemands = () => API.get("/demands/");
export const createDemand = (data) => API.post("/demands/", data);

// Resources
export const getResources = () => API.get("/resources/");
export const createResource = (data) => API.post("/resources/", data);

// Vehicles
export const getVehicles = () => API.get("/vehicles/");
export const createVehicle = (data) => API.post("/vehicles/", data);

// AI Disaster Report
export const ingestReport = (data) =>
  API.post("/ai/ingest-report", data);

// Allocations
export const allocateDemand = (demandId) =>
  API.post(`/allocate/${demandId}`);

export const getAllocations = () =>
  API.get("/allocate/");