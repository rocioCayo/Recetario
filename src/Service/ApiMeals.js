import axios from "axios";
export const getAllCategories = async () => {
const response = await axios.get(
"https://www.themealdb.com/api/json/v1/1/categories.php"
);

return response. data. categories;
};

export const getByCategory = async (categoria) => {
try {
const response = await axios.get(
"https://www.themealdb.com/api/json/v1/1/filter.php?c=" + categoria
);

return response. data.meals;
} catch (error) {
console. log(error);
return [];
}
};

export const getDetails = async (idMeal) => {
try {
const response = await axios.get(
"https://www.themealdb.com/api/json/v1/1/lookup.php?i=" + idMeal

);

return response. data.meals [0];
} catch (error) {
console. log(error);
return null;
}
};

export const getRandom = async () => {
const response = await axios.get(
"https://www.themealdb.com/api/json/v1/1/random.php"
);

return response.data.meals [0];
};

export const getByLetter = async (letter) => {
const response = await axios.get(
"https://www.themealdb.com/api/json/v1/1/search.php?f=" + letter
);

return response.data.meals || [];
};