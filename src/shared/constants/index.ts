import { generateRandomString } from "../helpers/generators";

export const FRONTEND_BASE_URL = "app";
export const APP_NAME = "App BE";

export const userProfilePictureUrlKey = (filename: string) =>
    `users/${generateRandomString(10)}-${filename}-${Date.now()}`;

export const todoImageUrlKey = (userId: string, filename: string) =>
    `todos/${userId}/${generateRandomString(10)}-${filename}-${Date.now()}`;
