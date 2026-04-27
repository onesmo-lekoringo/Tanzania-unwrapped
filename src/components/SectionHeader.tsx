import { cn } from "@/lib/utils";

interface Props {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  variant?: "light" | "dark";
}

const SectionHeader = ({ eyebrow, title, description, align = "left", variant = "light" }: Props) => {
  return (
    <div className={align === "center" ? "text-center max-w-3xl mx-auto" : "max-w-3xl"}>
      {eyebrow && (
        <div className="inline-flex items-center gap-2 mb-5">
          <span className="h-px w-10 bg-accent" />
          <span className="text-xs uppercase tracking-[0.3em] text-accent font-semibold">{eyebrow}</span>
        </div>
      )}
      <h2 className={cn(
        "font-display font-bold text-4xl md:text-huge text-balance break-words leading-tight",
        variant === "dark" ? "text-cream" : "text-foreground"
      )}>
        {title}
      </h2>
      {description && (
        <p className={cn(
          "mt-6 text-lg md:text-xl leading-relaxed",
          variant === "dark" ? "text-cream/70" : "text-muted-foreground"
        )}>
          {description}
        </p>
      )}
    </div>
  );
};

export default SectionHeader;
