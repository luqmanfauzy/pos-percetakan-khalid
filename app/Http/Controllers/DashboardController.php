<?php

namespace App\Http\Controllers;
use App\Models\Product;
use App\Models\Sale;
use Illuminate\Support\Carbon;
use Inertia\Inertia;

class DashboardController extends Controller
{
    public function index()
    {
        $today = Carbon::today();

        return Inertia::render('Dashboard', [
            'stats' => [
                'today_sales' => Sale::whereDate('created_at', $today)->sum('total'),
                'today_transactions' => Sale::whereDate('created_at', $today)->count(),
                'total_products' => Product::count(),
                'low_stock' => Product::where('stock', '<=', 5)->count(),
            ],
            'latest_sales' => Sale::latest()->take(5)->get(),
            'low_stock_products' => Product::where('stock', '<=', 5)
                ->select('id', 'name', 'stock')
                ->get(),
        ]);
    }
}

