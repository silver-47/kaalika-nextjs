import Link from "next/link";
import Image from "next/image";
import { client, urlFor } from "../sanity/client";

export default async function Page() {
  const products = await client.fetch(
    `*[_type == "product"] { _id, title, price, image, "lqip": image.asset->metadata.lqip } | order(createdAt desc)`,
    {},
    { next: { revalidate: 60 } },
  );
  return (
    <main className="grow flex flex-col w-full max-w-7xl mx-auto px-4 md:px-12">
      <section className="py-12 md:py-20 flex flex-col items-center text-center">
        <h1 className="font-serif text-5xl font-normal tracking-tight mb-6 max-w-3xl text-secondary text-balance">
          Welcome to Kaalika
        </h1>
        <p className="font-serif text-lg leading-relaxed text-text-muted max-w-2xl whitespace-pre-wrap text-pretty">
          Unique, handcrafted crochet pieces made with love and attention to
          detail. Explore my collection of beautiful artisanal items.
        </p>
        <div className="mt-6 flex justify-center">
          <a
            className="bg-secondary text-white px-12 py-4 rounded-full flex items-center justify-center gap-2 hover:shadow-lg transition-shadow duration-300 w-full md:w-auto"
            href={`https://wa.me/8617282107?text=${encodeURIComponent("Hi! I am inquiring about your handmade crochet pieces.")}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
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
            <span className="font-sans text-sm font-semibold uppercase tracking-widest">
              I am Interested
            </span>
          </a>
        </div>
      </section>

      <section className="pb-20 w-full">
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
          {products.map((product: any, index: number) => (
            <Link href={`/${product._id}`} key={product._id} className="block">
              <article className="bg-white rounded-xl shadow-sm overflow-hidden flex flex-col group cursor-pointer h-full border border-border/50 hover:shadow-lg transition-shadow duration-300">
                <div className="w-full aspect-4/5 md:aspect-square relative overflow-hidden bg-surface-secondary">
                  {product.image && (
                    <Image
                      fill
                      priority={index < 4}
                      className="object-cover group-hover:scale-105 transition-transform duration-700 ease-in-out"
                      alt={product.title || "Product image"}
                      src={urlFor(product.image).auto("format").url()}
                      placeholder={product.lqip ? "blur" : "empty"}
                      blurDataURL={product.lqip}
                      sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
                    />
                  )}
                </div>
                <div className="p-4 flex flex-col grow text-center">
                  <h2 className="font-serif text-2xl font-medium leading-snug mb-2 text-secondary text-balance">
                    {product.title}
                  </h2>
                  <p className="font-serif text-2xl font-bold leading-snug text-foreground mt-auto">
                    ₹{product.price}
                  </p>
                </div>
              </article>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
