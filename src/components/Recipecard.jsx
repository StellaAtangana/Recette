import { Link } from "react-router-dom";

function RecipeCard({ recette }) {
    return (
    <div className="card">
        <img src={recette.strMealThumb} alt={recette.strMeal} />
        <div className="card-body">
        <h3>{recette.strMeal}</h3>
        <p className="card-category">{recette.strCategory}</p>
        <Link to={`/recette/${recette.idMeal}`} className="btn">
            Voir la recette
        </Link>
        </div>
    </div>
    );
}

export default RecipeCard;