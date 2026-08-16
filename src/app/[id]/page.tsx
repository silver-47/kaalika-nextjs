import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { client, urlFor } from "../../sanity/client";
import type { Metadata } from "next";

const getProduct = (id: string) =>
  client.fetch(
    '*[_type == "product" && _id == $id][0] { title, price, description, image, "lqip": image.asset->metadata.lqip }',
    { id },
    { next: { revalidate: 60 } },
  );

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const product = await getProduct(id);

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
  const product = await getProduct(id);

  if (!product) {
    notFound();
  }

  return (
    <main className="max-w-7xl mx-auto px-4 md:px-12">
      <Link
        className="group inline-flex items-center gap-2 hover:text-primary transition-colors duration-200 font-sans text-sm font-semibold uppercase tracking-widest text-secondary pt-4"
        href="/"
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
          className="transition-transform duration-300 group-hover:-translate-x-1"
        >
          <path d="M19 12H5M12 19l-7-7 7-7" />
        </svg>
        Back to Collection
      </Link>
      <div className="relative max-w-md md:max-w-xl mx-auto aspect-3/4 rounded-xl overflow-hidden shadow-xl bg-surface-secondary my-4 md:my-6">
        {product.image && (
          <Image
            fill
            priority
            className="object-cover"
            alt={product.title || "Product image"}
            src={urlFor(product.image).auto("format").url()}
            placeholder={product.lqip ? "blur" : "empty"}
            blurDataURL={product.lqip}
            sizes="(max-width: 576px) 100vw, 576px"
          />
        )}
      </div>

      <section className="max-w-3xl mx-auto pb-20 text-center md:text-left">
        <h1 className="text-5xl tracking-tight mb-2 text-secondary text-balance">
          {product.title}
        </h1>
        <p className="text-2xl font-bold mb-6">₹{product.price}</p>
        <p className="text-lg leading-relaxed text-text-muted whitespace-pre-wrap">
          {product.description}
        </p>
        <a
          className="mt-12 bg-secondary text-white px-12 py-4 rounded-full inline-flex items-center gap-2 font-sans text-sm font-semibold uppercase tracking-widest hover:shadow-lg hover:bg-primary active:scale-[0.98] transition-all duration-300"
          href={`https://wa.me/8617282107?text=${encodeURIComponent(`I am inquiring about the product "${product.title}"`)}`}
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
            <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path>
          </svg>
          Inquire about this Product
        </a>
      </section>
    </main>
  );
}
