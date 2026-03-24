import { useState, useEffect } from "react";
import RecipeCard from "../components/Recipecard";

function Home() {

const [recettes, setRecettes] = useState([]);
const [loading, setLoading] = useState(true);
const [erreur, setErreur] = useState(false);
const [recherche, setRecherche] = useState("");
const [favoris, setFavoris] = useState(() => {
    const sauvegarde = localStorage.getItem("favoris");
    return sauvegarde ? JSON.parse(sauvegarde) : [];
});

useEffect(() => {
    const fetchRecettes = async () => {
    try {
        const reponse = await fetch("https://www.themealdb.com/api/json/v1/1/search.php?s=");
        const data = await reponse.json();
        setRecettes(data.meals);}
    catch (err) {setErreur(true);}
    finally {setLoading(false);}
    };

    fetchRecettes();
}, []);

useEffect(() => {
    localStorage.setItem("favoris", JSON.stringify(favoris));
}, [favoris]);

const toggleFavori = (id) => {
    if (favoris.includes(id)) {
        setFavoris(favoris.filter((f) => f !== id));
    } 
    else {
        setFavoris([...favoris, id]);
    }
};

const recettesFiltrees = recettes
    ? recettes.filter((r) =>
        r.strMeal.toLowerCase().includes(recherche.toLowerCase())
)
    : [];

  // --- Affichage conditionnel ---
if (loading) return <p className="message">Chargement en cours...</p>;
if (erreur) return <p className="message erreur">❌ Service indisponible.</p>;

return (
    <div>
    <h1>Toutes les recettes</h1>
    <input
        type="text"
        placeholder="Rechercher une recette..."
        value={recherche}
        onChange={(e) => setRecherche(e.target.value)}
        className="input-recherche"/>
        {favoris.length > 0 && (
        <p className="favoris-info">⭐ {favoris.length} favori(s) sauvegardé(s)</p>)}
        <div className="grid">
        {recettesFiltrees.map((recette) => (
            <div key={recette.idMeal} className="card-wrapper">
            <RecipeCard recette={recette} />
            <button
                className={`btn-favori ${favoris.includes(recette.idMeal) ? "actif" : ""}`}
                onClick={() => toggleFavori(recette.idMeal)}
            >
                {favoris.includes(recette.idMeal) ? "⭐ Retiré" : "☆ Favori"}
            </button>
            </div>
        ))}
        </div>
    </div>
);
}

export default Home;

