import { Link } from "react-router-dom";
import { ArrowRight, Calendar, Clock } from "lucide-react";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";

interface BlogCardProps {
  image: string;
  category: string;
  date: string;
  readTime: string;
  title: string;
  excerpt: string;
  slug: string;
  featured?: boolean;
}

const BlogCard = ({ 
  image, 
  category, 
  date, 
  readTime, 
  title, 
  excerpt, 
  slug, 
  featured = false 
}: BlogCardProps) => {
  if (featured) {
    return (
      <article className="group relative grid md:grid-cols-2 gap-8 md:gap-12 items-center bg-card rounded-3xl overflow-hidden border border-border/50 shadow-elegant hover:shadow-2xl hover:shadow-accent/10 transition-all duration-500">
        <div className="aspect-[16/10] md:aspect-auto h-full overflow-hidden relative">
          <img 
            src={image} 
            alt={title} 
            className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" 
          />
          <div className="absolute inset-0 bg-gradient-to-r from-ink/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
        </div>
        <div className="p-8 md:p-12">
          <div className="flex flex-wrap items-center gap-6 mb-8">
            <Badge variant="secondary" className="bg-accent text-accent-foreground px-4 py-1.5 text-[10px] uppercase tracking-[0.2em] font-black shadow-lg">
              Featured Story
            </Badge>
            <div className="flex items-center gap-2 text-[10px] text-muted-foreground uppercase tracking-[0.2em] font-bold">
              <Calendar className="h-3.5 w-3.5 text-accent" />
              {date}
            </div>
            <div className="flex items-center gap-2 text-[10px] text-muted-foreground uppercase tracking-[0.2em] font-bold">
              <Clock className="h-3.5 w-3.5 text-accent" />
              {readTime}
            </div>
          </div>
          <h2 className="font-display font-black text-3xl md:text-6xl mb-6 text-foreground leading-[1.1] group-hover:text-accent transition-colors duration-500 text-balance">
            {title}
          </h2>
          <p className="text-muted-foreground text-lg md:text-xl leading-relaxed mb-10 max-w-xl">
            {excerpt}
          </p>
          <Link 
            to={`/blog/${slug}`} 
            className="inline-flex items-center gap-4 text-accent font-black uppercase tracking-[0.3em] text-xs group/btn transition-all"
          >
            <span className="pb-1 border-b-2 border-accent group-hover/btn:border-foreground transition-colors">Read Full Story</span>
            <ArrowRight className="h-5 w-5 transition-transform group-hover/btn:translate-x-3" />
          </Link>
        </div>
      </article>
    );
  }

  return (
    <article className="group bg-card rounded-2xl overflow-hidden border border-border/50 shadow-elegant hover:shadow-2xl hover:shadow-accent/10 transition-all duration-500 flex flex-col h-full">
      <div className="aspect-[16/10] overflow-hidden relative">
        <img 
          src={image} 
          alt={title} 
          className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" 
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent opacity-40 group-hover:opacity-20 transition-opacity duration-500" />
      </div>
      <div className="p-8 flex-1 flex flex-col">
        <div className="flex items-center gap-3 mb-5">
          <Badge variant="outline" className="text-[9px] uppercase tracking-[0.2em] font-black px-3 py-1 bg-accent/5 border-accent/20 text-accent">
            {category}
          </Badge>
          <div className="flex items-center gap-1.5 text-[10px] text-muted-foreground uppercase tracking-widest font-medium">
            <Calendar className="h-3 w-3" />
            {date}
          </div>
        </div>
        <h3 className="font-display font-black text-2xl mb-4 text-foreground leading-tight group-hover:text-accent transition-colors flex-1 text-balance">
          {title}
        </h3>
        <p className="text-muted-foreground text-sm leading-relaxed mb-8 line-clamp-3">
          {excerpt}
        </p>
        <Link 
          to={`/blog/${slug}`} 
          className="mt-auto inline-flex items-center gap-3 text-accent font-black uppercase tracking-[0.2em] text-[10px] group/btn transition-all"
        >
          <span className="pb-0.5 border-b-2 border-accent group-hover/btn:border-foreground transition-colors">Read full story</span>
          <ArrowRight className="h-4 w-4 transition-transform group-hover/btn:translate-x-2" />
        </Link>
      </div>
    </article>
  );
};

export default BlogCard;
