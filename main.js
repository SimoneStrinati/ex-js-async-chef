// async function getChefBirthday(id) {
//     const recipeResponse = await fetch(`https://dummyjson.com/recipes/${id}`);
//     const recipeData = await recipeResponse.json();
//     const chefResponse = await fetch(`https://dummyjson.com/users/${recipeData.userId}`);
//     const chefData = await chefResponse.json();
//     return chefData.birthDate;  
// }




// (async () => {
//   try {
//     const birthday = await getChefBirthday(1);
//     console.log("Data di nascita dello chef:", birthday);
//   } catch (error) {
//     console.error("Errore:", error.message);
//   } finally {
//     console.log("Operazione completata.");
//   }
// })();

// 🎯 Bonus 1
// Attualmente, se la prima richiesta non trova una ricetta, la seconda richiesta potrebbe comunque essere eseguita causando errori a cascata.

// Modifica getChefBirthday(id) per intercettare eventuali errori prima di fare la seconda richiesta.


async function getChefBirthday(id) {

    let recipeData;
    try {
        const recipeResponse = await fetch(`https://dummyjson.com/recipes/${151515}`);
        recipeData = await recipeResponse.json();
        console.log(recipeData)
    }
    catch (error) {
        console.error("Errore nella prima richiesta:", error.message);
        throw new Error(`Ricetta con ID ${id} non trovata`);
    }
    if (recipeData.message) {
        console.error("Dati della ricetta non validi o userId mancante");
        throw new Error(recipeData.message);
    }

    let chefData;

    try {
        const chefResponse = await fetch(`https://dummyjson.com/users/${recipeData.userId}`);
        chefData = await chefResponse.json();
    }
    catch (error) {
        console.error("Errore nella seconda richiesta:", error.message);
        throw new Error(`Chef con ID ${recipeData.userId} non trovato`);
    }
      if (chefData.message) {
            throw new Error(chefData.message);
        }
        return chefData.birthDate;
};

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