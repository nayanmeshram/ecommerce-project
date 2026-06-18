import { useEffect, useState, useRef } from "react";
import API from "../services/api";

function AdminProducts() {
  const [products, setProducts] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const formRef = useRef();
  const titleRef = useRef();

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    price: "",
    image: "",
    category: "",
  });

  const fetchProducts = async () => {
    const res = await API.get("/products");

    setProducts(res.data);
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  console.log(products);
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const token = localStorage.getItem("token");

      if (editingId) {
        await API.put(`/products/update/${editingId}`, formData, {
          headers: {
            authorization: token,
          },
        });
        alert("Product Updated");
      } else {
        await API.post("/products/add", formData, {
          headers: {
            authorization: token,
          },
        });

        alert("Product Added");
        setEditingId(null);
      }

      setFormData({
        title: "",
        description: "",
        price: "",
        image: "",
        category: "",
      });

      fetchProducts();
    } catch (err) {
      console.log(err);

      alert("Failed");
    }
  };

  const deleteProduct = async (id) => {
    try {
      const token = localStorage.getItem("token");

      await API.delete(`/products/delete/${id}`, {
        headers: {
          authorization: token,
        },
      });

      fetchProducts();
    } catch (err) {
      alert("Delete Failed");
    }
  };

  const editProduct = (product) => {
    setEditingId(product.id);

    setFormData({
      title: product.title,
      description: product.description,
      price: product.price,
      image: product.image,
      category: product.category,
    });

    formRef.current.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });

    setTimeout(() => {
      titleRef.current?.focus();
    }, 300);
  };

  const uploadImage = async (file) => {
    const formData = new FormData();

    formData.append("image", file);

    const res = await API.post("/upload", formData);

    setFormData((prev) => ({
      ...prev,
      image: res.data.imageUrl,
    }));
  };
  return (
    <div className="p-10">
      <h1 className="text-4xl font-bold mb-10">Admin Products</h1>

      <form onSubmit={handleSubmit} ref={formRef} className="space-y-3 mb-10">
        <input
          ref={titleRef}
          name="title"
          placeholder="Title"
          value={formData.title}
          onChange={handleChange}
          className="border p-2 w-full"
        />

        <input
          name="price"
          placeholder="Price"
          value={formData.price}
          onChange={handleChange}
          className="border p-2 w-full"
        />

        <input
          name="category"
          placeholder="Category"
          value={formData.category}
          onChange={handleChange}
          className="border p-2 w-full"
        />

        <input
          type="file"
          onChange={(e) => uploadImage(e.target.files[0])}
          className="
          border
          p-2
          w-full
        "

        />

              {
        formData.image && (
          <img
            src={formData.image}
            alt="preview"
            className="h-32 mt-3"
          />
        )
      }

        <textarea
          name="description"
          placeholder="Description"
          value={formData.description}
          onChange={handleChange}
          className="
          border
          p-2
          w-full
        "
        />

        <button className=" bg-black text-white px-6 py-3 ">
          {editingId ? "Update Product" : "Add Product"}
        </button>
      </form>

      <div className="grid grid-cols-4 gap-6">
        {products.map((product) => (
          <div key={product.id} className="border p-4">
            <img src={product.image} className="h-40 w-full object-cover" />

            <h2>{product.title}</h2>

            <p> ₹ {product.price}</p>

            <button
              onClick={() => editProduct(product)}
              className="bg-blue-500 text-white px-4 py-2 mr-2 hover:bg-blue-600"
            >
              Edit
            </button>

            <button
              onClick={() => deleteProduct(product.id)}
              className="bg-red-500 text-white px-4 py-2 mt-2"
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default AdminProducts;
