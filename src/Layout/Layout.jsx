import React from 'react';
import { Outlet } from 'react-router';
import Navbar from '../Components/Navbar';
import Footer from '../Components/Footer';
import useTitle from '../hooks/useTitle'
const Layout = () => {
    useTitle("Home page")
    return (
        <div>
            <header>
              <Navbar></Navbar>
            </header>
            <main>
                <Outlet></Outlet>
            </main>
            <footer>
              <Footer></Footer>
            </footer>
        </div>
    );
};

export default Layout;