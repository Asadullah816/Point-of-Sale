<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use PDO;

class Battery extends Model
{
    public function saleitems()
    {
        return $this->morphMany(Sale_item::class, 'item');
    }
}
