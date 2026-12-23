import { demoApi } from "./demo-api";
import { firebaseApi } from "./firebase-api";
import type { Api } from "./types";

export const DEMO = process.env.NEXT_PUBLIC_DEMO_MODE === "1";
export const api: Api = DEMO ? demoApi : firebaseApi;
