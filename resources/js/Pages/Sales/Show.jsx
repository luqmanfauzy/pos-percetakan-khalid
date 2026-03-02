import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head, usePage, Link } from "@inertiajs/react";

export default function SalesShow() {
    const { sale } = usePage().props;
    console.log(sale)
    return (
        <AuthenticatedLayout
            header={<h2 className="text-xl font-semibold">Detail Transaksi</h2>}
        >
            <Head title={`Invoice ${sale.invoice}`} />

            <div className="py-6 max-w-7xl mx-auto sm:px-6 lg:px-8">
                <div className="bg-white shadow rounded p-6 space-y-6">
                    <div>
                        <p className="font-semibold">
                            Invoice: {sale.invoice}
                        </p>
                        <p>
                            Tanggal:{" "}
                            {new Date(sale.created_at).toLocaleString("id-ID")}
                        </p>
                    </div>

                    <table className="w-full border">
                        <thead className="bg-gray-100">
                            <tr>
                                <th className="border p-3">Produk</th>
                                <th className="border p-3 text-center">Qty</th>
                                <th className="border p-3 text-right">Harga</th>
                                <th className="border p-3 text-right">Subtotal</th>
                            </tr>
                        </thead>
                        <tbody>
                            {sale.items.map((item) => (
                                <tr key={item.id}>
                                    <td className="border p-3">
                                        {item.product.name}
                                    </td>
                                    <td className="border p-3 text-center">
                                        {item.qty}
                                    </td>
                                    <td className="border p-3 text-right">
                                        Rp{" "}
                                        {Number(item.price).toLocaleString("id-ID")}
                                    </td>
                                    <td className="border p-3 text-right">
                                        Rp{" "}
                                        {Number(item.qty * item.price).toLocaleString("id-ID")}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>

                    <div className="text-right font-bold">
                        Total: Rp {Number(sale.total).toLocaleString("id-ID")}
                    </div>

                    <Link
                        href={route("sales.index")}
                        className="inline-block px-4 py-2 bg-gray-200 rounded hover:bg-gray-300"
                    >
                        ← Kembali
                    </Link>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
