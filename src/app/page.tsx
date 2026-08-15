import Link from "next/link";
import { type SanityDocument } from "next-sanity";
import { client } from "@/sanity/client";
const PRODUCTS_QUERY = `*[
  _type == "product"
]|order(createdAt desc)[0...12]{_id, createdAt, title, description, price, image}`;
const options = { next: { revalidate: 30 } };
export default async function IndexPage() {
  const products = await client.fetch<SanityDocument[]>(
    PRODUCTS_QUERY,
    {},
    options,
  );
  return (
    <main className="container mx-auto min-h-screen max-w-3xl p-8">
      <h1 className="text-4xl font-bold mb-8">Products</h1>
      <ul className="flex flex-col gap-y-4">
        {products.map((product) => (
          <li className="hover:underline" key={product._id}>
            <Link href={`/${product._id}`}>
              <h2 className="text-xl font-semibold">{product.title}</h2>
              <p>{product.description}</p>
              <p>{product.price}</p>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
