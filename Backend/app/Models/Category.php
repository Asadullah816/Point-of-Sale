<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use App\Models\Bikes;

class Category extends Model
{
    public function bikes()
    {
        return $this->hasMany(Bikes::class);
    }
}
