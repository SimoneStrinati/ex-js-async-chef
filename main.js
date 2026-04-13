async function getChefBirthday(id) {
    const recipeResponse = await fetch(`https://dummyjson.com/recipes/${id}`);
    const recipeData = await recipeResponse.json();
    const chefResponse = await fetch(`https://dummyjson.com/users/${recipeData.userId}`);
    const chefData = await chefResponse.json();
    return chefData.birthDate;  
}




(async () => {
  try {
    const birthday = await getChefBirthday(1);
    console.log("Data di nascita dello chef:", birthday);
  } catch (error) {
    console.error("Errore:", error.message);
  } finally {
    console.log("Operazione completata.");
  }
})();