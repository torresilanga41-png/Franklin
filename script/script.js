//====== Boutique 100% js ======
// Recuperer le Boutique depuis le navigateur
let Boutique = JSON.parse(localStorage.getItem("Boutique")) || [];

// Ajouter un produit 
function AjouterBoutique(nom,prix){
  Boutique.push({nom: nom,prix: prix});
}