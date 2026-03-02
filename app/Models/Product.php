<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Product extends Model
{
    protected $fillable = ['barcode', 'name', 'stock', 'price'];

    public function saleItems()
    {
        return $this->hasMany(SaleItem::class);
    }
}
