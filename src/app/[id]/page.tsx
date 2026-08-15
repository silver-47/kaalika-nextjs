import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { client, urlFor } from "../../sanity/client";
import type { Metadata } from "next";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const product = await client.fetch(
    '*[_type == "product" && _id == $id][0] { title, description }',
    { id },
    { next: { revalidate: 60 } },
  );

  if (!product) return {};

  return {
    title: `${product.title} | Kaalika`,
    description: product.description,
  };
}

export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = await client.fetch(
    '*[_type == "product" && _id == $id][0] { title, price, description, image, "lqip": image.asset->metadata.lqip }',
    { id },
    { next: { revalidate: 60 } },
  );

  if (!product) {
    notFound();
  }

  return (
    <main className="w-full max-w-7xl mx-auto px-4 md:px-12">
      <div className="pt-4">
        <Link
          className="inline-flex items-center gap-2 hover:text-secondary transition-colors duration-200 font-sans text-sm font-semibold uppercase tracking-widest text-secondary"
          href="/"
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
            <line x1="19" y1="12" x2="5" y2="12"></line>
            <polyline points="12 19 5 12 12 5"></polyline>
          </svg>
          <span className="">Back to Collection</span>
        </Link>
      </div>
      <section className="py-4 md:py-6">
        <div className="relative w-full h-[60vh] md:h-[80vh] rounded-xl overflow-hidden shadow-xl bg-surface-secondary">
          {product.image && (
            <Image
              fill
              priority
              fetchPriority="high"
              className="object-cover"
              alt={product.title || "Product image"}
              src={urlFor(product.image).auto("format").url()}
              placeholder={product.lqip ? "blur" : "empty"}
              blurDataURL={product.lqip}
              sizes="(max-width: 1280px) 100vw, 1280px"
            />
          )}
        </div>
      </section>

      <section className="w-full max-w-3xl mx-auto pb-20 text-center md:text-left">
        <h1 className="font-serif text-5xl font-normal tracking-tight mb-2 text-secondary text-balance">
          {product.title}
        </h1>
        <p className="font-serif text-2xl font-bold leading-snug text-foreground mb-6">
          ₹{product.price}
        </p>
        <div className="prose max-w-none font-serif text-lg leading-relaxed text-text-muted mb-12">
          <p className="whitespace-pre-wrap">{product.description}</p>
          <div className="mt-12 flex justify-center">
            <a
              className="bg-secondary text-white px-12 py-4 rounded-full flex items-center justify-center gap-2 hover:shadow-lg transition-shadow duration-300 w-full md:w-auto"
              href={`https://wa.me/8617282107?text=${encodeURIComponent(`I am inquiring about the product "${product.title}"`)}`}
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
                <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path>
              </svg>
              <span className="font-sans text-sm font-semibold uppercase tracking-widest">
                Inquire about this Product
              </span>
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
