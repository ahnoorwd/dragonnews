import { createBrowserRouter } from "react-router";
import Home from "../Pages/Home";
import Newhome from "../Pages/Newhome";
import About from "../Pages/About";
import Carrer from "../Pages/Carrer";
import Categorisnews from "../Pages/Categorisnews";

 export const router = createBrowserRouter([
  {
    path: "/",
    element:<Home></Home>,
    children:[
        {
            path:"/",
            Component:Newhome,
        },
        {
            path:"about",
            Component:About,
        },
        {
            path:"carrer",
            Component:Carrer,
        },
        {
            path:'/category/:id',
            element:<Categorisnews></Categorisnews>,
            loader:()=> fetch("/news.json"),
        }
    ]
  },
]);