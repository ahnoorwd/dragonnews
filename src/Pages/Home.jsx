import React from 'react';
import { Outlet } from 'react-router';
import Header from '../components/Header';
import Marque from '../components/Marque';
import Navbar from '../components/Navbar';
import Leftsidebar from '../components/homelayouts/Leftsidebar';
import Rightside from '../components/homelayouts/Rightside';

const Home = () => {
    return (
        <div>
             <header>
                <Header></Header>
                <section className='w-11/12 mx-auto mt-8'>
                    <Marque></Marque>
                </section>
             </header>
             <nav className='w-11/12 mx-auto mt-8'>
                <Navbar></Navbar>
             </nav>
             <main className='w-11/12 mx-auto my-6 grid grid-cols-12 gap-6 '>
                <section className='left-aside col-span-3'>
                <aside className='sticky top-0 h-fit'>
                    <Leftsidebar></Leftsidebar>
                </aside>
                </section>
                <section className='col-span-6'>
                    <Outlet></Outlet>
                </section>
                <section className='right-aside col-span-3'>
                    <aside className='sticky top-0 h-fit'>
                        <Rightside></Rightside>
                    </aside>
                </section>
             </main>
        </div>
    );
};

export default Home;