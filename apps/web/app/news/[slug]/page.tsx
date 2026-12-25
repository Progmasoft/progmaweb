// SPDX-FileCopyrightText: 2026 Progmasoft <support@progmasoft.com>
// SPDX-License-Identifier: AGPL-3.0-or-later

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import { formatDay } from "@/lib/dates";
import { SiteHeader } from "@/components/SiteHeader";
import { Flow } from "@/components/site/Flow";
import { accentColour, accentField } from "@/lib/brand-colours";
import { getLocale } from "@/lib/locale.server";
import { getMessages } from "@/lib/localization";
import {
  articleUrl,
  findArticle,
  getNewsMessages,
  releaseNotes,
  articleText,
} from "@/lib/news";
import { productFacts } from "@/lib/products";

interface ArticlePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: ArticlePageProps): Promise<Metadata> {
  const article = findArticle((await params).slug);
  if (!article) {
    // The page answers 404: its title is that of every unknown address.
    const { notFound: missing } = getMessages(await getLocale());
    return { title: missing.pageTitle, robots: { index: false } };
  }
  const text = articleText(article, await getLocale());
  return {
    title: text.title,
    description: text.summary,
    alternates: { canonical: articleUrl(article) },
    openGraph: {
      type: "article",
      title: text.title,
      description: text.summary,
      url: articleUrl(article),
      publishedTime: article.date,
    },
  };
}

/** One article: its product and date, the headline, the summary, the text and where to go next. */
export default async function ArticlePage({ params }: ArticlePageProps) {
  const article = findArticle((await params).slug);
  if (!article) {
    notFound();
  }
  const locale = await getLocale();
  const news = getNewsMessages(locale);
  const text = articleText(article, locale);
  const product = productFacts(article.product);
  const notes = releaseNotes(article);
  return (
    <div className="pm-page pm-home pm-news-site">
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "NewsArticle",
            headline: text.title,
            description: text.summary,
            datePublished: article.date,
            inLanguage: locale,
            url: articleUrl(article),
            publisher: {
              "@type": "Organization",
              name: "Progmasoft",
              url: "https://progmasoft.com/",
            },
            about: {
              "@type": "SoftwareApplication",
              name: product.name,
              url: product.site,
            },
          },
        ]}
      />
      <SiteHeader locale={locale} />
      <main>
        <article className="pm-article">
          <header className="pm-shell pm-article-head">
            <p className="pm-news-meta">
              <span
                className="pm-chip"
                style={{ background: accentColour(product.accent) }}
                aria-hidden="true"
              />
              <a href={product.site}>{product.name}</a>
              <time dateTime={article.date}>
                {formatDay(locale, article.date)}
              </time>
            </p>
            <h1 className="pm-serif">{text.title}</h1>
            <p className="pm-article-summary">{text.summary}</p>
          </header>
          <div className="pm-shell">
            <Flow
              colours={accentField(product.accent)}
              seed={7.1}
              speed={0.5}
              className="pm-article-field"
            />
          </div>
          <div className="pm-shell pm-article-body">
            {text.body.map((paragraph) => (
              <p className="pm-article-paragraph" key={paragraph.slice(0, 32)}>
                {paragraph}
              </p>
            ))}
            <p className="pm-pills pm-article-links">
              {notes ? (
                <a className="pm-pill pm-pill-dark" href={notes}>
                  {news.notes} ↗
                </a>
              ) : null}
              <a className="pm-pill pm-pill-outline" href={product.site}>
                {news.product.replace("{name}", product.name)}
              </a>
            </p>
            <p className="pm-article-back">
              <a href="https://news.progmasoft.com/">← {news.back}</a>
            </p>
          </div>
        </article>
      </main>
      <Footer locale={locale} />
    </div>
  );
}
