import Link from "next/link";
import { notFound } from "next/navigation";
import { client, urlFor } from "../../sanity/client";

export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = await client.fetch('*[_type == "product" && _id == $id][0]', {
    id,
  });

  if (!product) {
    notFound();
  }

  return (
    <main className="w-full">
      <div className="w-full max-w-7xl mx-auto px-margin-mobile md:px-margin-desktop pt-4">
        <Link
          className="inline-flex items-center gap-2 hover:text-secondary transition-colors duration-200 font-label-md uppercase tracking-widest text-secondary"
          href="/"
        >
          <span className="material-symbols-outlined text-[20px]">
            arrow_back
          </span>
          <span className="">Back to Collection</span>
        </Link>
      </div>
      <section className="w-full max-w-7xl mx-auto px-margin-mobile md:px-margin-desktop py-4 md:py-6">
        <div className="w-full h-[60vh] md:h-[80vh] rounded-xl overflow-hidden shadow-ambient bg-surface-container-low">
          {product.image && (
            <img
              className="w-full h-full object-cover"
              alt={product.title}
              src={urlFor(product.image).url()}
            />
          )}
        </div>
      </section>

      <section className="w-full max-w-3xl mx-auto px-margin-mobile md:px-margin-desktop pb-20 text-center md:text-left">
        <div className="flex flex-col items-center md:items-start gap-2 mb-6">
          <h1 className="font-display-lg text-display-lg mb-6 max-w-3xl text-secondary">
            {product.title}
          </h1>
          <span className="font-headline-md text-headline-md font-bold text-on-surface">
            ${product.price}
          </span>
        </div>
        <div className="prose max-w-none font-body-lg text-body-lg text-on-surface-variant mb-12 leading-relaxed">
          <p className="whitespace-pre-wrap">{product.description}</p>
          <div className="mt-12 flex justify-center">
            <a
              className="bg-secondary text-on-secondary px-12 py-4 rounded-full flex items-center justify-center gap-2 hover:shadow-lg transition-shadow duration-300 w-full md:w-auto"
              href={`https://wa.me/8617282107?text=${encodeURIComponent(`I am inquiring about the product "${product.title}"`)}`}
            >
              <span className="material-symbols-outlined text-[20px]">
                chat_bubble
              </span>
              <span className="font-label-md uppercase tracking-widest">
                Contact Me
              </span>
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
