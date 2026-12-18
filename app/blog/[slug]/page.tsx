import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import blog, { BLOG_AUTHOR } from "@/components/data/blog";
import JsonLd, { faqSchema } from "@/components/shared/json-ld";
import Link from "next/link";
import { site } from "@/components/data/site";
import PageHero from "@/components/shared/page-hero";
import Image from "next/image";
import Faq from "@/components/shared/faq";

type Props = { params: Promise<{ slug: string }> };

const formatDate = (iso: string) =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });

function getExcerpt(content: string) {
  const excerpt = content.replace(/[#*`]/g, "").replace(/\s+/g, " ").trim();
  if (excerpt.length <= 180) return excerpt;

  const truncated = excerpt.slice(0, 177);
  const lastSpace = truncated.lastIndexOf(" ");
  return `${truncated.slice(0, lastSpace > 0 ? lastSpace : truncated.length)}…`;
}

function extractFaqs(content: string) {
  const faqHeading = /^### Frequently Asked Questions ###[ \t]*$/m.exec(content);
  if (!faqHeading) return { content, faqs: [] };

  const afterHeading = content.slice(faqHeading.index + faqHeading[0].length);
  const nextHeading = /^### .+ ###[ \t]*$/m.exec(afterHeading);
  const faqContent = nextHeading ? afterHeading.slice(0, nextHeading.index) : afterHeading;
  const remainingContent = nextHeading ? afterHeading.slice(nextHeading.index) : "";
  const faqs = faqContent
    .trim()
    .split(/\n\s*\n(?=\*\*)/)
    .map((item) => {
      const [question = "", ...answer] = item.trim().split(/\n\s*\n/);
      return {
        q: question.replace(/^\*\*|\*\*$/g, "").trim(),
        a: answer.join("\n\n").trim(),
      };
    })
    .filter((item) => item.q && item.a);

  return {
    content: `${content.slice(0, faqHeading.index)}${remainingContent}`.trim(),
    faqs,
  };
}

function BlogContent({ content, slug }: { content: string; slug: string }) {
  const extracted = extractFaqs(content.trim().replace(/^[ \t]+/gm, ""));
  const sections = extracted.content
    .split(/(?=^### .+ ###\s*$)/gm);
  let imageIndex = 0;

  return (
    <div className="blog-content">
      {sections.map((section, index) => {
        const image = section.match(/!\[([^\]]*)\]\(([^)]+)\)/);
        // Infographics (file name contains "-graphic") hold text, so they render full width
        // inside the text flow instead of being cropped into a side-by-side feature card.
        if (!image || image[2].includes("-graphic")) {
          const sectionType = section.startsWith("### Ambulette vs Ambulance vs Taxi ###")
            ? " blog-comparison-section"
            : section.startsWith("### How to Book an Ambulette in Brooklyn ###")
              ? " blog-booking-section"
              : section.startsWith("### Transportation Options for Seniors in NYC ###")
                ? " blog-senior-options-section"
                : section.startsWith("### Appointment-Day Checklist ###")
                  ? " blog-checklist-section"
                  : "";

          return (
            <div className={`blog-markdown blog-text-section${sectionType}`} key={index}>
              <ReactMarkdown
                remarkPlugins={[remarkGfm]}
                components={{
                  img: ({ src, alt }) => (
                    <Image
                      className="blog-graphic"
                      src={typeof src === "string" ? src : ""}
                      alt={alt ?? ""}
                      width={1600}
                      height={900}
                      sizes="(max-width: 760px) calc(100vw - 48px), 860px"
                    />
                  ),
                }}
              >
                {section}
              </ReactMarkdown>
            </div>
          );
        }

        const imageSide = imageIndex++ % 2 === 0 ? "image-right" : "image-left";
        const text = section.replace(image[0], "").trim();

        return (
          <section className={`blog-feature-card ${imageSide}`} key={index}>
            <div className="blog-markdown blog-feature-copy">
              <ReactMarkdown remarkPlugins={[remarkGfm]}>{text}</ReactMarkdown>
            </div>
            <div className="blog-feature-visual">
              <Image
                src={image[2]}
                alt={image[1]}
                fill
                sizes="(max-width: 760px) calc(100vw - 48px), (max-width: 1100px) 45vw, 500px"
              />
            </div>
          </section>
        );
      })}
      {extracted.faqs.length > 0 && (
        <Faq
          id={`blog-faq-${slug}`}
          items={extracted.faqs}
          title={<>Frequently Asked <span className="gold">Questions</span></>}
          singleOpen
        />
      )}
    </div>
  );
}

export function generateStaticParams() {
  return blog.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = blog.find((item) => item.slug === slug);
  if (!post) return {};

  return {
    title: post.metaTitle ?? `${post.title} | Health Express Ambulette`,
    description: post.metaDescription ?? getExcerpt(post.content),
    keywords: post.keywords,
    alternates: { canonical: `/blog/${post.slug}/` },
    openGraph: {
      type: "article",
      title: post.metaTitle ?? post.title,
      description: post.metaDescription ?? getExcerpt(post.content),
      images: [post.img],
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt ?? post.publishedAt,
    },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = blog.find((item) => item.slug === slug);
  if (!post) notFound();

  const url = `${site.url}/blog/${post.slug}/`;
  const description = post.metaDescription ?? getExcerpt(post.content);
  const blogPosting = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description,
    datePublished: post.publishedAt,
    dateModified: post.updatedAt ?? post.publishedAt,
    mainEntityOfPage: url,
    url,
    image: `${site.url}${post.img}`,
    author: { "@type": "Organization", name: BLOG_AUTHOR, url: `${site.url}/` },
    publisher: { "@id": `${site.url}/#business` },
  };

  const { faqs } = extractFaqs(post.content.trim().replace(/^[ \t]+/gm, ""));

  return (
    <>
      <JsonLd data={blogPosting} />
      {faqs.length > 0 && <JsonLd data={faqSchema(faqs)} />}
      <PageHero
        eyebrow="Health Express Blog"
        title={post.title}
        text={description}
        byline={
          <>
            Published <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
            {post.updatedAt && post.updatedAt !== post.publishedAt && (
              <> · Updated <time dateTime={post.updatedAt}>{formatDate(post.updatedAt)}</time></>
            )}
            {" "}· By <strong>{BLOG_AUTHOR}</strong>
          </>
        }
        featuredImage={{ src: post.img, alt: post.imgAlt ?? post.title }}
        crumbs={[
          { label: "Blog", href: "/blog/" },
          { label: post.title, href: `/blog/${post.slug}/` },
        ]}
        cta={false}
      />
      <section className="blog-article-section">
        <article className="wrap blog-article">
          <div className="blog-article-body">
            <BlogContent content={post.content} slug={post.slug} />
            <aside className="blog-next-steps">
              <h2>Need a ride to an appointment?</h2>
              <p>
                Learn more about our <Link className="gold-link" href={post.relatedService.href}>{post.relatedService.label}</Link>,
                or <Link className="gold-link" href="/schedule/">schedule a ride online</Link>. Same-day requests:
                call <a href={site.phoneHref}>{site.phone}</a>, open 24/7.
              </p>
            </aside>
          </div>
        </article>
      </section>
    </>
  );
}