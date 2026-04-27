import { useState } from "react";
import SectionHeader from "@/components/SectionHeader";
import BlogCard from "@/components/BlogCard";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { ScrollReveal } from "@/components/ScrollReveal";
import { BLOG_POSTS, BLOG_CATEGORIES } from "@/data/blogPosts";

const Blog = () => {
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const filteredPosts = BLOG_POSTS.filter(post => 
    activeCategory === "All" || post.category === activeCategory
  );

  const featuredPost = filteredPosts.find(post => post.featured) || (filteredPosts.length > 0 ? filteredPosts[0] : null);
  const regularPosts = filteredPosts.filter(post => post.id !== featuredPost?.id);


  return (
    <div className="bg-background pt-32 pb-24 md:pt-48 md:pb-36">
      <div className="container">
        {/* Header Section */}
        <section className="mb-20">
          <ScrollReveal>
            <SectionHeader
              eyebrow="Stories from Origin"
              title="Tanzania, unwrapped & told with depth."
              description="Our journal is where we share the quiet moments, the expert insights, and the practical travel wisdom we've gathered over decades in the bush."
            />
          </ScrollReveal>
        </section>

        {/* Category Filters */}
        <ScrollReveal className="flex flex-wrap justify-center gap-3 mb-16" animation="fade-up" delay={100}>
          {BLOG_CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={cn(
                "px-6 py-2 rounded-full border text-sm font-semibold transition-all duration-300",
                activeCategory === cat
                  ? "bg-accent border-accent text-accent-foreground shadow-lg shadow-accent/20"
                  : "bg-transparent border-border text-muted-foreground hover:border-accent/40 hover:text-foreground"
              )}
            >
              {cat}
            </button>
          ))}
        </ScrollReveal>

        {/* Blog Content */}
        <div className="space-y-12">
          {/* Featured Post */}
          {featuredPost && (
            <ScrollReveal className="mb-20" animation="fade-up" delay={200}>
              <BlogCard {...featuredPost} />
            </ScrollReveal>
          )}

          {/* Post Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
            {regularPosts.map((post, i) => (
              <ScrollReveal key={post.id} animation="fade-up" delay={i * 50 + 300}>
                <BlogCard {...post} />
              </ScrollReveal>
            ))}
          </div>

          {filteredPosts.length === 0 && (
            <div className="text-center py-20 bg-muted/30 rounded-3xl border border-dashed border-border">
              <p className="text-muted-foreground text-lg italic">
                No stories found in this category yet. Check back soon!
              </p>
              <Button 
                variant="link" 
                onClick={() => setActiveCategory("All")}
                className="mt-4 text-accent"
              >
                Show all stories
              </Button>
            </div>
          )}
        </div>
      </div>

    </div>
  );
};

export default Blog;
