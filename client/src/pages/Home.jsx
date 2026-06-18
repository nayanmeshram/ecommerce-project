import { useContext, useState, useEffect } from "react";

import API from "../services/api";
import { CartContext } from "../context/CartContext";

function Home() {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);

  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [sort, setSort] = useState("");

  const { addToCart } = useContext(CartContext);

  useEffect(() => {
    API.get("/products")
      .then((res) => {
        setProducts(res.data);
        setFilteredProducts(res.data);

        setLoading(false);
      })

      .catch((err) => {
        console.log(err);

        setLoading(false);
      });
  }, []);

  useEffect(() => {
    let result = [...products];

    // search
    if (search) {
      result = result.filter((product) =>
        product.title.toLowerCase().includes(search.toLowerCase()),
      );
    }

    // category
    if (category) {
      result = result.filter(
        (product) => product.category.toLowerCase() === category.toLowerCase(),
      );
    }

    // sort

    if (sort === "lowToHigh") {
      result.sort((a, b) => Number(a.price) - Number(b.price));
    }

    if (sort === "highToLow") {
      (a, b) => Number(b.price) - Number(a.price);
    }

    setFilteredProducts(result);
  }, [search, category, sort, products]);

if (loading) {
  return (
    <div className="p-10">
      <h1>Loading Products...</h1>
    </div>
  );
}

  return (
    <div className="p-10">
      <h1 className="text-3xl font-bold mb-10">All Products</h1>

      <input
        type="text"
        placeholder="Search Products"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="
            border
            p-2
            w-full
            mb-5  
          "
      />

      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        className="border p-2 mb-5 mr-3"
      >
        <option value="">All Categories</option>

        <option value="Shoes">Shoes</option>
        <option value="Mobile">Mobile</option>
        <option value="Clothing">Clothing</option>
        <option value="Watch">Watch</option>
      </select>

      <select
        value={sort}
        onChange={(e) => setSort(e.target.value)}
        className="border p-2 mb-5"
      >
        <option value="">Sort By Price</option>

        <option value="lowToHigh">Low To High</option>

        <option value="highToLow">High To Low</option>
      </select>

      {filteredProducts.length === 0 && (
        <h2 className="text-xl font-semibold">No Products Found</h2>
      )}
      <div
        className=" grid
        grid-cols-1
        sm:grid-cols-2
        lg:grid-cols-3
        xl:grid-cols-4
        gap-6"
      >
        {filteredProducts.map((product) => (
          <div key={product.id} className="border p-4 rounded-lg shadow-md">
            <img
              src={product.image}
              alt={product.title}
              className="w-full h-52 object-cover "
            />

            <h2 className="text-xl font-bold mt-3">{product.title}</h2>

            <p className="text-gray-500 mt-2">{product.description}</p>

            <h3 className="text-2xl font-bold mt-3">₹ {product.price}</h3>

            <button
              onClick={() => addToCart(product)}
              className="bg-black text-white px-5 py-2 rounded mt-4"
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Home;
