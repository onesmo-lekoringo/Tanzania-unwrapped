import React from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Sun, CloudRain, Wind, Calendar } from "lucide-react";
import { cn } from "@/lib/utils";

interface MonthData {
  id: string;
  month: string;
  season: "Dry Season" | "Rainy Season" | "Shoulder Season";
  title: string;
  description: string;
}

const months: MonthData[] = [
  {
    id: "jan",
    month: "Jan",
    season: "Dry Season",
    title: "The Great Migration: Calving Season",
    description: "The Great Migration is in the Southern Serengeti for calving season. Expect warm days and incredible predator sightings as thousands of wildebeest are born daily.",
  },
  {
    id: "feb",
    month: "Feb",
    season: "Dry Season",
    title: "Peak Wildlife Viewing",
    description: "Calving season is at its peak. This is arguably the best time for predator action in the Serengeti, with lions and cheetahs taking advantage of the abundance of young prey.",
  },
  {
    id: "mar",
    month: "Mar",
    season: "Shoulder Season",
    title: "Lush Landscapes & Lower Rates",
    description: "Rains begin to gather, making the landscapes lush and green. A quieter time with fewer crowds, offering a more intimate safari experience at better rates.",
  },
  {
    id: "apr",
    month: "Apr",
    season: "Rainy Season",
    title: "The Emerald Season",
    description: "The 'long rains' bring life giving water. The dust settles, the air is clear, and the savanna is intensely green. Ideal for those seeking solitude and budget friendly travel.",
  },
  {
    id: "may",
    month: "May",
    season: "Rainy Season",
    title: "A Photographer's Dream",
    description: "Dramatic skies and vibrant greenery provide a stunning backdrop for photography. Migratory birds are plentiful, and the parks feel like your own private wilderness.",
  },
  {
    id: "jun",
    month: "Jun",
    season: "Dry Season",
    title: "Crisp Air & Clear Skies",
    description: "The transition to the long dry season begins. The air is cool and crisp, and wildlife starts congregating around permanent water sources, making sightings easier.",
  },
  {
    id: "jul",
    month: "Jul",
    season: "Dry Season",
    title: "River Crossings Begin",
    description: "Peak safari season. The Great Migration moves towards the Northern Serengeti, and the first of the dramatic Mara River crossings typically begin this month.",
  },
  {
    id: "aug",
    month: "Aug",
    season: "Dry Season",
    title: "High Action in the North",
    description: "Excellent wildlife viewing across all parks. River crossings are frequent and dramatic, and the weather is pleasantly cool perfect for long game drives.",
  },
  {
    id: "sep",
    month: "Sep",
    season: "Dry Season",
    title: "Peak Safari Conditions",
    description: "The migration remains in the north. While dry and dusty, wildlife viewing is at its absolute best as animals are forced to stay near water sources.",
  },
  {
    id: "oct",
    month: "Oct",
    season: "Dry Season",
    title: "Best of Both Worlds",
    description: "The migration starts moving south. It's a fantastic time for Zanzibar's beaches and trekking Kilimanjaro before the 'short rains' potentially begin.",
  },
  {
    id: "nov",
    month: "Nov",
    season: "Shoulder Season",
    title: "The Arrival of Short Rains",
    description: "Short, refreshing bursts of rain. The savanna turns green again almost overnight, and new life begins to emerge across the national parks.",
  },
  {
    id: "dec",
    month: "Dec",
    season: "Shoulder Season",
    title: "Festive & Vibrant",
    description: "Warm weather returns. The migration continues its journey south towards the Serengeti plains. A vibrant, festive time to experience the bush in bloom.",
  },
];

const MonthGuide = () => {
  const currentMonthId = months[new Date().getMonth()]?.id ?? "jan";

  const getSeasonIcon = (season: string) => {
    switch (season) {
      case "Dry Season":
        return <Sun className="h-4 w-4 text-amber-500" />;
      case "Rainy Season":
        return <CloudRain className="h-4 w-4 text-blue-500" />;
      case "Shoulder Season":
        return <Wind className="h-4 w-4 text-teal-500" />;
      default:
        return <Calendar className="h-4 w-4 text-muted-foreground" />;
    }
  };

  const getSeasonBadgeClass = (season: string) => {
    switch (season) {
      case "Dry Season":
        return "bg-amber-100 text-amber-800 border-amber-200";
      case "Rainy Season":
        return "bg-blue-100 text-blue-800 border-blue-200";
      case "Shoulder Season":
        return "bg-teal-100 text-teal-800 border-teal-200";
      default:
        return "bg-muted text-muted-foreground";
    }
  };

  return (
    <div className="w-full max-w-5xl mx-auto px-4">
      <Tabs defaultValue={currentMonthId} className="w-full">
        <div className="relative mb-12">
          {/* Scrollable container for tabs on mobile */}
          <div className="overflow-x-auto pb-4 no-scrollbar">
            <TabsList className="h-auto p-1 bg-muted/30 backdrop-blur-sm border border-border/50 rounded-full inline-flex md:flex w-max md:w-full min-w-full justify-between">
              {months.map((m) => (
                <TabsTrigger
                  key={m.id}
                  value={m.id}
                  className={cn(
                    "rounded-full px-4 py-2 text-sm font-medium transition-all",
                    "data-[state=active]:bg-accent data-[state=active]:text-accent-foreground data-[state=active]:shadow-md",
                    "hover:text-foreground/80"
                  )}
                >
                  {m.month}
                </TabsTrigger>
              ))}
            </TabsList>
          </div>
        </div>

        {months.map((m) => (
          <TabsContent
            key={m.id}
            value={m.id}
            className="animate-in fade-in slide-in-from-bottom-4 duration-500"
          >
            <div className="bg-background/60 backdrop-blur-md rounded-3xl p-8 md:p-12 border border-border/50 shadow-elegant relative overflow-hidden group">
              {/* Decorative element */}
              <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
                <Calendar className="h-32 w-32 rotate-12" />
              </div>

              <div className="relative z-10">
                <div className="flex flex-wrap items-center gap-3 mb-6">
                  <Badge 
                    variant="outline" 
                    className={cn("flex items-center gap-1.5 px-3 py-1 font-semibold uppercase tracking-wider text-[10px]", getSeasonBadgeClass(m.season))}
                  >
                    {getSeasonIcon(m.season)}
                    {m.season}
                  </Badge>
                </div>

                <h3 className="font-display font-bold text-3xl md:text-5xl mb-6 text-foreground leading-tight">
                  {m.title}
                </h3>

                <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-3xl">
                  {m.description}
                </p>
                
                <div className="mt-10 pt-10 border-t border-border/50 flex flex-wrap gap-10">
                  <div>
                    <span className="block text-[10px] uppercase tracking-[0.2em] text-muted-foreground mb-2">Recommended for</span>
                    <span className="font-semibold text-foreground">Wildlife & Migration</span>
                  </div>
                  <div>
                    <span className="block text-[10px] uppercase tracking-[0.2em] text-muted-foreground mb-2">Crowds</span>
                    <span className="font-semibold text-foreground">
                      {m.season === "Dry Season" ? "High" : m.season === "Rainy Season" ? "Very Low" : "Moderate"}
                    </span>
                  </div>
                  <div>
                    <span className="block text-[10px] uppercase tracking-[0.2em] text-muted-foreground mb-2">Weather</span>
                    <span className="font-semibold text-foreground">
                      {m.id === "jan" || m.id === "feb" ? "Warm & Sunny" : m.season === "Rainy Season" ? "Tropical Rains" : "Mild & Dry"}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
};

export default MonthGuide;
