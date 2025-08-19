
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import './App.css'
import First from './Pages/FirstPage/First';
import Home from './Pages/home/Home';
import Login from './Pages/loginForm/Login';
import Register from './Pages/registerform/Register';
import ProductForm from './Admin/addproduct';

const Router = createBrowserRouter([
  {
    path: "/",
    element: <First />,
    children: [ 
      {
        index: true,
        element: <Login />,
      },
      {
        path:"/register",
        element: <Register />,
      },
      {
        path:"/home",
        element: <Home />,
      },
      {
        path:"/admin/addproduct",
        element: <ProductForm />,
      },
      
    ],
  },
]);


function App() {

  return (
     <RouterProvider router={Router} />
  )
}

export default App
