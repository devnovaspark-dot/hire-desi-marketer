import { BlogPost, BlogCategory, TocItem, BlogContentBlock, CarouselSlide } from "@/types/blog";
import { sanityFetch, isSanityConfigured } from "./client";
import { ALL_POSTS_QUERY, POST_BY_SLUG_QUERY, CATEGORIES_QUERY, POST_SLUGS_QUERY } from "./queries";
import { BLOG_POSTS, BLOG_CATEGORIES } from "@/data/blog-posts";

/**
 * Helper to generate an ID from text (for headings and TOC anchors)
 */
function slugify(text: string): string {
  return text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/\s+/g, "-")
    .replace(/[^\w\-]+/g, "")
    .replace(/\-\-+/g, "-");
}

/**
 * Extracts a YouTube 11-character video ID from various YouTube URL formats:
 * - https://www.youtube.com/watch?v=dQw4w9WgXcQ
 * - https://youtu.be/dQw4w9WgXcQ
 * - https://www.youtube.com/embed/dQw4w9WgXcQ
 * - https://www.youtube.com/shorts/dQw4w9WgXcQ
 */
export function extractYouTubeVideoId(url: string): string | null {
  if (!url || typeof url !== "string") return null;
  const trimmed = url.trim();
  const match = trimmed.match(
    /(?:youtube\.com\/(?:watch\?.*v=|embed\/|shorts\/|v\/)|youtu\.be\/|youtube-nocookie\.com\/embed\/)([a-zA-Z0-9_-]{11})/
  );
  return match ? match[1] : null;
}

/**
 * Escapes raw HTML text to avoid unwanted injection while preserving clean rendering.
 */
function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

/**
 * Renders Portable Text children spans into HTML, supporting:
 * - strong, em, code, underline decorators
 * - link annotations with target="_blank" and preview data attributes
 */
function renderPortableTextSpans(children: any[], markDefs: any[] = []): string {
  if (!Array.isArray(children)) return "";

  const markDefMap = new Map<string, any>();
  if (Array.isArray(markDefs)) {
    for (const def of markDefs) {
      if (def && def._key) {
        markDefMap.set(def._key, def);
      }
    }
  }

  return children
    .map((child: any) => {
      if (!child || typeof child.text !== "string") return "";
      let html = escapeHtml(child.text);
      if (!Array.isArray(child.marks) || child.marks.length === 0) {
        return html;
      }

      for (const mark of child.marks) {
        if (mark === "strong") {
          html = `<strong class="font-bold text-[#0B1B3A]">${html}</strong>`;
        } else if (mark === "em") {
          html = `<em>${html}</em>`;
        } else if (mark === "code") {
          html = `<code class="px-1.5 py-0.5 rounded bg-slate-100 text-[#0B1B3A] text-xs font-mono font-medium">${html}</code>`;
        } else if (mark === "underline") {
          html = `<u>${html}</u>`;
        } else if (markDefMap.has(mark)) {
          const def = markDefMap.get(mark);
          if (def && (def._type === "link" || def.href)) {
            const href = def.href || "#";
            const isExternal = /^https?:\/\//i.test(href);
            if (isExternal) {
              html = `<a href="${href}" target="_blank" rel="noopener noreferrer" class="blog-external-link inline-flex items-center gap-1 font-semibold text-[#B87A00] underline decoration-[#FFB020]/60 underline-offset-4 hover:text-[#0B1B3A] hover:decoration-[#0B1B3A] transition-colors" data-href="${href}">${html}</a>`;
            } else {
              html = `<a href="${href}" class="font-semibold text-[#B87A00] underline decoration-[#FFB020]/60 underline-offset-4 hover:text-[#0B1B3A] hover:decoration-[#0B1B3A] transition-colors">${html}</a>`;
            }
          }
        }
      }
      return html;
    })
    .join("");
}

/**
 * Transforms raw Sanity Portable Text body into our typed BlogContentBlock[]
 * and extracts TOC items from H2 and H3 blocks.
 */
function transformSanityBody(rawBody: any[]): {
  content: BlogContentBlock[];
  tableOfContents: TocItem[];
} {
  const content: BlogContentBlock[] = [];
  const tableOfContents: TocItem[] = [];

  if (!Array.isArray(rawBody)) {
    return { content, tableOfContents };
  }

  // Group continuous normal/heading blocks into richText html
  let currentHtmlBuffer: string[] = [];

  const flushHtmlBuffer = () => {
    if (currentHtmlBuffer.length > 0) {
      content.push({
        type: "richText",
        html: currentHtmlBuffer.join("\n"),
      });
      currentHtmlBuffer = [];
    }
  };

  for (const block of rawBody) {
    if (!block) continue;

    // Standard Portable Text Block
    if (block._type === "block") {
      const style = block.style || "normal";
      const rawText = block.children?.map((c: any) => c.text || "").join("") || "";
      const renderedHtml = renderPortableTextSpans(block.children, block.markDefs);

      if (block.listItem === "bullet") {
        currentHtmlBuffer.push(
          `<li class="ml-4 list-disc text-slate-700 leading-relaxed">${renderedHtml}</li>`
        );
      } else if (block.listItem === "number") {
        currentHtmlBuffer.push(
          `<li class="ml-4 list-decimal text-slate-700 leading-relaxed">${renderedHtml}</li>`
        );
      } else if (style === "h1") {
        const id = slugify(rawText) || `heading-${tableOfContents.length + 1}`;
        currentHtmlBuffer.push(
          `<h1 id="${id}" class="text-3xl sm:text-4xl font-display font-bold text-[#0B1B3A] mt-10 mb-4 tracking-tight">${renderedHtml}</h1>`
        );
      } else if (style === "h2") {
        const id = slugify(rawText) || `section-${tableOfContents.length + 1}`;
        tableOfContents.push({ id, title: rawText, level: 2 });
        currentHtmlBuffer.push(
          `<h2 id="${id}" class="text-2xl sm:text-3xl font-display font-bold text-[#0B1B3A] mt-10 mb-4 tracking-tight">${renderedHtml}</h2>`
        );
      } else if (style === "h3") {
        const id = slugify(rawText) || `subheading-${tableOfContents.length + 1}`;
        tableOfContents.push({ id, title: rawText, level: 3 });
        currentHtmlBuffer.push(
          `<h3 id="${id}" class="text-xl sm:text-2xl font-display font-bold text-[#0B1B3A] mt-8 mb-3 tracking-tight">${renderedHtml}</h3>`
        );
      } else if (style === "h4") {
        const id = slugify(rawText) || `subsection-${tableOfContents.length + 1}`;
        currentHtmlBuffer.push(
          `<h4 id="${id}" class="text-lg sm:text-xl font-display font-bold text-[#0B1B3A] mt-6 mb-2.5 tracking-tight">${renderedHtml}</h4>`
        );
      } else if (style === "h5") {
        const id = slugify(rawText) || `minor-heading-${tableOfContents.length + 1}`;
        currentHtmlBuffer.push(
          `<h5 id="${id}" class="text-base sm:text-lg font-display font-bold text-[#0B1B3A] mt-5 mb-2 tracking-tight">${renderedHtml}</h5>`
        );
      } else if (style === "h6") {
        const id = slugify(rawText) || `small-heading-${tableOfContents.length + 1}`;
        currentHtmlBuffer.push(
          `<h6 id="${id}" class="text-sm sm:text-base font-display font-bold uppercase tracking-wider text-[#0B1B3A] mt-4 mb-2">${renderedHtml}</h6>`
        );
      } else if (style === "blockquote") {
        currentHtmlBuffer.push(
          `<blockquote class="p-4 my-4 border-l-4 border-[#FFB020] bg-white rounded-r-xl italic text-slate-700">${renderedHtml}</blockquote>`
        );
      } else {
        currentHtmlBuffer.push(
          `<p class="text-slate-700 leading-relaxed font-sans mb-4">${renderedHtml}</p>`
        );
      }
      continue;
    }

    // Flush any pending HTML before rendering custom block
    flushHtmlBuffer();

    // 1. Data Table (Comparison Table)
    if (block._type === "customTable") {
      const headers = Array.isArray(block.headers) ? block.headers : [];
      const rows = Array.isArray(block.rows)
        ? block.rows.map((r: any) => (Array.isArray(r.cells) ? r.cells : []))
        : [];
      content.push({
        type: "table",
        caption: block.caption,
        headers,
        rows,
      });
      continue;
    }

    // 1b. Table Data Grid (@sanity/table plugin)
    if (block._type === "dataTable") {
      const rawRows = Array.isArray(block.table?.rows)
        ? block.table.rows.map((r: any) => (Array.isArray(r?.cells) ? r.cells : []))
        : [];
      const hasHeaderRow = block.hasHeaderRow !== false;
      const headers = hasHeaderRow && rawRows.length > 0 ? rawRows[0] : [];
      const rows = hasHeaderRow && rawRows.length > 0 ? rawRows.slice(1) : rawRows;
      content.push({
        type: "table",
        caption: block.title || undefined,
        headers,
        rows,
      });
      continue;
    }

    // 2. Infographic / Framework Card
    if (block._type === "infographicCard") {
      content.push({
        type: "infographic",
        title: block.title || "Strategic Framework",
        subtitle: block.subtitle,
        steps: Array.isArray(block.steps)
          ? block.steps.map((s: any, idx: number) => ({
              stepNumber: s.stepNumber || String(idx + 1).padStart(2, "0"),
              title: s.title || `Step ${idx + 1}`,
              description: s.description,
              bullets: Array.isArray(s.bullets) ? s.bullets : [],
              badge: s.badge,
            }))
          : [],
      });
      continue;
    }

    // 3. Key Takeaways Callout
    if (block._type === "takeawayBox") {
      content.push({
        type: "takeawayBox",
        title: block.title || "Key Strategic Takeaways",
        bullets: Array.isArray(block.bullets) ? block.bullets : [],
        ctaText: block.ctaText,
        ctaLink: block.ctaLink,
      });
      continue;
    }

    // 4. In-Article FAQ Accordion
    if (block._type === "articleFaq") {
      content.push({
        type: "faq",
        title: block.title,
        subtitle: block.subtitle,
        items: Array.isArray(block.items)
          ? block.items.map((i: any) => ({
              question: i.question || "",
              answer: i.answer || "",
            }))
          : [],
      });
      continue;
    }

    // 5. Callout Box
    if (block._type === "callout") {
      content.push({
        type: "callout",
        variant: block.variant || "tip",
        title: block.title,
        content: block.content || "",
      });
      continue;
    }

    // 6. Stat Highlight
    if (block._type === "statHighlight") {
      content.push({
        type: "statHighlight",
        metric: block.metric || "",
        label: block.label || "",
        subtext: block.subtext,
      });
      continue;
    }

    // 7. Comparison Box
    if (block._type === "comparison") {
      content.push({
        type: "comparison",
        title: block.title,
        columnA: block.columnA || { label: "In-House", items: [] },
        columnB: block.columnB || { label: "Desi Squad", items: [] },
      });
      continue;
    }

    // 8. In-Article CTA
    if (block._type === "inArticleCta") {
      content.push({
        type: "inArticleCta",
        badge: block.badge,
        headline: block.headline || "Ready to Scale?",
        description: block.description || "",
        buttonText: block.buttonText || "Get Started",
        buttonLink: block.buttonLink || "/#calculator",
      });
      continue;
    }

    // 9. Rich Image
    if (block._type === "richImage" || block._type === "image") {
      content.push({
        type: "image",
        url: block.url || block.asset?.url || "/images/Thumbnail.webp",
        alt: block.alt || "Article graphic",
        caption: block.caption,
        badge: block.badge,
      });
      continue;
    }

    // 10. Animated GIF / Meme Block
    if (block._type === "gifBlock") {
      let gifUrl = "";
      if (block.sourceType === "url" && block.gifUrl) {
        gifUrl = block.gifUrl.trim();
      } else if (block.sourceType === "file") {
        gifUrl =
          block.uploadedUrl ||
          block.fileUrl ||
          block.gifFile?.asset?.url ||
          block.gifFile?.url ||
          block.gifUrl ||
          "";
      } else {
        // Fallback for legacy blocks without explicit sourceType:
        // prioritize gifUrl if present and non-empty, otherwise use uploaded file URL
        gifUrl =
          (block.gifUrl ? block.gifUrl.trim() : "") ||
          block.uploadedUrl ||
          block.fileUrl ||
          block.gifFile?.asset?.url ||
          block.gifFile?.url ||
          "";
      }

      if (gifUrl) {
        content.push({
          type: "gif",
          url: gifUrl,
          alt: block.alt || "Animated GIF",
          caption: block.caption,
          badge: block.badge,
          size: block.size || "standard",
          sourceType: block.sourceType || (block.gifUrl ? "url" : "file"),
        });
      }
      continue;
    }

    // 11. Interactive Carousel / Slider
    if (block._type === "carousel") {
      const items: CarouselSlide[] = Array.isArray(block.items)
        ? block.items.map((item: any) => {
            const rawUrl =
              item.image?.asset?.url ||
              item.asset?.url ||
              item.image?.url ||
              item.url ||
              (typeof item.image === "string" ? item.image : "") ||
              (typeof item.asset === "string" ? item.asset : "") ||
              "/images/Thumbnail.webp";

            const isGif =
              item.isGif === true ||
              rawUrl.toLowerCase().includes(".gif") ||
              rawUrl.toLowerCase().endsWith(".gif") ||
              item.image?.asset?.extension === "gif" ||
              item.asset?.extension === "gif";

            return {
              image: rawUrl,
              isGif,
              alt: item.alt || item.image?.alt || item.title || "Carousel slide image",
              title: item.title,
              description: item.description,
              badge: item.badge,
              ctaText: item.ctaText,
              ctaLink: item.ctaLink,
            };
          })
        : [];

      if (items.length > 0) {
        content.push({
          type: "carousel",
          title: block.title,
          subtitle: block.subtitle,
          displayMode: block.displayMode || "card",
          autoplay: Boolean(block.autoplay),
          autoplayInterval: typeof block.autoplayInterval === "number" ? block.autoplayInterval : 5,
          items,
        });
      }
      continue;
    }

    // 12. YouTube Video Embed Block
    if (block._type === "youtube" || block._type === "youtubeVideo") {
      const rawUrl = block.url ? String(block.url).trim() : "";
      const videoId = extractYouTubeVideoId(rawUrl) || undefined;
      content.push({
        type: "youtube",
        url: rawUrl,
        videoId,
        title: block.title,
        caption: block.caption,
      });
      continue;
    }
  }

  flushHtmlBuffer();
  return { content, tableOfContents };
}

/**
 * Fetch all published blog posts.
 * Tries Sanity first if configured, then falls back to local data.
 */
export async function getAllBlogPosts(): Promise<BlogPost[]> {
  if (isSanityConfigured) {
    try {
      const sanityPosts = await sanityFetch<any[]>({
        query: ALL_POSTS_QUERY,
        revalidate: 60,
      });

      if (Array.isArray(sanityPosts) && sanityPosts.length > 0) {
        return sanityPosts.map((post) => ({
          id: post.id,
          title: post.title,
          slug: post.slug,
          excerpt: post.excerpt || "",
          publishedAt: post.publishedAt || "2026-01-01T00:00:00.000Z",
          updatedAt: post._updatedAt,
          coverImage: post.coverImage || "/images/Thumbnail.webp",
          coverImageAlt: post.coverImageAlt || post.title,
          coverBadge: post.coverBadge || "Verified Strategic Guide",
          readTimeMinutes: post.readTimeMinutes || 6,
          featured: Boolean(post.featured),
          isPillar: Boolean(post.isPillar),
          tags: Array.isArray(post.tags) ? post.tags : [],
          category: post.category || BLOG_CATEGORIES[0],
          author: post.author || {
            id: "founder",
            name: "Shankarsan Nayak",
            role: "Founder & CEO",
            slug: "shankarsan-nayak",
            image: "/images/team-sankarsan.webp",
            bio: "Pioneering high-trust offshore marketing infrastructure.",
          },
          tableOfContents: [],
          content: [],
          keyTakeaways: Array.isArray(post.keyTakeaways) ? post.keyTakeaways : [],
          faqs: Array.isArray(post.faqs) ? post.faqs : [],
        }));
      }
    } catch (err) {
      console.warn("[Sanity] Failed to query posts:", err);
    }
  }

  return BLOG_POSTS;
}

/**
 * Fetch a single blog post by its slug.
 */
export async function getBlogPostBySlug(slug: string): Promise<BlogPost | null> {
  if (slug === "_init") {
    return {
      id: "preview-init",
      title: "Welcome to Hire Desi Marketer Journal",
      slug: "_init",
      excerpt: "Your Sanity Studio CMS is connected. As soon as you publish an article from Sanity Studio, it will appear here!",
      publishedAt: "2026-01-01T00:00:00.000Z",
      coverImage: "/images/Thumbnail.webp",
      coverImageAlt: "Hire Desi Marketer Journal Preview",
      coverBadge: "Preview",
      readTimeMinutes: 1,
      featured: false,
      tags: ["Getting Started"],
      category: BLOG_CATEGORIES[0],
      author: {
        id: "founder",
        name: "Hire Desi Marketer",
        role: "Editorial Team",
        slug: "editorial-team",
        image: "/images/team-sankarsan.webp",
        bio: "Official editorial insights from Hire Desi Marketer.",
      },
      tableOfContents: [],
      content: [
        {
          type: "richText",
          html: "<p class='lead text-lg text-slate-700'>Your Sanity Studio CMS is connected and ready. As soon as an article is published from your Sanity Studio, it will appear live across the site.</p>",
        },
      ],
    };
  }

  if (isSanityConfigured) {
    try {
      const rawPost = await sanityFetch<any>({
        query: POST_BY_SLUG_QUERY,
        params: { slug },
        revalidate: 60,
      });

      if (rawPost) {
        const { content, tableOfContents } = transformSanityBody(rawPost.body || []);

        return {
          id: rawPost.id,
          title: rawPost.title,
          slug: rawPost.slug,
          excerpt: rawPost.excerpt || "",
          publishedAt: rawPost.publishedAt || "2026-01-01T00:00:00.000Z",
          updatedAt: rawPost._updatedAt,
          coverImage: rawPost.coverImage || "/images/Thumbnail.webp",
          coverImageAlt: rawPost.coverImageAlt || rawPost.title,
          coverBadge: rawPost.coverBadge || "Verified Strategic Guide",
          readTimeMinutes: rawPost.readTimeMinutes || 6,
          featured: Boolean(rawPost.featured),
          isPillar: Boolean(rawPost.isPillar),
          tags: Array.isArray(rawPost.tags) ? rawPost.tags : [],
          category: rawPost.category || BLOG_CATEGORIES[0],
          author: rawPost.author || {
            id: "founder",
            name: "Shankarsan Nayak",
            role: "Founder & CEO",
            slug: "shankarsan-nayak",
            image: "/images/team-sankarsan.webp",
            bio: "Pioneering high-trust offshore marketing infrastructure.",
          },
          tableOfContents,
          content,
          keyTakeaways: Array.isArray(rawPost.keyTakeaways) ? rawPost.keyTakeaways : [],
          faqs: Array.isArray(rawPost.faqs) ? rawPost.faqs : [],
          pillarPost: rawPost.pillarPost?.slug
            ? {
                id: rawPost.pillarPost.id,
                title: rawPost.pillarPost.title,
                slug: rawPost.pillarPost.slug,
                excerpt: rawPost.pillarPost.excerpt,
                readTimeMinutes: rawPost.pillarPost.readTimeMinutes,
                coverImage: rawPost.pillarPost.coverImage,
                category: rawPost.pillarPost.category,
              }
            : undefined,
        };
      }
    } catch (err) {
      console.warn(`[Sanity] Failed to fetch post for slug ${slug}:`, err);
    }
  }

  // Fallback to local data
  const localPost = BLOG_POSTS.find((p) => p.slug === slug);
  return localPost || null;
}

/**
 * Fetch all categories.
 */
export async function getAllCategories(): Promise<BlogCategory[]> {
  if (isSanityConfigured) {
    try {
      const sanityCats = await sanityFetch<any[]>({
        query: CATEGORIES_QUERY,
        revalidate: 30,
      });

      if (Array.isArray(sanityCats) && sanityCats.length > 0) {
        return [
          { id: "all", title: "All Stories", slug: "all" },
          ...sanityCats.map((c) => ({
            id: c.id,
            title: c.title,
            slug: c.slug,
            description: c.description || "",
          })),
        ];
      }
    } catch (err) {
      console.warn("[Sanity] Failed to fetch categories:", err);
    }
  }

  return BLOG_CATEGORIES;
}
