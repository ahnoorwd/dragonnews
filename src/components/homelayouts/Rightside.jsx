import React from 'react';
import Sociallogin from './Sociallogin';
import FindUs from './FindUs';
import Queojne from './Queojne';
import Advertisement from './advertisement';

const Rightside = () => {
    return (
        <div className='space-y-6'>
           <Sociallogin></Sociallogin>
           <FindUs></FindUs>
           <Queojne></Queojne>
           <Advertisement></Advertisement>
        </div>
    );
};

export default Rightside;