import React, { useEffect, useState } from "react";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";

const Category = () => {
  const [categories, setCategories] = useState([]);
  const [newCategory, setNewCategory] = useState({ name: "", link: "" });
  const [editingCategory, setEditingCategory] = useState(null);
  const [loading, setLoading] = useState(false);

  const API_URL = "http://localhost:5000/api/categories";

  // ✅ Fetch categories
  const fetchCategories = async () => {
    try {
      setLoading(true);
      const res = await axios.get(API_URL);
      setCategories(res.data);
    } catch (err) {
      toast.error("❌ Failed to fetch categories");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const handleChange = (e) => {
    setNewCategory({ ...newCategory, [e.target.name]: e.target.value });
  };

  // ✅ Add / Update Category
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!newCategory.name || !newCategory.link) {
      toast.warning("⚠️ Please fill all fields");
      return;
    }

    try {
      setLoading(true);
      if (editingCategory) {
        await axios.put(`${API_URL}/${editingCategory._id}`, newCategory);
        toast.success("✅ Category updated!");
        setEditingCategory(null);
      } else {
        await axios.post(API_URL, newCategory);
        toast.success("✅ Category added!");
      }
      setNewCategory({ name: "", link: "" });
      fetchCategories();
    } catch (err) {
      toast.error("❌ Operation failed");
    } finally {
      setLoading(false);
    }
  };

  // ✅ Edit Category
  const handleEdit = (category) => {
    setEditingCategory(category);
    setNewCategory({ name: category.name, link: category.link });
  };

  // ✅ Delete Category
  const handleDelete = async (id) => {
    try {
      setLoading(true);
      await axios.delete(`${API_URL}/${id}`);
      toast.success("🗑️ Category deleted!");
      fetchCategories();
    } catch (err) {
      toast.error("❌ Failed to delete");
    } finally {
      setLoading(false);
    }
  };


  return (
    <div className="h-screen flex-1 overflow-y-auto flex flex-col bg-gradient-to-br from-blue-50 to-blue-100">

      {/* Header */}
      <h1 className="text-3xl md:text-4xl font-bold p-6 text-blue-700 text-center">
        Manage Categories
      </h1>

      {/* Content Scrollable Area */}
      <div className="px-8 md:px-10 pb-8">
        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="flex flex-col md:flex-row gap-4 mb-6 justify-center"
        >
          <input
            type="text"
            name="name"
            placeholder="Category Name"
            value={newCategory.name}
            onChange={handleChange}
            className="border px-4 py-2 rounded-lg w-full md:w-1/3 focus:outline-none focus:ring-2 focus:ring-blue-300"
          />
          <input
            type="text"
            name="link"
            placeholder="Category Link"
            value={newCategory.link}
            onChange={handleChange}
            className="border px-4 py-2 rounded-lg w-full md:w-1/3 focus:outline-none focus:ring-2 focus:ring-blue-300"
          />
          <button
            type="submit"
            className="bg-blue-500 text-white px-6 py-2 rounded-lg hover:bg-blue-600 transition"
            disabled={loading}
          >
            {editingCategory ? "Update" : "Add"}
          </button>
        </form>

        {/* Categories Table */}
        <div className="overflow-x-auto">
          <table className="w-full border-collapse rounded-xl overflow-hidden shadow-md">
            <thead className="sticky top-0 bg-blue-100 text-blue-700 z-10">
              <tr>
                <th className="border px-4 py-2">Name</th>
                <th className="border px-4 py-2">Link</th>
                <th className="border px-4 py-2">Actions</th>
              </tr>
            </thead>
            <tbody>
              {categories.map((cat) => (
                <tr
                  key={cat._id}
                  className="bg-white hover:bg-blue-50 transition"
                >
                  <td className="border px-4 py-2">{cat.name}</td>
                  <td className="border px-4 py-2">{cat.link}</td>
                  <td className="border px-4 py-2 flex gap-2 justify-center">
                    <button
                      onClick={() => handleEdit(cat)}
                      className="bg-yellow-500 text-white px-3 py-1 rounded-lg hover:bg-yellow-600 transition"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(cat._id)}
                      className="bg-red-500 text-white px-3 py-1 rounded-lg hover:bg-red-600 transition"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {loading && (
          <p className="mt-4 text-center text-blue-700">Loading...</p>
        )}
      </div>
    </div>
  );
};

export default Category;
