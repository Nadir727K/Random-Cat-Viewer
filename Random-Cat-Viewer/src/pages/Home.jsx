import { useEffect, useState } from "react";
import { fetchCat } from "../services/api";
import CatCard from "../components/CatCard";

const Home = () => {
  const [cat, setCat] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadCat = async (signal) => {
  try {
    setLoading(true);
    setCat(null); // 🔥 clear previous data

    const data = await fetchCat(signal);
    setCat(data);
  } catch (err) {
    if (err.name !== "AbortError") {
      setError(err.message);
    }
  } finally {
    setLoading(false);
  }
};

  useEffect(() => {
    const controller = new AbortController();
    loadCat(controller.signal);
    return () => controller.abort();
  }, []);

  if (loading) return <p className="status">Loading cat...</p>;
  if (error) return <p className="status error">{error}</p>;

  return (
    <div className="container">
      <CatCard cat={cat} />

      <button className="btn" onClick={() => loadCat()}>
        Load New Cat 🐱
      </button>
    </div>
  );
};

export default Home;