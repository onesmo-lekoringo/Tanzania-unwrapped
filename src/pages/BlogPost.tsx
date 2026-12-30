import { useParams, Link, useNavigate } from "react-router-dom";
import { useEffect, useMemo, useState } from "react";
import { BLOG_POSTS } from "@/data/blogPosts";
import { ScrollReveal } from "@/components/ScrollReveal";
import { Button } from "@/components/ui/button";
import {
  Calendar,
  Clock,
  ArrowLeft,
  Facebook,
  Twitter,
  Link as LinkIcon,
  List,
  ChevronDown,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

interface OutlineItem {
  id: string;
  text: string;
}

const slugifyHeading = (text: string) =>
  text
    .toLowerCase()
    .replace(/<[^>]+>/g, "")
    .replace(/&[a-z]+;/gi, "")
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");

const parseContentWithOutline = (html: string): { html: string; outline: OutlineItem[] } => {
  const outline: OutlineItem[] = [];
  const usedIds = new Map<string, number>();

  const processedHtml = html.replace(/<h2([^>]*)>([\s\S]*?)<\/h2>/gi, (_match, attrs, inner) => {
    const plainText = inner.replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();
    const baseId = slugifyHeading(plainText) || `section-${outline.length + 1}`;
    const count = usedIds.get(baseId) ?? 0;
    usedIds.set(baseId, count + 1);
    const id = count === 0 ? baseId : `${baseId}-${count + 1}`;

    outline.push({ id, text: plainText });

    const cleanAttrs = attrs.replace(/\s+id=(["']).*?\1/i, "");
    return `<h2${cleanAttrs} id="${id}" class="scroll-mt-32">${inner}</h2>`;
  });

  return { html: processedHtml, outline };
};

const BlogPost = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const post = BLOG_POSTS.find((p) => p.slug === slug);

  const { html: renderedHtml, outline } = useMemo(
    () => (post ? parseContentWithOutline(post.content) : { html: "", outline: [] }),
    [post]
  );

  const [activeId, setActiveId] = useState<string>("");
  const [readProgress, setReadProgress] = useState<number>(0);
  const [mobileOutlineOpen, setMobileOutlineOpen] = useState<boolean>(false);

  useEffect(() => {
    if (post) {
      document.title = post.metaTitle;
      const metaDescription = document.querySelector('meta[name="description"]');
      if (metaDescription) {
        metaDescription.setAttribute("content", post.metaDescription);
      }
    } else {
      const timer = setTimeout(() => {
        if (!post) navigate("/blog");
      }, 100);
      return () => clearTimeout(timer);
    }
  }, [post, navigate]);

  useEffect(() => {
    if (!outline.length) return;
    setActiveId(outline[0].id);

    const handleScroll = () => {
      const articleEl = document.getElementById("blog-article-body");
      if (articleEl) {
        const rect = articleEl.getBoundingClientRect();
        const totalScrollable = Math.max(1, articleEl.offsetHeight - window.innerHeight * 0.6);
        const progressed = Math.min(1, Math.max(0, -rect.top / totalScrollable));
        setReadProgress(Math.round(progressed * 100));
      }

      const offset = 150;
      let current = outline[0].id;
      for (const item of outline) {
        const el = document.getElementById(item.id);
        if (el && el.getBoundingClientRect().top <= offset) {
          current = item.id;
        }
      }
      setActiveId(current);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [outline]);

  if (!post) return null;

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    toast.success("Link copied to clipboard!");
  };

  const handleJumpTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      setActiveId(id);
      setMobileOutlineOpen(false);
    }
  };

  const relatedPosts = BLOG_POSTS.filter((p) => p.slug !== post.slug);

  return (
    <div className="bg-background min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-[65vh] md:min-h-[72vh] flex items-end pt-36 md:pt-44 pb-12 md:pb-20 overflow-hidden">
        <img
          src={post.image}
          alt={post.title}
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-ink/35" />

        <div className="relative z-10 w-full">
          <div className="container">
            <ScrollReveal animation="fade-up">
              <Link
                to="/blog"
                className="inline-flex items-center gap-2 text-foreground/80 hover:text-foreground transition-colors mb-8 group"
              >
                <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
                Back to Journal
              </Link>
              <div className="flex flex-wrap items-center gap-4 mb-6">
                <Badge className="bg-accent text-accent-foreground border-none px-4 py-1.5 text-xs font-bold uppercase tracking-widest">
                  {post.category}
                </Badge>
                <div className="flex items-center gap-2 text-sm text-foreground/80 font-medium">
                  <Calendar className="h-4 w-4" />
                  {post.date}
                </div>
                <div className="flex items-center gap-2 text-sm text-foreground/80 font-medium">
                  <Clock className="h-4 w-4" />
                  {post.readTime}
                </div>
              </div>
              <h1 className="font-display font-bold text-4xl md:text-6xl lg:text-7xl text-foreground leading-tight max-w-4xl">
                {post.title}
              </h1>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Content Section with Left Outline Navigation */}
      <section className="py-14 md:py-24">
        <div className="container max-w-6xl">
          <div
            className={cn(
              "grid grid-cols-1 gap-10 lg:gap-14 xl:gap-16 items-start",
              outline.length > 0 && "lg:grid-cols-[270px_minmax(0,1fr)] xl:grid-cols-[290px_minmax(0,1fr)]"
            )}
          >
            {/* LEFT OUTLINE SIDEBAR (Desktop sticky + Mobile collapsible) */}
            {outline.length > 0 && (
              <aside aria-label="Article outline" className="lg:sticky lg:top-28">
                {/* Mobile collapsible header */}
                <div className="lg:hidden rounded-2xl border border-border bg-card overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setMobileOutlineOpen((prev) => !prev)}
                    aria-expanded={mobileOutlineOpen}
                    className="w-full px-5 py-4 flex items-center justify-between text-left"
                  >
                    <span className="inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.2em] text-foreground">
                      <List className="h-4 w-4 text-accent" />
                      In this guide ({outline.length})
                    </span>
                    <ChevronDown
                      className={cn(
                        "h-4 w-4 text-muted-foreground transition-transform duration-300",
                        mobileOutlineOpen && "rotate-180"
                      )}
                    />
                  </button>
                  {mobileOutlineOpen && (
                    <nav className="px-5 pb-5 pt-1 border-t border-border/60 max-h-72 overflow-y-auto">
                      <ul className="space-y-1">
                        {outline.map((item) => {
                          const isActive = activeId === item.id;
                          return (
                            <li key={item.id}>
                              <button
                                type="button"
                                onClick={() => handleJumpTo(item.id)}
                                className={cn(
                                  "w-full text-left py-1.5 pl-3 text-sm leading-snug transition-colors border-l-2",
                                  isActive
                                    ? "border-accent text-accent font-semibold"
                                    : "border-transparent text-muted-foreground hover:text-foreground"
                                )}
                              >
                                {item.text}
                              </button>
                            </li>
                          );
                        })}
                      </ul>
                    </nav>
                  )}
                </div>

                {/* Desktop sticky outline */}
                <div className="hidden lg:block rounded-2xl border border-border/80 bg-card/80 backdrop-blur-sm p-6 shadow-card">
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.22em] text-accent">
                      <List className="h-3.5 w-3.5" />
                      In this guide
                    </span>
                    <span className="text-[11px] font-medium tabular-nums text-muted-foreground">
                      {readProgress}%
                    </span>
                  </div>

                  {/* Reading progress bar */}
                  <div className="h-[2px] w-full bg-border/70 mb-5 overflow-hidden">
                    <div
                      className="h-full bg-accent transition-[width] duration-200 ease-out"
                      style={{ width: `${readProgress}%` }}
                    />
                  </div>

                  <nav className="max-h-[calc(100vh-14rem)] overflow-y-auto pr-1">
                    <ul className="space-y-1 border-l border-border/70">
                      {outline.map((item) => {
                        const isActive = activeId === item.id;
                        return (
                          <li key={item.id}>
                            <button
                              type="button"
                              onClick={() => handleJumpTo(item.id)}
                              className={cn(
                                "w-full text-left py-1.5 pl-4 -ml-px text-[13.5px] border-l-2 transition-all duration-200 leading-snug",
                                isActive
                                  ? "border-accent text-accent font-semibold"
                                  : "border-transparent text-muted-foreground hover:text-foreground hover:border-foreground/30"
                              )}
                            >
                              {item.text}
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  </nav>
                </div>
              </aside>
            )}

            {/* MAIN ARTICLE COLUMN */}
            <article id="blog-article-body" className="min-w-0 max-w-3xl">
              <div
                className="prose prose-lg max-w-none prose-headings:font-display prose-headings:font-bold prose-headings:text-foreground prose-h2:text-3xl prose-h2:mt-14 prose-h2:mb-4 prose-h2:pt-6 prose-h2:border-t prose-h2:border-border/60 first:prose-h2:mt-8 first:prose-h2:pt-0 first:prose-h2:border-t-0 prose-h3:text-2xl prose-h3:mt-9 prose-h3:mb-3 prose-p:text-foreground/85 prose-p:leading-relaxed prose-a:text-accent prose-a:font-semibold prose-a:underline prose-a:underline-offset-4 hover:prose-a:text-accent/80 prose-ul:my-6 prose-li:text-foreground/85 prose-li:marker:text-accent prose-img:rounded-2xl prose-img:shadow-elegant prose-img:my-10 prose-figcaption:text-center prose-figcaption:italic prose-figcaption:text-muted-foreground prose-strong:text-foreground"
                dangerouslySetInnerHTML={{ __html: renderedHtml }}
              />

              {/* Footer sharing */}
              <div className="mt-16 pt-10 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-6">
                <div className="flex items-center gap-4">
                  <span className="text-sm font-bold uppercase tracking-widest text-muted-foreground">Share story</span>
                  <div className="flex gap-2">
                    <Button variant="outline" size="icon" className="rounded-full hover:bg-accent hover:text-accent-foreground" onClick={handleCopyLink}>
                      <LinkIcon className="h-4 w-4" />
                    </Button>
                    <Button variant="outline" size="icon" className="rounded-full hover:bg-blue-600 hover:text-white border-none">
                      <Facebook className="h-4 w-4" />
                    </Button>
                    <Button variant="outline" size="icon" className="rounded-full hover:bg-sky-500 hover:text-white border-none">
                      <Twitter className="h-4 w-4" />
                    </Button>
                  </div>
                </div>

                <Link to="/plan" className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-accent text-accent-foreground px-8 py-4 rounded-full font-bold transition-all shadow-xl hover:-translate-y-1">
                  Start your own journey
                </Link>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* More Stories */}
      {relatedPosts.length > 0 && (
        <section className="py-24 bg-muted/20">
          <div className="container">
            <div className="flex items-end justify-between mb-12">
              <div>
                <h2 className="font-display font-bold text-3xl md:text-4xl mb-4">Keep Reading</h2>
                <p className="text-muted-foreground">More dispatches from the heart of Tanzania.</p>
              </div>
              <Link to="/blog" className="hidden sm:flex items-center gap-2 text-accent font-bold uppercase tracking-widest text-xs hover:gap-3 transition-all">
                View all stories <ArrowLeft className="h-4 w-4 rotate-180" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {relatedPosts.slice(0, 3).map((p, i) => (
                <ScrollReveal key={p.id} animation="fade-up" delay={i * 100}>
                  <Link to={`/blog/${p.slug}`} className="group block h-full">
                    <article className="bg-background rounded-3xl overflow-hidden border border-border/50 shadow-elegant hover:shadow-card-hover transition-all duration-500 h-full flex flex-col">
                      <div className="aspect-[16/10] overflow-hidden">
                        <img
                          src={p.image}
                          alt={p.title}
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                        />
                      </div>
                      <div className="p-8 flex-1 flex flex-col">
                        <div className="flex items-center gap-3 mb-4">
                          <Badge variant="outline" className="text-[9px] uppercase tracking-widest font-bold px-2 py-0.5">
                            {p.category}
                          </Badge>
                          <span className="text-[10px] text-muted-foreground uppercase tracking-widest">{p.date}</span>
                        </div>
                        <h3 className="font-display font-bold text-xl mb-4 text-foreground group-hover:text-accent transition-colors line-clamp-2">
                          {p.title}
                        </h3>
                        <p className="text-muted-foreground text-sm line-clamp-2 mb-6">
                          {p.excerpt}
                        </p>
                        <div className="mt-auto text-accent font-bold text-[10px] uppercase tracking-widest flex items-center gap-2">
                          Read story <ArrowLeft className="h-3.5 w-3.5 rotate-180" />
                        </div>
                      </div>
                    </article>
                  </Link>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
};

export default BlogPost;
