import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Container from "@/components/ui/container";
import JsonLd from "@/components/seo/json-ld";
import Navbar from "@/components/navigation/navbar";
import Footer from "@/components/footer";
import { blogPosts } from "@/data/blog";
import { getPageMetadata, SITE_NAME, SITE_URL } from "@/lib/seo";

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  return params.then(({ slug }) => {
    const post = blogPosts.find((item) => item.slug === slug);

    return post
      ? getPageMetadata({
          title: post.title,
          description: post.excerpt,
          path: `/blog/${post.slug}`,
          image: post.image,
          type: "article",
          publishedTime: new Date(`${post.date} UTC`).toISOString(),
          authors: [post.author],
        })
      : {
          ...getPageMetadata({
            title: "Travel Guide",
            description: "Read practical travel guides for East Africa.",
            path: "/blog",
          }),
          robots: { index: false, follow: false },
        };
  });
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = blogPosts.find((item) => item.slug === slug);

  if (!post) {
    notFound();
  }

  return (
    <>
      <Navbar />
      <main>
        <article>
          <JsonLd
            data={{
              "@context": "https://schema.org",
              "@type": "Article",
              headline: post.title,
              description: post.excerpt,
              image: new URL(post.image, SITE_URL).toString(),
              datePublished: new Date(`${post.date} UTC`).toISOString(),
              author: { "@type": "Person", name: post.author },
              publisher: { "@type": "Organization", "@id": `${SITE_URL}/#organization`, name: SITE_NAME, url: SITE_URL },
              mainEntityOfPage: `${SITE_URL}/blog/${post.slug}`,
              inLanguage: "en",
            }}
          />
          <div className="relative flex min-h-[440px] items-center justify-center text-center sm:min-h-[560px]">
            <Image src={post.image} alt={post.imageAlt} fill className="object-cover" priority sizes="100vw" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0b1d1b]/85 via-[#0b1d1b]/55 to-[#0b1d1b]/30" />
            <Container className="relative py-24 text-white">
              <div className="mx-auto max-w-4xl">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-white/80">{post.category}</p>
                <h1 className="mt-4 font-serif text-4xl leading-tight sm:text-6xl">{post.title}</h1>
                <div className="mt-5 flex flex-wrap justify-center gap-4 text-sm text-white/80">
                  <span>{post.date}</span>
                  <span>{post.author}</span>
                  <span>{post.readTime}</span>
                </div>
              </div>
            </Container>
          </div>

          <Container className="px-2 py-12 sm:px-4 lg:px-6">
            <div className="w-full">
              <div className="mt-10 w-full text-base leading-8 text-[#4d564f] sm:text-lg sm:leading-9">
                {post.content.map((paragraph) => (
                  <p key={paragraph} className="mb-7 break-inside-avoid">{paragraph}</p>
                ))}
                {post.sections?.map((section) => (
                  <section key={section.heading} className="mb-10">
                    <h2 className="mb-4 font-serif text-3xl text-[#1b221e]">{section.heading}</h2>
                    {section.paragraphs.map((paragraph) => (
                      <p key={paragraph} className="mb-6 break-inside-avoid">{paragraph}</p>
                    ))}
                  </section>
                ))}
                {post.relatedLinks?.length ? (
                  <nav aria-label="Related Safariman travel pages" className="mt-10 rounded-2xl border border-[#e8dfd2] bg-[#fffdf9] p-6">
                    <h2 className="font-serif text-2xl text-[#1b221e]">Explore related Safariman pages</h2>
                    <ul className="mt-3 list-inside list-disc space-y-2">
                      {post.relatedLinks.map((link) => (
                        <li key={link.href}>
                          <Link href={link.href} className="font-medium text-[#173c36] underline underline-offset-4">{link.label}</Link>
                        </li>
                      ))}
                    </ul>
                  </nav>
                ) : null}
              </div>
            </div>
          </Container>
        </article>
      </main>
      <Footer />
    </>
  );
}
