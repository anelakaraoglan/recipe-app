import { useState } from 'react'
import "./style.css"


 const fakeData = [
    {
      id: 1,
      titel: "Spaghetti Bolonez",
      image: "https://www.themealdb.com/images/media/meals/sutysw1468247559.jpg",
      ingredients: ["300g spaghetti", "200g meat", "Tomato sauce"],
    },
    {
      id: 2,
      titel: "Chicken Salad",
      image: "https://www.themealdb.com/images/media/meals/ustsqw1468250014.jpg",
      ingredients: ["Chicken breast", "Lettuce", "Tomato"],
    },
  ];

const App = () => {

  const [recipes, setRecipes] = useState ([]);
  const [search, setSearch] = useState ('');

  const searchRecipes = () => {
    if (search.trim() === '') return;

    const result = search.trim().toLowerCase();

    const filteredrecipes = fakeData.filter((item) => 
    item.titel.toLowerCase().includes(result));

    setRecipes(filteredrecipes);
  
  }


  return (
    <div>
      <h1>Find Your Favorite Recipe</h1>
      <div>
        <input type="text" placeholder='Search recipe' value={search} onChange={(e)=>setSearch (e.target.value)} />
        <button onClick={searchRecipes}>Search</button>
      </div>

      <div>
        {recipes.map((recipe) => (
          <div key={recipe.id}>
            <h2>{recipe.titel}</h2>
            <img src={recipe.image} alt={recipe.titel} />
            <h3>Ingredients:</h3>
            <ul>
              {recipe.ingredients.map((ingredient, index) => (
                <li key={index}>{ingredient}</li>
              ))}
            </ul>
            </div>
        ))}

      </div>
    </div>
  )
}

export default App