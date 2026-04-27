import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

interface ReviewCardProps {
  name: string;
  date: string;
  rating: number;
  text: string;
  avatar?: string;
  className?: string;
}

const ReviewCard = ({ name, date, rating, text, avatar, className }: ReviewCardProps) => {
  return (
    <div className={cn(
      "bg-background border border-border/50 rounded-2xl p-8 shadow-elegant flex flex-col h-full transition-all duration-300 hover:shadow-card-hover group",
      className
    )}>
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-4">
          <div className="h-12 w-12 rounded-full bg-accent/10 border border-accent/20 flex items-center justify-center overflow-hidden shrink-0">
            {avatar ? (
              <img src={avatar} alt={name} className="h-full w-full object-cover" />
            ) : (
              <span className="font-display font-bold text-accent text-lg">{name.charAt(0)}</span>
            )}
          </div>
          <div>
            <h4 className="font-display font-bold text-lg text-foreground group-hover:text-accent transition-colors">{name}</h4>
            <p className="text-[10px] uppercase tracking-widest text-muted-foreground">{date}</p>
          </div>
        </div>
        <div className="hidden sm:block">
          <svg viewBox="0 0 24 24" className="h-5 w-5 text-muted-foreground/30 fill-current">
            <path d="M12.48 10.92v3.28h7.84c-.24 1.84-2.16 5.44-7.84 5.44-4.88 0-8.88-4.08-8.88-9s4-9 8.88-9c2.8 0 4.64 1.2 5.76 2.24l2.64-2.56C19.04 1.84 16.08 0 12.48 0 5.84 0 0 5.84 0 13s5.84 13 12.48 13c6.88 0 11.52-4.88 11.52-11.44 0-.8-.08-1.36-.24-2.08H12.48z"/>
          </svg>
        </div>
      </div>

      <div className="flex gap-0.5 mb-5">
        {[...Array(5)].map((_, i) => (
          <Star 
            key={i} 
            className={cn(
              "h-4 w-4", 
              i < rating ? "text-amber-400 fill-amber-400" : "text-muted/30 fill-muted/30"
            )} 
          />
        ))}
      </div>

      <blockquote className="flex-1">
        <p className="text-muted-foreground leading-relaxed italic line-clamp-4">
          "{text}"
        </p>
      </blockquote>

      <div className="mt-8 pt-6 border-t border-border/50 flex items-center justify-between">
        <a 
          href="https://www.google.com/maps/place/?q=place_id:ChIJoUVcTisRNxgRdqrZwtgYOnE" 
          target="_blank" 
          rel="noopener noreferrer"
          className="text-[9px] uppercase tracking-[0.2em] font-bold text-muted-foreground/60 hover:text-accent transition-colors"
        >
          Verified Google Review
        </a>
        <div className="flex gap-1 items-center">
            <div className="h-1 w-1 rounded-full bg-emerald-500" />
            <span className="text-[8px] uppercase tracking-wider text-emerald-600 font-bold">Latest Guests</span>
        </div>
      </div>
    </div>
  );
};

export default ReviewCard;
