import ProductCard from "./produstcard";


export default function ProductsPage() {
  const products = [
    { id: 1, title: "Product One", price: "$20", image: "/images/img5.jpg" },
    { id: 2, title: "Product Two", price: "$35", image: "/images/img6.jpg" },
    { id: 3, title: "Product Three", price: "$50", image: "/images/img3.jpg" },
  ];

  return (
    <div className="p-8 text-center">
      <h1 className="mb-6 text-3xl font-bold">Our Products</h1>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {products.map((p) => (
          <ProductCard key={p.id} {...p} />
        ))}
      </div>
    </div>
  );
}
