import React, { Suspense } from 'react';
import Categories from './Categories';

const Leftsidebar = () => {
    return (
        <div>
           <Suspense fallback={"loadig cate....."}>
             <Categories></Categories>
           </Suspense>
        </div>
    );
};

export default Leftsidebar;