<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Bikes;
use App\Models\Bikes_category;
use App\Models\Part;

class ShowController extends Controller
{
    public function showbikes()
    {
        $bikes = Bikes::all();
        return response($bikes);
    }
    public function parts()
    {
        $part = Part::all();
        return response($part);
    }
    public function categories()
    {
        $category = Bikes_category::all();
        return response()->json([
            'categories' => $category
        ]);
    }
    public function bikes()
    {
        $bikes = Bikes::with('category')->get();
        foreach ($bikes as $bike) {
            $bike->image_url = asset('storage/' . $bike->image);
        }
        return response()->json([
            "bikes" => $bikes,
            "message" => "Fatched Successfully!",
        ]);
    }
    public function bikeDetails($id)
    {
        $bike = Bikes::with('category')->find($id);
        $bike->image_url = asset('storage/' . $bike->image);
        return response()->json([
            "bike" => $bike,
            "message" => "Fatched Successfully!",
        ]);
    }
}
