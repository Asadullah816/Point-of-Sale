<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Sale_item extends Model
{
    protected $fillable = [
        'sale_id',
        'item_id',
        'item_type',
        'quantity',
        'price',
        'total',
    ];
    public function item()
    {
        return $this->morphTo();
    }
    public function sale()
    {
        return $this->belongsTo(Sale::class);
    }
}
