import React, { useEffect, useState } from 'react';
import api from '../api';

export default function ItemsTable({ user }) {
  const [items, setItems] = useState([]);
  const [newItem, setNewItem] = useState({ name: '', stock: '', price: '' });
  const [editingItemId, setEditingItemId] = useState(null);
  const [editingItem, setEditingItem] = useState({ name: '', stock: '', price: '' });

  // Ambil semua item
  const fetchItems = async () => {
    try {
      const data = await api.getItems();
      setItems(data.data);
    } catch (err) {
      console.error(err);
      alert('Gagal mengambil data items');
    }
  };

  useEffect(() => {
    fetchItems();
  }, []);

  // CREATE ITEM
  const handleCreate = async () => {
    try {
      if (!newItem.name || !newItem.stock || !newItem.price) return;

      await api.createItem({
        name: newItem.name,
        stock: parseInt(newItem.stock),
        price: parseFloat(newItem.price),
      });

      setNewItem({ name: '', stock: '', price: '' });
      fetchItems();
    } catch (err) {
      console.error(err);
      alert('Gagal membuat item');
    }
  };

  // DELETE ITEM
  const handleDelete = async (id) => {
    try {
      await api.deleteItem(id);
      fetchItems();
    } catch (err) {
      console.error(err);
      alert('Gagal menghapus item');
    }
  };

  // EDIT ITEM
  const startEditing = (item) => {
    setEditingItemId(item.id);
    setEditingItem({
      name: item.name,
      stock: item.stock,
      price: item.price,
    });
  };

  const cancelEditing = () => {
    setEditingItemId(null);
    setEditingItem({ name: '', stock: '', price: '' });
  };

  const handleUpdate = async () => {
    try {
      await api.updateItem(editingItemId, {
        name: editingItem.name,
        stock: parseInt(editingItem.stock),
        price: parseFloat(editingItem.price),
      });
      cancelEditing();
      fetchItems();
    } catch (err) {
      console.error(err);
      alert('Gagal mengupdate item');
    }
  };

  return (
    <div className="p-4 max-w-4xl mx-auto">
      {user.role === 'admin' && (
        <div className="mb-6 p-4 bg-white rounded shadow">
          <h3 className="text-lg font-bold mb-2">Create New Item</h3>
          <div className="flex gap-2 flex-wrap">
            <input
              placeholder="Name"
              value={newItem.name}
              onChange={(e) => setNewItem({ ...newItem, name: e.target.value })}
              className="border border-gray-300 rounded px-2 py-1 flex-1"
            />
            <input
              type="number"
              placeholder="Stock"
              value={newItem.stock}
              onChange={(e) => setNewItem({ ...newItem, stock: e.target.value })}
              className="border border-gray-300 rounded px-2 py-1 w-24"
            />
            <input
              type="number"
              placeholder="Price"
              value={newItem.price}
              onChange={(e) => setNewItem({ ...newItem, price: e.target.value })}
              className="border border-gray-300 rounded px-2 py-1 w-24"
            />
            <button
              onClick={handleCreate}
              className="bg-blue-500 text-white px-4 py-1 rounded hover:bg-blue-600 transition"
            >
              Create
            </button>
          </div>
        </div>
      )}

      <div className="overflow-x-auto">
        <table className="min-w-full bg-white border border-gray-200 rounded shadow">
          <thead>
            <tr className="bg-gray-100">
              <th className="px-4 py-2 border">ID</th>
              <th className="px-4 py-2 border">Name</th>
              <th className="px-4 py-2 border">Stock</th>
              <th className="px-4 py-2 border">Price</th>
              {user.role === 'admin' && <th className="px-4 py-2 border">Actions</th>}
            </tr>
          </thead>
          <tbody>
            {items.map((item) => (
              <tr key={item.id} className="text-center">
                <td className="px-4 py-2 border">{item.id}</td>

                {editingItemId === item.id ? (
                  <>
                    <td className="px-2 py-1 border">
                      <input
                        value={editingItem.name}
                        onChange={(e) =>
                          setEditingItem({ ...editingItem, name: e.target.value })
                        }
                        className="border border-gray-300 rounded px-2 py-1 w-full"
                      />
                    </td>
                    <td className="px-2 py-1 border">
                      <input
                        type="number"
                        value={editingItem.stock}
                        onChange={(e) =>
                          setEditingItem({ ...editingItem, stock: e.target.value })
                        }
                        className="border border-gray-300 rounded px-2 py-1 w-20"
                      />
                    </td>
                    <td className="px-2 py-1 border">
                      <input
                        type="number"
                        value={editingItem.price}
                        onChange={(e) =>
                          setEditingItem({ ...editingItem, price: e.target.value })
                        }
                        className="border border-gray-300 rounded px-2 py-1 w-20"
                      />
                    </td>
                    <td className="px-4 py-1 border flex gap-2 justify-center">
                      <button
                        onClick={handleUpdate}
                        className="bg-green-500 text-white px-2 py-1 rounded hover:bg-green-600"
                      >
                        Save
                      </button>
                      <button
                        onClick={cancelEditing}
                        className="bg-gray-400 text-white px-2 py-1 rounded hover:bg-gray-500"
                      >
                        Cancel
                      </button>
                    </td>
                  </>
                ) : (
                  <>
                    <td className="px-4 py-2 border">{item.name}</td>
                    <td className="px-4 py-2 border">{item.stock}</td>
                    <td className="px-4 py-2 border">{item.price}</td>
                    {user.role === 'admin' && (
                      <td className="px-4 py-2 border flex gap-2 justify-center">
                        <button
                          onClick={() => startEditing(item)}
                          className="bg-yellow-500 text-white px-2 py-1 rounded hover:bg-yellow-600"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleDelete(item.id)}
                          className="bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600"
                        >
                          Delete
                        </button>
                      </td>
                    )}
                  </>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}