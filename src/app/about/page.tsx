import Image from "next/image";

export default function AboutPage() {
  return (
    <div className="p-8 text-center">
      <h1 className="mb-4 text-3xl font-bold">About Us</h1>
      <p className="mb-6 text-gray-700">
        We are a small team passionate about creating modern and easy websites
        with Next.js. Our goal is to provide clean and simple web solutions.
      </p>

      {/* Example Image */}
      <div className="flex justify-center">
        <Image
          src="/images/img3.jpg"
          alt="About Image"
          width={500}
          height={350}
          className="rounded-lg shadow-lg"
        />
      </div>
    </div>
  );
}
