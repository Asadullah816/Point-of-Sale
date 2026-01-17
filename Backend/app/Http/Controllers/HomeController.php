<?php

namespace App\Http\Controllers;

use App\Models\Amount;
use App\Models\Battery;
use Illuminate\Http\Request;
use App\Models\Bikes;
use App\Models\Bikes_category;
use App\Models\Category;
use App\Models\Due;
use App\Models\Part;
use App\Models\Sale;
use App\Models\Sale_item;
use Illuminate\Support\Facades\Date;
use Illuminate\Support\Facades\DB;

use PDO;

class HomeController extends Controller
{
    public function index()
    {
        $data = "Sample data from HomeController";
        return $data;
    }
    public function Addcategory(Request $req)
    {
        $category = new Bikes_category();
        $category->name = $req->name;
        $category->brand_name = $req->brand_name;
        $category->save();
        return response()->json([
            'success' => true,
            'message' => 'Category added successfully!',
        ]);
    }
    public function Addbike(Request $req)
    {
        $bike = new Bikes;
        $bike->name = $req->name;
        $bike->image = $req->file('image')->store('image', 'public');
        $bike->chassis_no = $req->chassis_no;
        $bike->engine_no = $req->engine_no;
        $bike->category_id = $req->category_id;
        $bike->price = $req->price;
        if ($req->sale_price) {
            $bike->sale_price = $req->sale_price;
        }
        $bike->save();
        return response()->json([
            'success' => true,
            'message' => "Bike Added successfully!"
        ]);
    }
    public function Addpart(Request $req)
    {
        $part = new Part;
        $part->sku = $req->sku;
        $part->part_name = $req->part_name;
        $part->category = $req->category;
        $part->voltage = $req->voltage;
        $part->compatible_model = $req->compatible_model;
        $part->warranty = $req->warranty;
        $part->price = $req->price;
        $part->sale_price = $req->sale_price;
        $part->save();
        return response()->json([
            'success' => true,
            'message' => 'Part are added successfully'
        ]);
    }

    public function addbattery(Request $req)
    {
        $bat = new Battery;
        $bat->name = $req->name;
        $bat->brand = $req->brand;
        $bat->type = $req->type;
        $bat->capacity = $req->capacity;
        $bat->warranty = $req->warranty;
        $bat->price = $req->price;
        $bat->sale_price = $req->sale_price;
        $bat->save();
        return response()->json([
            'success' => true,
            'message' => 'Battery added successfully!'
        ]);
    }
    public function sale(Request $request)
    {
        DB::beginTransaction();

        try {
            // 1. Calculate total
            $total = 0;
            foreach ($request->items as $item) {
                $total += $item['price'] * $item['quantity'];
            }

            $paid = $request->paid;
            $due  = $total - $paid;

            // 2. Create Sale
            $sale = Sale::create([
                'total' => $total,
                'paid'  => $paid,
                'due'   => $due,
            ]);

            // 3. Create Sale Items
            foreach ($request->items as $item) {
                Sale_item::create([
                    'sale_id'   => $sale->id,
                    'item_id'   => $item['id'],          // real product id
                    'item_type' => $item['type'],        // App\Models\Bike / Part / Battery
                    'quantity'  => $item['quantity'],
                    'price'     => $item['price'],
                    'total'     => $item['price'] * $item['quantity'],
                ]);
            }

            // 4. Store paid amount
            Amount::create([
                'ammount'       => $paid,
                'type'         => 'sale',
                'reference_id' => $sale->id,
            ]);

            // 5. Store due amount (if any)
            if ($due > 0) {
                Due::create([
                    'sale_id' => $sale->id,
                    'amount' => $due,
                    'due_date' => now()->addDays(30),
                ]);
            }

            DB::commit();

            return response()->json([
                'success' => true,
                'message' => 'Sale created successfully',
                'sale_id' => $sale
            ]);
        } catch (\Exception $e) {
            DB::rollBack();

            return response()->json([
                'success' => false,
                'error'   => $e->getMessage()
            ], 500);
        }
    }
}
