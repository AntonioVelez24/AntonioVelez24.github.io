import { useEffect } from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import './App.css'
import Home from "./pages/Home.tsx";
import Project from "./pages/Project.tsx";
import MainNav from "./common/MainNav.tsx";
import MainFooter from "./common/MainFooter.tsx";
import Game6 from "./pages/Game6.tsx";
function ScrollToPage() {
    const { pathname, hash } = useLocation()

    useEffect(() => {
        if (hash) {
            document.getElementById(hash.slice(1))?.scrollIntoView()
        } else {
            window.scrollTo(0, 0)
        }
    }, [pathname, hash])

    return null
}

function App() {
    return (
        <>
            <BrowserRouter>
                <ScrollToPage />
                <MainNav />
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/proyectos/:slug" element={<Project />} />
                    <Route path="/game6" element={<Game6 />} />
                </Routes>
                <MainFooter />
            </BrowserRouter>

        </>
    );
}


export default App
