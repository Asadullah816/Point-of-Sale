import Button from "../Buttens/Button";

function SingleProduct() {
  const product = {
    sku: "PRD-002",
    name: "Mechanical Keyboard",
    brand: "Logitech",
    category: "Accessories",
    cost_price: 4500,
    sell_price: 6200,
    unit: "pcs",
    stock: 3,
    reorder_level: 5,
    description:
      "RGB mechanical keyboard with blue switches and premium build quality.",
    created_at: "2025-01-12",
    image: "https://via.placeholder.com/400x300.png?text=Product+Image",
  };

  const isLowStock = product.stock <= product.reorder_level;

  return (
    <div className="min-h-screen bg-[var(--bg-primary)] p-6">
      <div className="max-w-5xl mx-auto bg-white rounded-2xl shadow p-6 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-xl overflow-hidden border-[var(--primary-color)] border">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="flex flex-col justify-between">
            <div>
              <h1 className="text-3xl font-bold">{product.name}</h1>
              <p className="text-gray-500 mt-1">SKU: {product.sku}</p>

              <div className="mt-4 space-y-2">
                <p>
                  <strong>Brand:</strong> {product.brand}
                </p>
                <p>
                  <strong>Category:</strong> {product.category}
                </p>
                <p>
                  <strong>Unit:</strong> {product.unit}
                </p>
                <p>
                  <strong>Created:</strong> {product.created_at}
                </p>
              </div>
            </div>

            <span
              className={`inline-block w-fit mt-4 px-4 py-1 rounded-full text-sm font-semibold ${
                isLowStock
                  ? "bg-[var(--red-color)] text-white"
                  : "bg-[var(--green-color)] text-white"
              }`}
            >
              {isLowStock ? "Low Stock" : "In Stock"}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <InfoCard title="Cost Price" value={`Rs ${product.cost_price}`} />
          <InfoCard title="Sell Price" value={`Rs ${product.sell_price}`} />
          <InfoCard title="Stock" value={product.stock} />
          <InfoCard title="Reorder Level" value={product.reorder_level} />
        </div>

        <div>
          <h3 className="text-xl font-semibold mb-2">Description</h3>
          <p className="text-gray-700 leading-relaxed">{product.description}</p>
        </div>

        {/* Actions */}
        <div className="flex gap-4">
          <Button className="">Edit Products</Button>

          <Button className="bg-red-600 border-red-600">Delete Product</Button>
        </div>
      </div>
    </div>
  );
}

/* Small reusable card */
function InfoCard({ title, value }) {
  return (
    <div className="bg-white border-[var(--primary-color)] border rounded-xl p-4 text-center shadow-sm">
      <p className="text-sm font-bold text-[var(--primary-color)] ">{title}</p>
      <h2 className="text-xl font-bold mt-1">{value}</h2>
    </div>
  );
}

export default SingleProduct;
