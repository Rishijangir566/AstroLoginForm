import React, { useState, ChangeEvent, FormEvent } from "react";
import axios from "axios";
import en from "../../components/Envirement/en"; // apne path ke hisaab se import kare

interface ProductFormValues {
  name: string;
  category: string;
  discountPrice: string;
  description: string;
  slug: string;
  image: File | null;
}

const ProductForm: React.FC = () => {
  const [formData, setFormData] = useState<ProductFormValues>({
    name: "",
    category: "",
    discountPrice: "",
    description: "",
    slug: "",
    image: null,
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleImageChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setFormData((prev) => ({ ...prev, image: e.target.files![0] }));
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    console.log(formData)
    try {
      const data = new FormData();
      data.append("name", formData.name);
      data.append("category", formData.category);
      data.append("discountPrice", formData.discountPrice);
      data.append("description", formData.description);
      data.append("slug", formData.slug);
      if (formData.image) {
        data.append("image", formData.image);
      }

      // ✅ API POST request
      const res = await axios.post("/api/products", data, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      console.log("API Response:", res.data);
      alert(en.product.success);
    } catch (error) {
      console.error("Error:", error);
      alert(en.product.error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-lg mx-auto p-6 bg-white rounded-xl shadow-md">
      <h2 className="text-2xl font-bold mb-4 text-center">{en.product.title}</h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          name="name"
          placeholder={en.product.namePlaceholder}
          value={formData.name}
          onChange={handleChange}
          className="w-full border p-2 rounded"
          required
        />

        <input
          type="text"
          name="category"
          placeholder={en.product.categoryPlaceholder}
          value={formData.category}
          onChange={handleChange}
          className="w-full border p-2 rounded"
          required
        />

        <input
          type="number"
          name="discountPrice"
          placeholder={en.product.discountPricePlaceholder}
          value={formData.discountPrice}
          onChange={handleChange}
          className="w-full border p-2 rounded"
          required
        />

        <input
          type="text"
          name="slug"
          placeholder={en.product.slugPlaceholder}
          value={formData.slug}
          onChange={handleChange}
          className="w-full border p-2 rounded"
          required
        />

        <textarea
          name="description"
          placeholder={en.product.descriptionPlaceholder}
          value={formData.description}
          onChange={handleChange}
          className="w-full border p-2 rounded"
          rows={3}
          required
        />

        <input
          type="file"
          accept="image/*"
          onChange={handleImageChange}
          className="w-full border p-2 rounded"
        />

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-purple-500 text-white py-2 rounded hover:bg-purple-600 transition"
        >
          {loading ? en.product.creatingProduct : en.product.submit}
        </button>
      </form>
    </div>
  );
};

export default ProductForm;
