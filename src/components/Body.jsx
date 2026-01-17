import React, { useEffect } from 'react'
import RestaurantCard from './RestarantCard';
import resList from '../utils/mockData';
import { useState } from 'react';
const Body = () => {
    const [listOfRestaurants, setListOfRestaurants] = useState(resList);
    const [searchText, setSearchText] = useState(''); 

    const [filteredRestaurant, setFilteredRestaurant] = useState([]); 


    useEffect(()=>{
        fetchdata();
    },[])

    const fetchdata =()=>{
        setFilteredRestaurant(resList)
    }
    
    console.log(resList)

  return (
    <div>
       <div className="body">
            <div className="filter">
                <div className="search">
                    <input
                        type="text"
                        placeholder="Search a restaurant you want..."
                        className="searchBox"
                        value={searchText}
                        onChange={(e) => {
                        setSearchText(e.target.value);
                        }}
                    />

                    <button
            onClick={() => {
              // * Filter th restaurant cards and update the UI
              // * searchText
              console.log(searchText);

              const filteredRestaurant = listOfRestaurants.filter((res) =>
                res.data.name.toLowerCase().includes(searchText.toLowerCase())
              );

              setFilteredRestaurant(filteredRestaurant);
            }}
          >
            Search
          </button>   

          

                </div> 
                <button
                className="filter-btn"
                onClick={() => {
                    // * Filter logic
                    const filteredList = listOfRestaurants.filter(
                    (res) => res.data.avgRating > 4
                    );

                    setFilteredRestaurant(filteredList);
                    console.log(filteredList);
                }}
                >
                Top Rated Restaurants
                </button>
            </div>
       </div> 
      
      <div className="res-container">

        {filteredRestaurant.map((restaurant)=>(
            <RestaurantCard key={restaurant.data.id} resData={restaurant} />
        ))}

      </div>
    </div>
  )
}

export default Body
