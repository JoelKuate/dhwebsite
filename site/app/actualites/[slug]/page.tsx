import { notFound } from "next/navigation";
import Link from "next/link";
import { MDXRemote } from "next-mdx-remote/rsc";
import Container from "@/components/ui/Container";
import { getArticle, getArticles } from "@/lib/articles";

export function generateStaticParams() {
  return getArticles().map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) return {};
  return { title: article.meta.titre, description: article.meta.resume };
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();

  const autres = getArticles()
    .filter((a) => a.slug !== slug)
    .slice(0, 3);

  return (
    <article className="py-20">
      <Container className="max-w-3xl">
        <p className="text-xs font-bold uppercase tracking-widest text-accent">
          Actualités · {article.meta.date}
        </p>
        <h1 className="mt-3 text-3xl font-extrabold tracking-tight md:text-5xl">
          {article.meta.titre}
        </h1>
        <div className="prose-dh mt-10">
          <MDXRemote source={article.contenu} />
        </div>
        {autres.length > 0 && (
          <div className="mt-16 border-t border-neutral-200 pt-8">
            <p className="text-sm font-semibold">À lire ensuite</p>
            <ul className="mt-3 space-y-2">
              {autres.map((a) => (
                <li key={a.slug}>
                  <Link href={`/actualites/${a.slug}`} className="text-sm text-accent hover:underline">
                    {a.titre}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}
      </Container>
    </article>
  );
}
