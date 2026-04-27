import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface Props {
  image: string;
  eyebrow?: string;
  title: string;
  description: string;
  href: string;
  size?: "default" | "tall" | "wide";
  className?: string;
  badge?: string;
  highlights?: string[];
}

const DestinationCard = ({ image, eyebrow, title, description, href, size = "default", className, badge, highlights }: Props) => {
  const sizeClass =
    size === "tall" ? "md:row-span-2 aspect-[3/4] md:aspect-auto md:min-h-[640px]" :
    size === "wide" ? "md:col-span-2 aspect-[16/9]" :
    "aspect-[4/5]";

  return (
    <Link
      to={href}
      className={cn(
        "group relative block overflow-hidden rounded-2xl shadow-elegant border border-white/10 transition-all duration-500 hover:shadow-2xl hover:shadow-accent/20", 
        sizeClass, 
        className
      )}
    >
      <div className="absolute inset-0 image-zoom">
        <img src={image} alt={title} loading="lazy" className="w-full h-full object-cover" />
      </div>
      
      {/* Dynamic Overlay System */}
      <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/20 to-ink/40 opacity-80 group-hover:opacity-90 transition-opacity duration-500" />
      <div className="absolute inset-0 bg-gradient-to-b from-ink/30 via-transparent to-transparent opacity-60" />
      
      <div className="absolute inset-0 p-8 md:p-10 flex flex-col justify-end text-cream z-10">
        <div className="flex flex-wrap items-center gap-3 mb-4">
          {eyebrow && (
            <span className="text-[10px] md:text-xs uppercase tracking-[0.4em] text-accent font-bold drop-shadow-md">
              {eyebrow}
            </span>
          )}
          {badge && (
            <span className="ml-auto text-[9px] md:text-[10px] uppercase tracking-widest font-black bg-accent text-accent-foreground px-3 py-1.5 rounded-full shadow-lg">
              {badge}
            </span>
          )}
        </div>
        
        <h3 className="font-display font-black text-3xl md:text-5xl leading-[0.95] mb-4 text-balance text-shadow-hero group-hover:scale-[1.02] transition-transform duration-500 origin-left">
          {title}
        </h3>
        
        <p className="text-cream/90 max-w-md mb-6 text-sm md:text-lg leading-relaxed line-clamp-3">
          {description}
        </p>
        
        {highlights && highlights.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-8 opacity-90 group-hover:opacity-100 transition-opacity">
            {highlights.map((h) => (
              <span
                key={h}
                className="text-[9px] md:text-[10px] uppercase tracking-widest font-bold bg-white/10 backdrop-blur-md border border-white/20 text-cream px-3 py-1.5 rounded-full shadow-sm"
              >
                {h}
              </span>
            ))}
          </div>
        )}
        
        <div className="flex items-center gap-3 text-xs md:text-sm font-black uppercase tracking-[0.2em] text-accent group-hover:text-cream transition-colors duration-300">
          <span className="pb-0.5 border-b-2 border-accent group-hover:border-cream transition-colors">Discover</span>
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-2" />
        </div>
      </div>
      
      {/* Subtle border shine on hover */}
      <div className="absolute inset-0 border-2 border-accent/0 group-hover:border-accent/20 rounded-2xl transition-colors duration-500 pointer-events-none" />
    </Link>
  );
};

export default DestinationCard;
