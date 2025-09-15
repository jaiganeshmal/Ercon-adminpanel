import React, { useState, useEffect } from "react";
import axios from "axios";
import Heading from "../Components/Heading";
import { MdDelete } from "react-icons/md";
import { FaRegEdit } from "react-icons/fa";
import { RxCross1 } from "react-icons/rx";
import { toast } from "react-toastify";
import Loader from "../Components/Loader";

const API_URL = "http://localhost:5000/api/products";

const Product = () => {
  const [open, setOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [categories, setCategories] = useState([]);

  const [products, setProducts] = useState([]);
  const [formData, setFormData] = useState({
    image1: null,
    image2: null,
    title: "",
    description: "",
    category: "",
  });

  const [loading, setLoading] = useState(false); // overlay loader
  const [listLoading, setListLoading] = useState(true); // list loader

  useEffect(() => {
    fetchProducts();
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      const { data } = await axios.get("http://localhost:5000/api/categories");
      setCategories(data);
    } catch (err) {
      console.error(err);
      toast.error("Failed to fetch categories!");
    }
  };

  const fetchProducts = async () => {
    try {
      setListLoading(true);
      const { data } = await axios.get(API_URL);
      setProducts(data);
    } catch (err) {
      console.error(err);
      toast.error("Failed to fetch products!");
    } finally {
      setListLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (files) {
      setFormData({ ...formData, [name]: files[0] });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      const form = new FormData();
      if (formData.image1) form.append("image1", formData.image1);
      if (formData.image2) form.append("image2", formData.image2);
      form.append("title", formData.title);
      form.append("description", formData.description);
      form.append("category", formData.category);

      if (editingId) {
        await axios.put(`${API_URL}/${editingId}`, form, {
          headers: {
            "Content-Type": "multipart/form-data",
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        });
        toast.success("✏️ Product updated!");
      } else {
        await axios.post(API_URL, form, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        toast.success("✅ Product added!");
      }

      setOpen(false);
      setEditingId(null);
      setFormData({
        image1: null,
        image2: null,
        title: "",
        description: "",
        category: "",
      });
      fetchProducts();
    } catch (err) {
      console.error(err);
      toast.error("❌ Operation failed!");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      setLoading(true);
      await axios.delete(`${API_URL}/${id}`, {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      });
      toast.success("🗑️ Product deleted!");
      fetchProducts();
    } catch (err) {
      console.error(err);
      toast.error("❌ Failed to delete product!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="h-screen overflow-y-auto w-full md:p-10 p-6 bg-gradient-to-br from-blue-50 to-blue-100">
      <Heading text="Product" />

      {/* Overlay Loader for Submit/Delete */}
      {loading && <Loader text="Please wait..." overlay />}

      <div className="w-full flex justify-between items-center bg-blue-100 my-10 p-4 rounded-md shadow-md border border-blue-300 ">
        <h1 className="font-semibold text-xl text-blue-700">Add New Product</h1>
        <button
          onClick={() => setOpen(true)}
          className="bg-red-500 px-4 py-1 text-white font-bold rounded-md cursor-pointer hover:bg-red-600 transition"
        >
          Add New
        </button>
      </div>

      {/* Products List or Loader */}
      <div className="w-full space-y-4">
        {listLoading ? (
          <Loader text="Loading products..." /> // ✅ list loader
        ) : products.length > 0 ? (
          products.map((p) => (
            <div
              key={p._id}
              className="bg-white flex justify-between p-4 rounded-md shadow-md border border-blue-200"
            >
              <div className="flex gap-6 items-center">
                {p.image1 && (
                  <img
                    src={`http://localhost:5000/uploads/${p.image1}`}
                    alt="Product"
                    className="w-24 h-24 object-cover rounded-md border border-blue-300"
                  />
                )}
                {p.image2 && (
                  <img
                    src={`http://localhost:5000/uploads/${p.image2}`}
                    alt="Product"
                    className="w-24 h-24 object-cover rounded-md border border-blue-300"
                  />
                )}

                <div>
                  <h1 className="text-lg font-semibold text-blue-800">
                    {p.title}
                  </h1>
                  <p className="text-blue-600 text-sm max-w-xs line-clamp-3">
                    {p.description}
                  </p>
                  <span className="text-xs text-gray-500">{p.category}</span>
                </div>
              </div>

              <div className="flex items-center justify-center gap-4 px-4">
                <button
                  onClick={() => {
                    setEditingId(p._id);
                    setFormData({
                      title: p.title,
                      description: p.description,
                      category: p.category,
                      image1: null,
                      image2: null,
                    });
                    setOpen(true);
                  }}
                  className="text-blue-600 hover:text-blue-800 cursor-pointer transition-colors duration-200"
                >
                  <FaRegEdit className="size-7" />
                </button>

                <button
                  onClick={() => handleDelete(p._id)}
                  className="text-red-500 hover:text-red-700 cursor-pointer transition-colors duration-200"
                >
                  <MdDelete className="size-7" />
                </button>
              </div>
            </div>
          ))
        ) : (
          <p className="text-center text-gray-500">No products found</p>
        )}
      </div>

      {/* Modal Form */}
      {open && (
        <div className="absolute inset-0 bg-black/20 backdrop-blur-xs flex items-center justify-center z-50">
          <div className="bg-white w-full max-w-xl p-6 rounded-md shadow-lg relative border border-blue-300">
            <button
              onClick={() => setOpen(false)}
              className="absolute top-2 right-3 text-xl text-gray-600 hover:text-red-600 cursor-pointer"
            >
              <RxCross1 />
            </button>

            <h2 className="text-2xl font-bold text-blue-600 mb-4">
              {editingId ? "Edit Product" : "Add New Product"}
            </h2>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="flex gap-4">
                <div className="flex-1">
                  <label className="block font-medium text-sm mb-1 text-blue-700">
                    Image 1:
                  </label>
                  <input
                    type="file"
                    name="image1"
                    accept="image/*"
                    onChange={handleChange}
                    className="w-full border border-blue-300 p-2 rounded"
                    required={!editingId} // ✅ sirf add ke time required
                  />
                </div>

                <div className="flex-1">
                  <label className="block font-medium text-sm mb-1 text-blue-700">
                    Image 2:
                  </label>
                  <input
                    type="file"
                    name="image2"
                    accept="image/*"
                    onChange={handleChange}
                    className="w-full border border-blue-300 p-2 rounded"
                    required={!editingId} // ✅ update ke time optional
                  />
                </div>
              </div>

              <div>
                <label className="block font-medium text-sm mb-1 text-blue-700">
                  Title:
                </label>
                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  className="w-full border border-blue-300 p-2 rounded"
                  required
                />
              </div>

              <div>
                <label className="block font-medium text-sm mb-1 text-blue-700">
                  Description:
                </label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  rows={3}
                  className="w-full border border-blue-300 p-2 rounded resize-none"
                  required
                ></textarea>
              </div>

              <div>
                <label className="block font-medium text-sm mb-1 text-blue-700">
                  Category:
                </label>
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  className="w-full border border-blue-300 p-2 rounded"
                  required
                >
                  <option value="">Select Category</option>
                  {categories.map((cat) => (
                    <option key={cat._id} value={cat.name}>
                      {cat.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="text-right">
                <button
                  type="submit"
                  className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
                  disabled={loading}
                >
                  {editingId ? "Update" : "Submit"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Product;
