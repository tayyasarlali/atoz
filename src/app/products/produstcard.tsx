import Image from "next/image";

interface ProductCardProps {
  title: string;
  price: string;
  image: string;
}

export default function ProductCard({ title, price, image }: ProductCardProps) {
  return (
    <div className="p-4 text-center rounded-xl shadow-md border">
      <Image
        src={image}
        alt={title}
        width={300}
        height={200}
        className="mx-auto rounded-md"
      />
      <h2 className="mt-2 text-lg font-bold">{title}</h2>
      <p className="text-gray-600">{price}</p>
      <button className="mt-3 px-4 py-2 text-white bg-blue-600 rounded-lg">
        Buy Now
      </button>
    </div>
  );
}
