import "./PokemonItem.css";
import { colors } from "../../data/colors";

function PokemonItem({ pokemon }) {
  return (
    <div className="pokemon-card" style={{ backgroundColor: pokemon.color }}>
        <img src={pokemon.imageUrl} alt={pokemon.name} width={250} />
        <h1>{pokemon.name}</h1>
        <p className="description">{pokemon.description}</p>
        <div className="types-container">
            {pokemon.types.map((item, index) => (
                <span
                key={index}
                className="type-badge"
                style={{ backgroundColor: colors[item.toLowerCase()] }}
                >
                {item}
                </span>
            ))}
        </div>
    </div>
  );
}

export default PokemonItem;