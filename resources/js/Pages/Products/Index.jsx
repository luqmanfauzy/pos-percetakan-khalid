import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, useForm, usePage } from '@inertiajs/react';
import { useState } from 'react';

export default function ProductsIndex() {
    const { products } = usePage().props;

    const [editing, setEditing] = useState(null);

    const { data, setData, post, put, delete: destroy, reset, errors } = useForm({
        barcode: '',
        name: '',
        stock: '',
        price: '',
    });

    const submit = (e) => {
        e.preventDefault();

        if (editing) {
            put(route('inventory.update', editing.id), {
                onSuccess: () => {
                    reset();
                    setEditing(null);
                    alert('Produk berhasil diupdate');
                },
            });
        } else {
            post(route('inventory.store'), {
                onSuccess: () => {
                    reset();
                    alert('Produk berhasil ditambahkan');
                }
            });
        }
    };

    const editProduct = (product) => {
        setEditing(product);
        setData({
            barcode: product.barcode,
            name: product.name,
            stock: product.stock,
            price: product.price,
        });
    };

    const deleteProduct = (id) => {
        if (confirm('Hapus produk ini?')) {
            destroy(route('inventory.destroy', id));
        }
    };

    return (
        <AuthenticatedLayout
            header={<h2 className="text-xl font-semibold">Inventory</h2>}
        >
            <Head title="Inventory" />

            <div className="py-6 max-w-7xl mx-auto sm:px-6 lg:px-8 space-y-6">

                {/* FORM */}
                <div className="bg-white p-6 rounded shadow">
                    <h3 className="font-semibold mb-4">
                        {editing ? 'Edit Produk' : 'Tambah Produk'}
                    </h3>

                    <form onSubmit={submit} className="grid grid-cols-4 gap-4">
                        <input
                            className="border p-2"
                            placeholder="Barcode"
                            value={data.barcode}
                            onChange={e => setData('barcode', e.target.value)}
                        />
                        <input
                            className="border p-2"
                            placeholder="Nama Produk"
                            value={data.name}
                            onChange={e => setData('name', e.target.value)}
                        />
                        <input
                            type="number"
                            className="border p-2"
                            placeholder="Stok"
                            value={data.stock}
                            onChange={e => setData('stock', e.target.value)}
                        />
                        <input
                            type="number"
                            className="border p-2"
                            placeholder="Harga"
                            value={data.price}
                            onChange={e => setData('price', e.target.value)}
                        />

                        <div className="col-span-4 flex gap-2">
                            <button
                                className="bg-blue-600 text-white px-4 py-2 rounded"
                                type="submit"
                            >
                                {editing ? 'Update' : 'Simpan'}
                            </button>

                            {editing && (
                                <button
                                    type="button"
                                    onClick={() => {
                                        reset();
                                        setEditing(null);
                                    }}
                                    className="px-4 py-2 border rounded"
                                >
                                    Batal
                                </button>
                            )}
                        </div>
                    </form>

                    {Object.keys(errors).length > 0 && (
                        <div className="text-red-600 mt-2">
                            {Object.values(errors)[0]}
                        </div>
                    )}
                </div>

                {/* TABLE */}
                <div className="bg-white p-6 rounded shadow">
                    <table className="w-full border">
                        <thead className="bg-gray-100">
                            <tr>
                                <th className="border p-2">#</th>
                                <th className="border p-2">Barcode</th>
                                <th className="border p-2">Nama</th>
                                <th className="border p-2">Harga</th>
                                <th className="border p-2">Stok</th>
                                <th className="border p-2">Aksi</th>
                            </tr>
                        </thead>
                        <tbody>
                            {products.map((p, i) => (
                                <tr key={p.id}>
                                    <td className="border p-2">{i + 1}</td>
                                    <td className="border p-2">{p.barcode}</td>
                                    <td className="border p-2">{p.name}</td>
                                    <td className="border p-2">
                                        Rp {Number(p.price).toLocaleString('id-ID')}
                                    </td>
                                    <td className="border p-2">{p.stock}</td>
                                    <td className="border p-2 space-x-2 text-center">
                                        <button
                                            onClick={() => editProduct(p)}
                                            className="text-blue-600"
                                        >
                                            Edit
                                        </button>
                                        <button
                                            onClick={() => deleteProduct(p.id)}
                                            className="text-red-600"
                                        >
                                            Hapus
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

            </div>
        </AuthenticatedLayout>
    );
}
