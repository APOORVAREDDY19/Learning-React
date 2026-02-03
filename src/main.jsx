import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import "./index.css"
import { createBrowserRouter,RouterProvider } from 'react-router';
// import { RouterProvider } from 'react-router/dom';
import ProfilePage from './pages/ProfilePage.jsx';
import HomePage from './pages/HomePage.jsx';

const router = createBrowserRouter([
    {
        path:"/",
        element: <App />,
        children: [
            {
               index: true,
               element: <HomePage /> 
            }
            ,
            {
                path: "profile",
                element: <ProfilePage />
            }
        ]
    }
    ,
    {
        path:"/profile",
        element: <ProfilePage />
    }
]);

const rootDiv = document.getElementById("root");
createRoot(rootDiv).render(<RouterProvider router={router}/>)