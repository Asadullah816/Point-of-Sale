<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Sale extends Model
{
    public function saleItem()
    {
        return $this->hasMany(Sale_item::class);
    }
    protected $fillable = [
        'total',
        'paid',
        'due',
    ];
}
