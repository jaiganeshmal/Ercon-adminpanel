import React, { useState, useEffect, useContext } from "react";
import Heading from "../Components/Heading";
import { MdDelete } from "react-icons/md";
import { FaRegEdit } from "react-icons/fa";
import { RxCross1 } from "react-icons/rx";
import axios from "axios";
import { toast } from "react-toastify";
import { AuthContext } from "../context/AuthContext";
import Loader from "../Components/Loader"; // ✅ import loader

const Gallery = () => {
  const [open, setOpen] = useState(false);
  const [previewImage, setPreviewImage] = useState(null);
  const [formData, setFormData] = useState({ image: null });
  const [gallery, setGallery] = useState([]);
  const [editId, setEditId] = useState(null); 
  const { token } = useContext(AuthContext);

  const [loading, setLoading] = useState(false);       // ✅ overlay loader
  const [listLoading, setListLoading] = useState(true); // ✅ list loader

  // 🔹 Fetch gallery images
  const fetchGallery = async () => {
    try {
      setListLoading(true);
      const res = await axios.get("http://localhost:5000/api/gallery", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setGallery(res.data);
    } catch (err) {
      console.error(err);
      toast.error("Failed to fetch gallery images");
    } finally {
      setListLoading(false);
    }
  };

  useEffect(() => {
    fetchGallery();
  }, []);

  // 🔹 File input change
  const handleChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFormData({ image: file });
      setPreviewImage(URL.createObjectURL(file));
    }
  };

  // 🔹 Submit (Add or Update)
  const handleSubmit = async (e) => {
    e.preventDefault();

    const data = new FormData();
    data.append("image", formData.image);

    try {
      setLoading(true);
      if (editId) {
        await axios.put(`http://localhost:5000/api/gallery/${editId}`, data, {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "multipart/form-data",
          },
        });
        toast.success("Image updated successfully ✨");
      } else {
        await axios.post("http://localhost:5000/api/gallery", data, {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "multipart/form-data",
          },
        });
        toast.success("Image added successfully 🎉");
      }

      setOpen(false);
      setPreviewImage(null);
      setFormData({ image: null });
      setEditId(null);
      fetchGallery();
    } catch (err) {
      console.error(err);
      toast.error(editId ? "Failed to update image" : "Failed to add image");
    } finally {
      setLoading(false);
    }
  };

  // 🔹 Delete image
  const handleDelete = async (id) => {
    try {
      setLoading(true);
      await axios.delete(`http://localhost:5000/api/gallery/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      toast.success("Image deleted 🚮");
      fetchGallery();
    } catch (err) {
      console.error(err);
      toast.error("Failed to delete image");
    } finally {
      setLoading(false);
    }
  };

  // 🔹 Open edit modal
  const handleEdit = (img) => {
    setEditId(img._id);
    setPreviewImage(`http://localhost:5000/uploads/${img.image}`);
    setOpen(true);
  };

  return (
    <div className="h-screen overflow-y-auto w-full md:p-10 p-6 bg-gradient-to-br from-blue-50 to-blue-100">
      <Heading text="Gallery" />

      {/* Overlay Loader for Submit/Delete */}
      {loading && <Loader text="Please wait..." overlay />}

      {/* Add Button */}
      <div className="flex justify-between items-center bg-blue-100 my-10 p-4 rounded-md shadow-md border border-blue-300">
        <h1 className="font-semibold text-xl text-blue-700">Add / Update Gallery Image</h1>
        <button
          onClick={() => {
            setOpen(true);
            setEditId(null);
            setPreviewImage(null);
          }}
          className="bg-red-500 px-4 py-1 text-white font-bold rounded-md cursor-pointer hover:bg-red-600 transition"
        >
          Add New
        </button>
      </div>

      {/* Gallery Images List OR Loader */}
      <div className="space-y-4 max-w-3xl mx-auto">
        {listLoading ? (
          <Loader text="Loading gallery images..." />  // ✅ list ki jagah loader
        ) : gallery.length > 0 ? (
          gallery.map((img) => (
            <div
              key={img._id}
              className="bg-white rounded-md shadow-md p-4 flex justify-between items-center gap-4 border border-blue-200"
            >
              <div className="flex gap-6 items-center">
                <img
                  src={`http://localhost:5000/uploads/${img.image}`}
                  alt="Gallery"
                  className="w-28 h-24 object-cover rounded-md border border-blue-300"
                />
              </div>
              <div className="flex items-center justify-center gap-4 px-4">
                <button
                  onClick={() => handleEdit(img)}
                  className="text-blue-600 hover:text-blue-800 cursor-pointer transition-colors duration-200"
                >
                  <FaRegEdit className="size-7" />
                </button>
                <button
                  onClick={() => handleDelete(img._id)}
                  className="text-red-500 hover:text-red-700 cursor-pointer transition-colors duration-200"
                >
                  <MdDelete className="size-7" />
                </button>
              </div>
            </div>
          ))
        ) : (
          <p className="text-center text-gray-500">No images found</p>
        )}
      </div>

      {/* Modal Form */}
      {open && (
        <div className="absolute inset-0 bg-black/20 backdrop-blur-xs flex items-center justify-center z-50">
          <div className="bg-white w-full max-w-xl p-6 rounded-md shadow-lg relative border border-blue-300">
            <button
              onClick={() => {
                setOpen(false);
                setPreviewImage(null);
                setEditId(null);
              }}
              className="absolute top-2 right-3 text-xl text-gray-600 hover:text-red-600 cursor-pointer"
            >
              <RxCross1 />
            </button>
            <h2 className="text-2xl font-bold text-blue-600 mb-4">
              {editId ? "Update Gallery Image" : "Add New Gallery Image"}
            </h2>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="flex items-center gap-4">
                <label className="block font-medium text-sm text-blue-700">
                  Image:
                </label>
                <input
                  type="file"
                  name="image"
                  accept="image/*"
                  onChange={handleChange}
                  className="w-full border border-blue-300 p-2 rounded"
                  required={!editId}
                />
              </div>

              {previewImage && (
                <div className="flex justify-center mt-4">
                  <img
                    src={previewImage}
                    alt="Preview"
                    className="w-36 h-36 object-cover rounded border border-blue-300"
                  />
                </div>
              )}

              <div className="text-right">
                <button
                  type="submit"
                  className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
                  disabled={loading}
                >
                  {editId ? "Update" : "Submit"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Gallery;
