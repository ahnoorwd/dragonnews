import React, { use } from 'react';
import { NavLink } from 'react-router';
 const loadCategories = fetch("/categories.json")
    .then(res=>res.json())
const Categories = () => {
//    console.log(loadCategories);
   const categories = use(loadCategories)
    return (
        <div>
           <h3 className='font-bold text-center'>All Categories ({categories.length})</h3> 
          <div className='grid grid-cols-1 mt-4 gap-3 '>
            {
               categories.map(category=><NavLink to={`/category/${category.id}`} key={category.id} className={"btn bg-base-100 border-0 hover:bg-base-200 font-semibold text-gray-400"}>
                {category.name}
               </NavLink>) 
            }
          </div>
        </div>
    );
};

export default Categories;