import { useParams, Link, useNavigate } from "react-router-dom";
import { useEffect } from "react";
import { BLOG_POSTS } from "@/data/blogPosts";
import { ScrollReveal } from "@/components/ScrollReveal";
import { Button } from "@/components/ui/button";
import { Calendar, Clock, ArrowLeft, Share2, Facebook, Twitter, Link as LinkIcon } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";

const BlogPost = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const post = BLOG_POSTS.find((p) => p.slug === slug);

  useEffect(() => {
    if (post) {
      document.title = post.metaTitle;
      const metaDescription = document.querySelector('meta[name="description"]');
      if (metaDescription) {
        metaDescription.setAttribute("content", post.metaDescription);
      }
    } else {
      // If post not found, navigate back to blog listing
      const timer = setTimeout(() => {
        if (!post) navigate("/blog");
      }, 100);
      return () => clearTimeout(timer);
    }
  }, [post, navigate]);

  if (!post) return null;

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    toast.success("Link copied to clipboard!");
  };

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

      {/* Content Section */}
      <section className="py-16 md:py-24">
        <div className="container max-w-4xl">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto] gap-16">
            {/* Main Content */}
            <div>
              <div 
                className="prose prose-lg max-w-none prose-headings:font-display prose-headings:font-bold prose-headings:text-foreground prose-h2:text-3xl prose-h2:mt-12 prose-h2:mb-4 prose-h3:text-2xl prose-h3:mt-8 prose-h3:mb-3 prose-p:text-foreground/80 prose-p:leading-relaxed prose-a:text-accent prose-a:font-semibold prose-a:underline prose-a:underline-offset-4 hover:prose-a:text-accent/80 prose-ul:my-6 prose-li:text-foreground/80 prose-li:marker:text-accent prose-img:rounded-3xl prose-img:shadow-elegant prose-img:my-10 prose-figcaption:text-center prose-figcaption:italic prose-figcaption:text-muted-foreground prose-strong:text-foreground"
                dangerouslySetInnerHTML={{ __html: post.content }}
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
            </div>

            {/* Sidebar / Recommended */}
            <aside className="lg:w-64 space-y-12">
              <ScrollReveal animation="fade-up" delay={400}>
                <div className="bg-muted/30 rounded-3xl p-8 border border-border/50 sticky top-32">
                  <h4 className="font-display font-bold text-xl mb-6">Expert Insight</h4>
                  <div className="space-y-6">
                    <p className="text-sm text-muted-foreground leading-relaxed italic">
                      "At Tanzania Unwrapped, we believe the best stories aren't just seen—they're lived. This guide is built on over 15 years of local expertise."
                    </p>
                    <div className="flex items-center gap-3 pt-4 border-t border-border/50">
                      <div className="h-10 w-10 rounded-full bg-accent/20 flex items-center justify-center font-bold text-accent">
                        TU
                      </div>
                      <div>
                        <div className="text-sm font-bold">The Team</div>
                        <div className="text-xs text-muted-foreground">Arusha, TZ</div>
                      </div>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            </aside>
          </div>
        </div>
      </section>

      {/* More Stories */}
      {BLOG_POSTS.filter((p) => p.slug !== post.slug).length > 0 && (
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
              {BLOG_POSTS
                .filter((p) => p.slug !== post.slug)
                .slice(0, 3)
                .map((p, i) => (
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
