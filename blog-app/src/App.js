import './App.css';
import React from 'react';
import Navbar from './Pages/Navbar';
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Home from './Pages/Home';
import About from './Pages/About';
import Recipes from './Pages/Recipes';
import StartHere from './Pages/StartHere';
import Community from './Components/Community';
import Profile from './Pages/Profile'; 
import RecipeDetail from './Pages/RecipeDetail';
import { useLocation } from 'react-router-dom';
import AdminDashboard from './Pages/Admin/AdminDashboard';
import ManageCategories from './Pages/Admin/ManageCategories';
import ManageRecipes from './Pages/Admin/ManageRecipes';
import Categories from './Pages/Categories';
import CategoryRecipes from './Pages/CategoryRecipes';
import Login from './Pages/Login';
import Register from './Pages/Register';
import RecipeList from './Pages/RecipeList';

const router = createBrowserRouter([
  {
    path: "/",
    element: (
      <>
        <Navbar />
        <Home />
      </>
    ),
  },
  {
    path: "/about",
    element: (
      <>
        <Navbar />
        <About />
      </>
    ),
  },
  {
    path: "/recipes",
    element: (
      <>
        <Navbar />
        <Recipes />
        <RecipeList/>
      </>
    ),
  },
{
  path: "/recipes/:id",
  element: (
    <>
      <Navbar />
      <RecipeDetail />
    </>
  )
},
  {
    path: "/starthere",
    element: (
      <>
        <Navbar />
        <StartHere />
      </>
    ),
  },
  {
    path: "/profile",
    element: (
      <>
        <Navbar />
        <Profile /> {/* ✅ new profile page */}
      </>
    ),
  },
//   {
//   path: "/community",
//   element: (
//     <>
//       <Navbar />
//       <Community />
//     </>
//   )
// },
{
  path: "/admin",
  element: (
    <>
     <AdminDashboard/>
    </>
  )
},
{
  path: "/admin/categories",
  element: (
    <>
     <ManageCategories />
    </>
  )
},
{
  path: "/login",
  element: (
    <>
    <Login/>
    </>
  )
},
{
  path: "/register",
  element: (
    <>
    <Register/>
    </>
  )
},
{
  path: "/admin/recipes",
  element: (
    <>
      <ManageRecipes/>
    </>
  )
},
{
  path: "/categories",
  element: (
    <>
      <Navbar />
      <Categories/>
    </>
  )
},
{
  path: "/categories/:id/recipes",
  element: (
    <>
      <Navbar />
      <CategoryRecipes/>
    </>
  )
},


]);

function App() {
  return (
    <div className="App">
      <RouterProvider router={router} />
    </div>
  );
}

export default App;

