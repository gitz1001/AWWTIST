/**
 * AWWTIST — API Client
 * Axios wrapper for communicating with the backend via Next.js proxy.
 */

import axios from "axios";
import { GenerateRequest, GenerateResponse } from "./types";
import { API_URL } from "./constants";

const apiClient = axios.create({
  timeout: 120000, // 2 minutes — AI generation can be slow
  headers: {
    "Content-Type": "application/json",
  },
});

/**
 * Generate AI art from an image and style.
 * Calls the Next.js proxy route which forwards to FastAPI backend.
 */
export async function generateArt(
  request: GenerateRequest
): Promise<GenerateResponse> {
  const response = await apiClient.post<GenerateResponse>(API_URL, request);
  return response.data;
}

export default apiClient;
