import Link from "next/link";
import Image from "next/image";
import { client, urlFor } from "../sanity/client";

export default async function Page() {
  const products = await client.fetch(
    `*[_type == "product"] | order(orderRank) { _id, title, price, image, "lqip": image.asset->metadata.lqip }`,
    {},
    { next: { revalidate: 60 } },
  );
  return (
    <main className="max-w-7xl mx-auto px-4 md:px-12">
      <section className="pt-9 md:pt-11 pb-12 md:pb-20 flex flex-col items-center text-center border-b border-border">
        <h1 className="text-5xl tracking-tight mb-6 text-secondary text-balance">
          Welcome to Kaalika
        </h1>
        <p className="text-lg leading-relaxed text-text-muted max-w-2xl text-pretty">
          Unique, handcrafted crochet pieces made with love and attention to
          detail. Explore my collection of beautiful artisanal items.
        </p>
        <a
          className="mt-6 bg-secondary text-white px-12 py-4 rounded-full inline-flex items-center gap-2 font-sans text-sm font-semibold uppercase tracking-widest hover:shadow-lg hover:bg-primary active:scale-[0.98] transition-all duration-300"
          href={`https://wa.me/8617282107?text=${encodeURIComponent("Hi! I am inquiring about your handmade crochet pieces.")}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
          </svg>
          I am Interested
        </a>
      </section>

      {products.length > 0 ? (
        <section className="pb-20 pt-8 md:pt-12 grid grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
        {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
        {products.map((product: any, index: number) => (
          <article
            key={product._id}
            className="bg-white rounded-xl shadow-sm overflow-hidden flex flex-col group relative border border-border/50 hover:shadow-lg transition-all duration-300 hover:-translate-y-1 focus-within:ring-2 focus-within:ring-secondary focus-within:ring-offset-2"
          >
            <div className="aspect-3/4 relative overflow-hidden bg-surface-secondary">
              {product.image && (
                <Image
                  fill
                  priority={index < 4}
                  className="object-cover group-hover:scale-105 transition-transform duration-700 ease-in-out"
                  alt={product.title || "Product image"}
                  src={urlFor(product.image).auto("format").url()}
                  placeholder={product.lqip ? "blur" : "empty"}
                  blurDataURL={product.lqip}
                  sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 400px"
                />
              )}
            </div>
            <div className="p-4 flex flex-col grow text-center">
              <h2 className="text-2xl font-medium mb-2 text-secondary text-balance">
                <Link
                  href={`/${product._id}`}
                  className="focus:outline-none before:absolute before:inset-0"
                >
                  {product.title}
                </Link>
              </h2>
              <p className="text-2xl font-bold mt-auto">₹{product.price}</p>
            </div>
          </article>
        ))}
        </section>
      ) : (
        <p className="py-20 text-center text-lg text-text-muted">
          No products yet — check back soon!
        </p>
      )}
    </main>
  );
}
