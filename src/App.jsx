import { HashRouter, Route, Routes } from "react-router"
import Home from "./pages/Home"
import CommentSystem from "./pages/CommentSystem"
import CounterApp from "./pages/CounterApp"
import ProductList from "./pages/ProductList"
import ProfileCard from "./pages/ProfileCard"
import TodoListApp from "./pages/TodoListApp"
import WeatherApp from "./pages/WeatherApp"
import Navbar from "./layouts/NavBar"

function App() {
  const feature = [
    {
      path: "/",
      page: <Home/>,
      title: "Home page"
    },
    {
      path: "/comment-system",
      page: <CommentSystem/>,
      title: "Comment System"
    },
    {
      path: "/counter-app",
      page: <CounterApp/>,
      title: "Counter App"
    },
    {
      path: "/product-list",
      page: <ProductList/>,
      title: "Product List"
    },
    {
      path: "/profile-card",
      page: <ProfileCard/>,
      title: "Profile Card"
    },
    {
      path: "/todo-list-app",
      page: <TodoListApp/>,
      title: "Todo List App"
    },
    {
      path: "/weather-app",
      page: <WeatherApp/>,
      title: "Weather App"
    },
  ]

  return (
    <HashRouter className="container">
      <Navbar feature={feature}/>
      <Routes>
        {feature.map(value => (
          <Route path={value.path} element={value.page}></Route>
        ))}
      </Routes>
    </HashRouter>
  )
}

export default App
