import React from 'react'
import { Outlet } from 'react-router-dom'
import HomeNavbar from '../NavigationBar/HomeNavbar'
import "../ComponentCSS/Home.css"
const Home = () => {
    return (
        <>
            <div className="Home">
                <HomeNavbar />
                <Outlet></Outlet>
            </div>
        </>
    )
}

export default Home