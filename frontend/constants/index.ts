import { Platform } from "react-native";

export const API_URL =
  Platform.OS === "android"
    ? "http://192.168.1.7:3000"
    : "http://192.168.1.7:3000";

export const CLOUDINARY_CLOUD_NAME = "dc2xxt0zy";
export const CLOUDINARY_UPLOAD_PRESET = "images";
