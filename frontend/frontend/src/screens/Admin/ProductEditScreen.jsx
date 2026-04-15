import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { 
  useGetProductDetailsQuery, 
  useUpdateProductMutation, 
  useUploadProductImageMutation 
} from '../../redux/productSlice'; // 🚩 Path theek kiya: productsApiSlice
import Loader from '../../components/Loader';
import Message from '../../components/Message';
import { toast } from 'react-toastify';
import { ArrowLeft, Upload, Save } from 'lucide-react';

const ProductEditScreen = () => {
  const { id: productId } = useParams();
  const navigate = useNavigate();

  // Form States
  const [name, setName] = useState('');
  const [price, setPrice] = useState(0);
  const [image, setImage] = useState('');
  const [brand, setBrand] = useState('');
  const [category, setCategory] = useState('');
  const [countInStock, setCountInStock] = useState(0);
  const [description, setDescription] = useState('');

  // Redux Hooks
  const { data: product, isLoading, error, refetch } = useGetProductDetailsQuery(productId);
  const [updateProduct, { isLoading: loadingUpdate }] = useUpdateProductMutation();
  const [uploadProductImage, { isLoading: loadingUpload }] = useUploadProductImageMutation();

  useEffect(() => {
    if (product) {
      setName(product.name);
      setPrice(product.price);
      setImage(product.image);
      setBrand(product.brand);
      setCategory(product.category);
      setCountInStock(product.countInStock);
      setDescription(product.description);
    }
  }, [product]);

  // Image Upload Logic
  const uploadFileHandler = async (e) => {
    const formData = new FormData();
    formData.append('image', e.target.files[0]);
    try {
      const res = await uploadProductImage(formData).unwrap();
      toast.success('Image uploaded successfully');
      setImage(res.image); 
    } catch (err) {
      toast.error(err?.data?.message || err.error);
    }
  };

  // Final Update Logic
  const submitHandler = async (e) => {
    e.preventDefault();
    try {
      await updateProduct({
        productId,
        name,
        price,
        image,
        brand,
        category,
        countInStock,
        description,
      }).unwrap();
      
      toast.success('Product updated successfully');
      refetch(); // Naya data load karne ke liye
      navigate('/admin/productlist');
    } catch (err) {
      toast.error(err?.data?.message || err.error);
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <Link to='/admin/productlist' className='flex items-center gap-2 text-gray-500 hover:text-black mb-6 transition font-medium'>
        <ArrowLeft size={18} /> Back to Products Inventory
      </Link>

      <div className="bg-white border rounded-3xl shadow-sm p-8">
        <h1 className="text-2xl font-bold mb-8 text-gray-800">Edit Product Information</h1>

        {loadingUpdate && <Loader />}
        
        {isLoading ? (
          <Loader />
        ) : error ? (
          <Message variant='danger'>{error?.data?.message || error.error}</Message>
        ) : (
          <form onSubmit={submitHandler} className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
              
              {/* Product Name */}
              <div className="md:col-span-2">
                <label className="block text-sm font-bold text-gray-700 mb-2">Product Name</label>
                <input 
                  type="text" 
                  value={name} 
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter product name"
                  className="w-full border border-gray-200 p-3 rounded-2xl outline-none focus:ring-2 focus:ring-black transition"
                />
              </div>

              {/* Price */}
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Price (USD)</label>
                <input 
                  type="number" 
                  value={price} 
                  onChange={(e) => setPrice(e.target.value)}
                  className="w-full border border-gray-200 p-3 rounded-2xl outline-none focus:ring-2 focus:ring-black"
                />
              </div>

              {/* Stock */}
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Count In Stock</label>
                <input 
                  type="number" 
                  value={countInStock} 
                  onChange={(e) => setCountInStock(e.target.value)}
                  className="w-full border border-gray-200 p-3 rounded-2xl outline-none focus:ring-2 focus:ring-black"
                />
              </div>

              {/* Image Upload Area */}
              <div className="md:col-span-2 bg-gray-50 p-6 rounded-3xl border border-gray-100">
                <label className="block text-sm font-bold text-gray-700 mb-3">Product Image Selection</label>
                <div className="flex flex-col gap-4">
                  <input 
                    type="text" 
                    value={image} 
                    readOnly
                    placeholder="No image uploaded yet"
                    className="w-full border border-gray-200 p-3 rounded-2xl bg-white text-gray-500 text-sm"
                  />
                  <div className="flex items-center gap-4">
                    <label className="flex items-center gap-2 px-6 py-3 bg-black text-white rounded-2xl cursor-pointer hover:bg-gray-800 transition shadow-sm font-semibold text-sm">
                      <Upload size={18} /> {loadingUpload ? 'Uploading...' : 'Choose File'}
                      <input type="file" className="hidden" onChange={uploadFileHandler} />
                    </label>
                    {image && <span className="text-sm text-green-600 font-bold flex items-center gap-1">✓ File ready</span>}
                  </div>
                </div>
              </div>

              {/* Brand */}
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Brand Name</label>
                <input 
                  type="text" 
                  value={brand} 
                  onChange={(e) => setBrand(e.target.value)}
                  className="w-full border border-gray-200 p-3 rounded-2xl outline-none focus:ring-2 focus:ring-black"
                />
              </div>

              {/* Category */}
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Category</label>
                <input 
                  type="text" 
                  value={category} 
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full border border-gray-200 p-3 rounded-2xl outline-none focus:ring-2 focus:ring-black"
                />
              </div>

              {/* Description */}
              <div className="md:col-span-2">
                <label className="block text-sm font-bold text-gray-700 mb-2">Description</label>
                <textarea 
                  rows="4" 
                  value={description} 
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full border border-gray-200 p-3 rounded-2xl outline-none focus:ring-2 focus:ring-black resize-none"
                ></textarea>
              </div>
            </div>

            <button 
              type="submit" 
              className="w-full bg-black text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-3 hover:bg-gray-800 transition shadow-xl active:scale-95"
            >
              <Save size={20} /> Save Product Changes
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export default ProductEditScreen;