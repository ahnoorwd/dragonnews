import React, { useEffect, useState } from 'react';
import { useLoaderData, useParams } from 'react-router';
import NewsCard from '../components/NewsCard';

const Categorisnews = () => {
    const {id} = useParams();
    const data = useLoaderData();
    const [categoryNews,setCategorynews] = useState([])
    console.log(data);
    useEffect(()=>{

    if(id=="0"){
        setCategorynews(data);
        return
    }
   else if(id=="1"){
     const filterNews = data.filter(news=>news.others.is_today_pick==true)
     setCategorynews (filterNews);
   }
   else {
      const filterNews = data.filter(news=>news.category_id==id)
      console.log(filterNews);
      setCategorynews(filterNews)
   }
      
    },[data,id])
    return (
        <div>
            <h3 className='mb-2 font-semibold'>Total <span className='text-red-500'>{categoryNews.length}</span> News Found</h3>
            <div className='grid grid-cols-1 gap-5 '>
            {
                categoryNews.map(sinnglenews=><NewsCard  sinnglenews={sinnglenews} ></NewsCard>)
            }
            </div>
        </div>
    );
};

export default Categorisnews;