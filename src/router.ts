import {createBrowserRouter} from "react-router";
import {Home} from "./pages/home/home.tsx";

export const router = createBrowserRouter([
  {
    path: '/',
    children: [
      { index: true, Component: Home }
    ]
  }
])