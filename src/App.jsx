import { useEffect, useState } from "react";

import { NavBarr } from "./Components/NavBarr";
import { RandomMeal } from "./Components/RandomMeal";
import { Categories } from "./Components/Categories";
import { MealList } from "./Components/MealList";
import { MealDetail } from "./Components/MealDetail";
import { theme } from './Theme/theme'
import {
  getAllCategories,
  getByCategory,
  getByLetter,
  getDetails,
  getRandom,
} from "./Service/ApiMeals";
import { ThemeProvider } from "@emotion/react";
import { createTheme, CssBaseline } from "@mui/material";

function App() {
  const [categories, setCategories] =
    useState([]);

  const [randomMeal, setRandomMeal] =
    useState(null);

  const [meals, setMeals] =
    useState([]);

  const [detailMeal, setDetailMeal] =
    useState(null);

  useEffect(() => {
    loadInitialData();
  }, []);

  const loadInitialData = async () => {
    const categoriesData =
      await getAllCategories();

    const randomData =
      await getRandom();

    const mealsData =
      await getByCategory("Beef");

    setCategories(categoriesData);
    setRandomMeal(randomData);
    setMeals(mealsData);

  };
  const handleCategory = async (category) => {
    const data = await getByCategory(category);

    setMeals(data);
    setDetailMeal(null);
  };
    const handleLetter = async (letter) => {
      const data = await getByLetter(letter);
      setMeals(data);
      setDetailMeal(null);

    };

    const handleDetail = async (id) => {
      const data = await getDetails(id);

      setDetailMeal(data);
    };

      const appTheme = createTheme(theme)

      return(
<>
      <ThemeProvider theme={appTheme}>
        <CssBaseline />
        <NavBarr onLetter={handleLetter} />

        <RandomMeal meal={randomMeal} />

        <Categories
          categories={categories}
          onSelectCategory={handleCategory}
        />

        <MealList
          meals={meals}
          onSelectMeal={handleDetail}
        />

        <MealDetail meal={detailMeal} />
      </ThemeProvider>
</>

);
};
export default App;
