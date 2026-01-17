<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use App\Models\Bikes_category;

class Bikes extends Model
{
    public function category()
    {
        return $this->belongsTo(Bikes_category::class);
    }
    public function saleitems()
    {
        return $this->morphMany(Sale_item::class, 'item');
    }
    protected $appends = ['image_url'];

    public function getImageUrlAttribute()
    {
        return asset('storage/' . $this->image);
    }
}
