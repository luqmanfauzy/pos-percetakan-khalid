import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head, usePage, router } from "@inertiajs/react";
import { useState } from "react";

export default function CashierIndex() {
    const { products } = usePage().props;

    const [barcode, setBarcode] = useState("");
    const [cart, setCart] = useState([]);

    const [search, setSearch] = useState("");
    const [showDropdown, setShowDropdown] = useState(false);

    const filteredProducts = products.filter(
        (p) =>
            p.name.toLowerCase().includes(search.toLowerCase()) ||
            p.barcode.toLowerCase().includes(search.toLowerCase()),
    );

    const addProduct = (product) => {
        const exists = cart.find((i) => i.id === product.id);

        if (exists) {
            setCart(
                cart.map((item) =>
                    item.id === product.id
                        ? { ...item, qty: item.qty + 1 }
                        : item,
                ),
            );
        } else {
            setCart([
                ...cart,
                {
                    id: product.id,
                    product_id: product.id,
                    name: product.name,
                    price: product.price,
                    qty: 1,
                },
            ]);
        }

        setSearch("");
        setShowDropdown(false);
    };

    const updateQty = (id, qty) => {
        if (qty <= 0) return;
        setCart(cart.map((item) => (item.id === id ? { ...item, qty } : item)));
    };

    const removeItem = (id) => {
        setCart(cart.filter((item) => item.id !== id));
    };

    const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

    const checkout = () => {
        router.post(route("sales.store"), {
            items: cart.map((item) => ({
                product_id: item.product_id,
                qty: item.qty,
                price: item.price,
            })),
        });
        setCart([]);
        alert('Transaksi berhasil');
    };

    return (
        <AuthenticatedLayout
            header={<h2 className="text-xl font-semibold">Kasir</h2>}
        >
            <Head title="Kasir" />

            <div className="py-6 max-w-7xl mx-auto sm:px-6 lg:px-8">
                <div className="grid grid-cols-3 gap-6">
                    {/* CART */}
                    <div className="col-span-2 bg-white rounded shadow p-4">
                        {/* SEARCH PRODUCT */}
                        <div className="relative mb-4">
                            <input
                                autoFocus
                                value={search}
                                onChange={(e) => {
                                    setSearch(e.target.value);
                                    setShowDropdown(true);
                                }}
                                onFocus={() => setShowDropdown(true)}
                                placeholder="Cari produk (nama / barcode)"
                                className="w-full border px-3 py-2 text-lg"
                            />

                            {showDropdown && search && (
                                <div className="absolute z-10 w-full bg-white border max-h-64 overflow-y-auto shadow">
                                    {filteredProducts.length === 0 && (
                                        <div className="p-3 text-gray-500">
                                            Produk tidak ditemukan
                                        </div>
                                    )}

                                    {filteredProducts.map((product) => (
                                        <button
                                            key={product.id}
                                            type="button"
                                            onClick={() => addProduct(product)}
                                            className="w-full text-left px-3 py-2 hover:bg-gray-100 flex justify-between"
                                        >
                                            <div>
                                                <div className="font-medium">
                                                    {product.name}
                                                </div>
                                                <div className="text-sm text-gray-500">
                                                    {product.barcode}
                                                </div>
                                            </div>
                                            <div className="text-sm">
                                                Rp{" "}
                                                {Number(
                                                    product.price,
                                                ).toLocaleString("id-ID")}
                                            </div>
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>

                        <table className="w-full border">
                            <thead className="bg-gray-100">
                                <tr>
                                    <th className="border p-2 text-left">
                                        Produk
                                    </th>
                                    <th className="border p-2 text-right">
                                        Harga
                                    </th>
                                    <th className="border p-2 text-center">
                                        Qty
                                    </th>
                                    <th className="border p-2 text-right">
                                        Subtotal
                                    </th>
                                    <th className="border p-2"></th>
                                </tr>
                            </thead>
                            <tbody>
                                {cart.length === 0 && (
                                    <tr>
                                        <td
                                            colSpan="5"
                                            className="text-center py-6"
                                        >
                                            Keranjang kosong
                                        </td>
                                    </tr>
                                )}

                                {cart.map((item) => (
                                    <tr key={item.id}>
                                        <td className="border p-2">
                                            {item.name}
                                        </td>
                                        <td className="border p-2 text-right">
                                            Rp{" "}
                                            {Number(item.price).toLocaleString(
                                                "id-ID",
                                            )}
                                        </td>
                                        <td className="border p-2 text-center">
                                            <input
                                                type="number"
                                                min="1"
                                                value={item.qty}
                                                onChange={(e) =>
                                                    updateQty(
                                                        item.id,
                                                        Number(e.target.value),
                                                    )
                                                }
                                                className="w-16 border text-center"
                                            />
                                        </td>
                                        <td className="border p-2 text-right">
                                            Rp{" "}
                                            {(
                                                item.price * item.qty
                                            ).toLocaleString("id-ID")}
                                        </td>
                                        <td className="border p-2 text-center">
                                            <button
                                                onClick={() =>
                                                    removeItem(item.id)
                                                }
                                                className="text-red-600"
                                            >
                                                ✕
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    {/* CHECKOUT */}
                    <div className="bg-white rounded shadow p-4 flex flex-col">
                        <div className="flex-1">
                            <h3 className="text-lg font-semibold mb-4">
                                Ringkasan
                            </h3>

                            <div className="flex justify-between text-lg mb-2">
                                <span>Total</span>
                                <span className="font-bold">
                                    Rp {total.toLocaleString("id-ID")}
                                </span>
                            </div>
                        </div>

                        <button
                            disabled={cart.length === 0}
                            onClick={checkout}
                            className="bg-green-600 text-white py-3 rounded text-lg disabled:opacity-50"
                        >
                            BAYAR
                        </button>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
