import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";

function Detail() {
    const { id } = useParams(); 

const [recette, setRecette] = useState(null);
const [loading, setLoading] = useState(true);
const [erreur, setErreur] = useState(false);

useEffect(() => {
    const fetchDetail = async () => {
        try {
            const reponse = await fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`);
            const data = await reponse.json();
            setRecette(data.meals[0]);}
        catch (err) {
        setErreur(true);}
        finally {
        setLoading(false);}
    };

    fetchDetail();
}, [id]);

    if (loading) return <p className="message">Chargement en cours...</p>;
    if (erreur) return <p className="message erreur"> Service indisponible!!!!</p>;
    if (!recette) return <p className="message">Recette introuvable.</p>;

return (
    <div className="detail">
        <Link to="/" className="btn retour">← Retour</Link>
    <h1>{recette.strMeal}</h1>
        <p className="categorie"> {recette.strCategory} — {recette.strArea}</p>
        <img src={recette.strMealThumb} alt={recette.strMeal} className="detail-img" />
        <h2>Instructions</h2>
        <p className="instructions">{recette.strInstructions}</p>
        {recette.strYoutube && (
        <a href={recette.strYoutube} target="_blank" rel="noreferrer" className="btn">YouTube</a>
        )}
    </div>
);
}

export default Detail;