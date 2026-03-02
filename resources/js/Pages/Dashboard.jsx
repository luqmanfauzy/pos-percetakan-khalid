import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head, Link, usePage } from "@inertiajs/react";

export default function Dashboard() {
    const { stats, latest_sales, low_stock_products } = usePage().props;

    return (
        <AuthenticatedLayout
            header={<h2 className="text-xl font-semibold">Dashboard</h2>}
        >
            <Head title="Dashboard" />

            <div className="py-6 max-w-7xl mx-auto space-y-6">

                {/* KPI */}
                <div className="grid grid-cols-4 gap-6">
                    <StatCard title="Penjualan Hari Ini" value={`Rp ${Number(stats.today_sales).toLocaleString("id-ID")}`} />
                    <StatCard title="Transaksi Hari Ini" value={stats.today_transactions} />
                    <StatCard title="Total Produk" value={stats.total_products} />
                    <StatCard title="Stok Menipis" value={stats.low_stock} danger />
                </div>

                {/* CONTENT */}
                <div className="grid grid-cols-3 gap-6">

                    {/* TRANSAKSI TERBARU */}
                    <div className="col-span-2 bg-white shadow rounded p-4">
                        <h3 className="font-semibold mb-4">Transaksi Terbaru</h3>
                        <table className="w-full border">
                            <thead className="bg-gray-100">
                                <tr>
                                    <th className="border p-2 text-left">Invoice</th>
                                    <th className="border p-2 text-right">Total</th>
                                    <th className="border p-2">Waktu</th>
                                </tr>
                            </thead>
                            <tbody>
                                {latest_sales.map(sale => (
                                    <tr key={sale.id} className="hover:bg-gray-50 cursor-pointer">
                                        <td className="border p-2">{sale.invoice}</td>
                                        <td className="border p-2 text-right">
                                            Rp {Number(sale.total).toLocaleString("id-ID")}
                                        </td>
                                        <td className="border p-2 text-center">
                                            {new Date(sale.created_at).toLocaleString("id-ID")}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    {/* STOK MENIPIS */}
                    <div className="bg-white shadow rounded p-4">
                        <h3 className="font-semibold mb-4 text-red-600">Stok Menipis</h3>
                        <ul className="space-y-2">
                            {low_stock_products.map(p => (
                                <li key={p.id} className="flex justify-between border-b pb-1">
                                    <span>{p.name}</span>
                                    <span className="text-red-600 font-semibold">
                                        {p.stock}
                                    </span>
                                </li>
                            ))}
                        </ul>
                    </div>

                </div>

                {/* QUICK ACTION */}
                <div className="flex gap-4">
                    <Link href={route("cashier.index")} className="px-4 py-2 bg-green-600 text-white rounded">
                        Buka Kasir
                    </Link>
                    <Link href={route("inventory.index")} className="px-4 py-2 bg-blue-600 text-white rounded">
                        Inventory
                    </Link>
                    <Link href={route("sales.index")} className="px-4 py-2 bg-gray-600 text-white rounded">
                        Penjualan
                    </Link>
                </div>

            </div>
        </AuthenticatedLayout>
    );
}

function StatCard({ title, value, danger = false }) {
    return (
        <div className={`bg-white shadow rounded p-4 ${danger ? "border-l-4 border-red-500" : ""}`}>
            <p className="text-sm text-gray-500">{title}</p>
            <p className="text-xl font-bold mt-1">{value}</p>
        </div>
    );
}
