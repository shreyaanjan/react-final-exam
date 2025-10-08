import { BrowserRouter, Route, Routes } from "react-router-dom"
import ManageMovies from "./pages/ManageMovies"
import Movies from "./pages/Movies"
import Header from "./components/Header"
import SignUp from "./pages/SignUp"

const App = () => {
    return (
        <BrowserRouter>
        <Header />
            <Routes>
                <Route path="/" element={<Movies />} />
                <Route path="/add-movies" element={<ManageMovies />} />
                <Route path="/edit-movies/:id" element={<ManageMovies />} />
                <Route path="/sign-up" element={<SignUp />} />
            </Routes>
        </BrowserRouter>
    )
}

export default App