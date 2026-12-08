import { useState } from 'react'
import { Routes, Route, Outlet, Link, useParams } from "react-router-dom";
import NotFoundPage from './components/NotFoundPage';
import Login from './components/Login';
import Dashboard from './components/Dashboard';

const products = [
  {
    id: 1,
    title: "Laptop",
  },
  {
    id: 2,
    title: "Mobile",
  },
];

function Home() {
  return (
    <div>
      <h1>Home</h1>
      <div>
        {
          products.map((p) => <section><Link to={`/product-page/${p.id}`}>{p.title}</Link></section>)
        }
      </div>
    </div>
  );
}

function ProductPage() {
  const { id } = useParams();

  const data = products.find((p) => p.id === Number(id));

  return (
    <div>
      <h1>Product Page</h1>
      {data ? <p>{data.title}</p> : "No Product Found"}
    </div>
  );
}

function Aboutus() {
  return <h1>Aboutus</h1>
}

function Navbar() {
  return (

    <>
      <ul>
        <Link to={"/"}>Home</Link>
        <br />
        <Link to={"/product-page"}>Product Page</Link>
        <br />
        <Link to={"/about-us"}>About us</Link>
        <br />
        <Link to={"/login-page"}>Login</Link>
      </ul>
      <Outlet />
    </>
  )
}

function App() {
  const [page, setPage] = useState("home")

  return (
    <Routes>

      <Route path="/" element={<Navbar />}>
        <Route path="/" element={<Home />} />
        <Route path="/product-page/:id" element={<ProductPage />} />
        <Route path="/about-us" element={<Aboutus />} />
        <Route path="/dashboard" element={<Dashboard />} />
      </Route>
      <Route path="/login-page" element={<Login />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>

  )
}

export default App
