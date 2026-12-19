import type { RouteObject } from "react-router-dom";
import { HomePage } from "./home/HomePage";

export const routes: RouteObject[] = [{ path: "/", element: <HomePage /> }];
