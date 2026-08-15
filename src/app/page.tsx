import Link from "next/link";
import { client, urlFor } from "../sanity/client";

export default async function Page() {
  const products = await client.fetch(
    `*[_type == "product"] | order(createdAt desc)`,
  );
  return (
    <main className="flex-grow flex flex-col w-full max-w-[1280px] mx-auto">
      <section className="px-margin-mobile md:px-margin-desktop py-12 md:py-20 flex flex-col items-center text-center">
        <h1 className="font-display-lg text-display-lg mb-6 max-w-3xl text-secondary">
          Handmade with Heart.
        </h1>
        <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl leading-relaxed whitespace-pre-wrap">
          A curated collection of artisanal crochet pieces. Each item is
          thoughtfully crafted, embracing slow fashion and the beauty of unique
          textures.
        </p>
        <div className="mt-6 flex justify-center">
          <a
            className="bg-secondary text-on-secondary px-12 py-4 rounded-full flex items-center justify-center gap-2 hover:shadow-lg transition-shadow duration-300 w-full md:w-auto"
            href={`https://wa.me/8617282107?text=${encodeURIComponent("Hi! I am inquiring about your handmade crochet pieces.")}`}
          >
            <span className="material-symbols-outlined text-[20px]">
              chat_bubble
            </span>
            <span className="font-label-md uppercase tracking-widest">
              Contact Me
            </span>
          </a>
        </div>
      </section>

      <section className="px-margin-mobile md:px-margin-desktop pb-20 w-full">
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 md:gap-gutter">
          {products.map((product: any) => (
            <Link href={`/${product._id}`} key={product._id} className="block">
              <article className="bg-surface-container-lowest rounded-xl shadow-low overflow-hidden flex flex-col group cursor-pointer h-full border border-surface-variant/50 hover:shadow-lg transition-shadow duration-300">
                <div className="w-full aspect-[4/5] md:aspect-square relative overflow-hidden bg-surface-container-low">
                  {product.image && (
                    <img
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-in-out"
                      alt={product.title || "Product image"}
                      src={urlFor(product.image).url()}
                    />
                  )}
                </div>
                <div className="p-4 flex flex-col flex-grow">
                  <h2 className="font-headline-md text-headline-md mb-2 text-center text-secondary">
                    {product.title}
                  </h2>
                  <div className="flex items-center justify-center mt-auto">
                    <span className="font-headline-md text-headline-md font-bold text-on-surface">
                      ${product.price}
                    </span>
                  </div>
                </div>
              </article>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
