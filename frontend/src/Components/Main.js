import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from '../NavigationBar/Navbar';

const Main = () => {
  return (
    <>
      <Navbar />
      <Outlet /> {/* This renders child routes */}
    </>
  );
};

export default Main;
