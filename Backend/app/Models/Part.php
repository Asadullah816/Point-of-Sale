<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Part extends Model
{
    public function saleitems()
    {
        return $this->morphMany(Sale_item::class, 'item');
    }
}
