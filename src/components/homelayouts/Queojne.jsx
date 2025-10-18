import React from 'react';
import swimming from '../../assets/swimming.png'
import playground from '../../assets/playground.png'
import classd from '../../assets/class.png'


const Queojne = () => {
    return (
        <div className='bg-base-200 p-2'>
            <h3 className='font-bold  mb-2'>Que June </h3>
            <div className='flex flex-col justify-center space-y-6 '>
           <img src={swimming} alt="" />
           <img src={playground} alt="" />
           <img src={classd} alt="" />
            </div>
        </div>
    );
};

export default Queojne;