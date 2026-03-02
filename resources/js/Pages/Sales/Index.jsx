import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head, Link, usePage } from "@inertiajs/react";
import { router } from "@inertiajs/react";

export default function SalesIndex() {
    const { sales } = usePage().props;

    return (
        <AuthenticatedLayout
            header={<h2 className="text-xl font-semibold">Penjualan</h2>}
        >
            <Head title="Penjualan" />

            <div className="py-6 max-w-7xl mx-auto sm:px-6 lg:px-8 bg-white mt-10">
                <div className="bg-white shadow rounded">
                    <table className="w-full border">
                        <thead className="bg-gray-100">
                            <tr>
                                <th className="border p-3 text-left">No</th>
                                <th className="border p-3 text-left">
                                    Invoice
                                </th>
                                <th className="border p-3 text-right">Total</th>
                                <th className="border p-3 text-center">Item</th>
                                <th className="border p-3 text-left">
                                    Tanggal
                                </th>
                            </tr>
                        </thead>
                        <tbody>
                            {sales.length === 0 && (
                                <tr>
                                    <td
                                        colSpan="4"
                                        className="text-center py-6"
                                    >
                                        Belum ada transaksi
                                    </td>
                                </tr>
                            )}

                            {sales.map((sale, index) => (
                                <tr
                                    key={sale.id}
                                    onClick={() =>
                                        router.visit(
                                            route("sales.show", sale.id),
                                        )
                                    }
                                    className="cursor-pointer hover:bg-gray-100"
                                >
                                    <td className="border p-3 font-medium">
                                        {index + 1}
                                    </td>

                                    <td className="border p-3 font-medium text-blue-600">
                                        {sale.invoice}
                                    </td>

                                    <td className="border p-3 text-right">
                                        Rp{" "}
                                        {Number(sale.total).toLocaleString(
                                            "id-ID",
                                        )}
                                    </td>

                                    <td className="border p-3 text-center">
                                        {sale.items.length}
                                    </td>

                                    <td className="border p-3">
                                        {new Date(
                                            sale.created_at,
                                        ).toLocaleString("id-ID")}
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
