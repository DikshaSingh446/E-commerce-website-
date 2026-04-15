import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Edit, Trash2, Package } from 'lucide-react';
import { 
  useGetProductsQuery, 
  useCreateProductMutation, 
  useDeleteProductMutation 
} from '../../redux/productSlice'; 
import Loader from '../../components/Loader';
import Message from '../../components/Message';
import { toast } from 'react-toastify';

const ProductListScreen = () => {
  const navigate = useNavigate();

  const { data: products, isLoading, error, refetch } = useGetProductsQuery();
  const [createProduct, { isLoading: loadingCreate }] = useCreateProductMutation();
  const [deleteProduct, { isLoading: loadingDelete }] = useDeleteProductMutation();

  // --- Handlers ---

  const deleteHandler = async (id) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      try {
        await deleteProduct(id).unwrap();
        toast.success('Product deleted successfully');
        refetch();
      } catch (err) {
        toast.error(err?.data?.message || err.error);
      }
    }
  };

  const createProductHandler = async () => {
    if (window.confirm('Create a new product?')) {
      try {
        // 1. Backend par dummy product create hoga
        const result = await createProduct().unwrap();
        
        // 2. Refresh the table
        refetch();

        // 3. 🚩 AUTO-REDIRECT: Naye product ki ID se seedha Edit page par
        // result._id wahi hai jo backend ne naye product ko di hai
        navigate(`/admin/product/${result._id}/edit`);
        
        toast.success('Product created! Please add details.');
      } catch (err) {
        toast.error(err?.data?.message || err.error);
      }
    }
  };

  return (
    <div className="max-w-7xl mx-auto p-6">
      {/* Header Section */}
      <div className="flex justify-between items-center mb-8 bg-white p-6 rounded-xl border shadow-sm">
        <div>
          <h1 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
            <Package className="text-orange-500" /> Products Inventory
          </h1>
          <p className="text-sm text-gray-500">Manage your store products and stock here.</p>
        </div>
        
        <button 
          onClick={createProductHandler}
          disabled={loadingCreate}
          className="bg-black text-white px-6 py-3 flex items-center gap-2 rounded-xl hover:bg-gray-800 transition disabled:bg-gray-400 shadow-md active:scale-95"
        >
          <Plus size={20} /> {loadingCreate ? 'Creating...' : 'Create New Product'}
        </button>
      </div>

      {/* Loading & Error States */}
      {(loadingDelete || loadingCreate) && <Loader />}
      
      {isLoading ? (
        <Loader />
      ) : error ? (
        <Message variant="danger">{error?.data?.message || error.error || 'Failed to load products'}</Message>
      ) : (
        <div className="overflow-hidden bg-white border border-gray-200 rounded-2xl shadow-sm">
          <table className="w-full text-left">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="p-4 text-xs font-bold text-gray-400 uppercase tracking-wider">ID</th>
                <th className="p-4 text-xs font-bold text-gray-400 uppercase tracking-wider">NAME</th>
                <th className="p-4 text-xs font-bold text-gray-400 uppercase tracking-wider">PRICE</th>
                <th className="p-4 text-xs font-bold text-gray-400 uppercase tracking-wider">CATEGORY</th>
                <th className="p-4 text-xs font-bold text-gray-400 uppercase tracking-wider text-center">ACTIONS</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {products && products.map((product) => (
                <tr key={product._id} className="hover:bg-orange-50/30 transition-colors">
                  <td className="p-4 text-xs text-gray-400 font-mono">...{product._id.slice(-6)}</td>
                  <td className="p-4 font-semibold text-gray-800">{product.name}</td>
                  <td className="p-4 font-bold text-green-600">${Number(product.price).toFixed(2)}</td>
                  <td className="p-4">
                    <span className="px-3 py-1 bg-gray-100 text-gray-600 rounded-full text-xs font-medium">
                      {product.category}
                    </span>
                  </td>
                  <td className="p-4">
                    <div className="flex justify-center gap-3">
                      <button 
                        onClick={() => navigate(`/admin/product/${product._id}/edit`)}
                        className="p-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition"
                        title="Edit Details"
                      >
                        <Edit size={18} />
                      </button>
                      <button 
                        onClick={() => deleteHandler(product._id)}
                        className="p-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition"
                        title="Remove Product"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          
          {products && products.length === 0 && (
            <div className="p-20 text-center flex flex-col items-center">
              <Package size={48} className="text-gray-200 mb-4" />
              <p className="text-gray-500 font-medium">No products found. Start by creating one!</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default ProductListScreen;