<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use App\Models\Product;
use App\Models\SaleItem;
use App\Models\Sale;
use Inertia\Inertia;

class SaleController extends Controller
{

    public function index()
    {
        return Inertia::render('Sales/Index', [
            'sales' => Sale::with('items.product')
                ->latest()
                ->get(),
        ]);
    }

    public function show(Sale $sale)
    {
        $sale->load([
            'items.product'
        ]);

        return Inertia::render('Sales/Show', [
            'sale' => $sale,
        ]);
    }

    public function store(Request $request)
    {
        DB::transaction(function () use ($request) {

            $sale = Sale::create([
                'invoice' => 'INV-' . now()->format('YmdHis'),
                'total' => collect($request->items)
                    ->sum(fn($i) => $i['qty'] * $i['price']),
            ]);

            foreach ($request->items as $item) {

                $product = Product::lockForUpdate()
                    ->findOrFail($item['product_id']);

                if ($product->stock < $item['qty']) {
                    throw new \Exception('Stok tidak cukup');
                }

                SaleItem::create([
                    'sale_id' => $sale->id,
                    'product_id' => $product->id,
                    'qty' => $item['qty'],
                    'price' => $item['price'],
                ]);

                $product->decrement('stock', $item['qty']);
            }
        });

        return redirect()->back()->with('success', 'Transaksi berhasil');
    }

}
