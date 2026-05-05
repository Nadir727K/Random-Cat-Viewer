const CatCard = ({ cat }) => {
  if (!cat) return null;

  const fallbackImg = "https://placekitten.com/400/300";

  // handle both cases: string OR object
  const imageUrl =
    typeof cat?.image === "string"
      ? cat.image
      : cat?.image?.url || fallbackImg;

  const name = cat?.name || "Unknown Breed";

  const handleImageError = (e) => {
    e.target.src = fallbackImg;
  };

  return (
    <div className="card">
      <img
        src={imageUrl}
        alt={name}
        onError={handleImageError}
      />

      <h2>{name}</h2>

      <p className="location">
        {cat?.origin || "Origin unknown"}
      </p>
    </div>
  );
};

export default CatCard;