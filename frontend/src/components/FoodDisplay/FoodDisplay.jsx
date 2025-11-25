import React, { useContext } from "react";
import "./FoodDisplay.css";
import { StoreContext } from "../../context/StoreContext";
import FoodItem from "../FoodItem/FoodItem";
let food = ["https://images.pexels.com/photos/2474661/pexels-photo-2474661.jpeg?cs=srgb&dl=pexels-marvin-ozz-1297854-2474661.jpg&fm=jpg","https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEg-GLpYhYUF3grKYw8pmdAwZZ8JoFv2ut_7AAXKAoxywC_v5Nc-dVYT2PnJiBKf633BmfEFSpNLObaCJnWqqtSxaAZQ7Aq-YcSTss0IcDyTRW2FR-0Tj4sIr2SaXGxtl5KLVmbk-hh_Uio/s1600/0.91.jpg","https://madscookhouse.com/wp-content/uploads/2021/02/Chicken-Kathi-Roll-500x375.jpg","https://c.ndtvimg.com/2023-06/6ktd2meo_paneer-roll_625x300_19_June_23.jpg","https://www.spiceupthecurry.com/wp-content/uploads/2020/08/gulab-jamun-recipe-2.jpg","https://justbakedcake.com/wp-content/uploads/2020/09/Chocochip-pastry.jpg","https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEg-GLpYhYUF3grKYw8pmdAwZZ8JoFv2ut_7AAXKAoxywC_v5Nc-dVYT2PnJiBKf633BmfEFSpNLObaCJnWqqtSxaAZQ7Aq-YcSTss0IcDyTRW2FR-0Tj4sIr2SaXGxtl5KLVmbk-hh_Uio/s1600/0.91.jpg","https://madscookhouse.com/wp-content/uploads/2021/02/Chicken-Kathi-Roll-500x375.jpg","https://cdn2.foodviva.com/static-content/food-images/tea-recipes/milk-tea-recipe/milk-tea-recipe.jpg","https://www.spiceupthecurry.com/wp-content/uploads/2020/08/gulab-jamun-recipe-2.jpg"];
const FoodDisplay = ({ category }) => {
  const { food_list } = useContext(StoreContext);
  return (
    <div className="food-display" id="food-display">
      <h2>Top dishes near you</h2>
      <div className="food-display-list">
        {food_list.map((item, index) => {
          if ((category === "All" || category === item.category))
            return (
              <FoodItem
                key={index}
                id={item._id}
                name={item.name}
                description={item.description}
                price={item.price}
                image={food[index]}
              />
              
            );
            {console.log(index)}
        })}
      </div>
    </div>
  );
};

export default FoodDisplay;
