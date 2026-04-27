import * as React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ExternalLink } from "lucide-react";
import SectionHeader from "@/components/SectionHeader";
import ReviewCard from "@/components/ReviewCard";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

const REVIEWS = [
  {
    name: "Jacob Granger",
    date: "1 month ago",
    rating: 5,
    text: "The best safari in Africa! Professional guides, custom 4x4s, and incredible animal sightings. Highly recommended for anyone wanting an authentic Tanzanian experience.",
  },
  {
    name: "Hae-young Shin",
    date: "2 months ago",
    rating: 5,
    text: "It was a wonderful experience. Heinrich and his team were so helpful from the planning phase to the end of the trip. Every detail was perfect.",
  },
  {
    name: "Sarah & James",
    date: "3 months ago",
    rating: 5,
    text: "Heinrich and his team didn't just give us a safari. They gave us a side of Tanzania we could never have found alone.",
  },
  {
    name: "koh soomie",
    date: "5 months ago",
    rating: 5,
    text: "We had a great time exploring Tanzania with Heinrich. He knows all the best spots and made us feel safe throughout the entire journey.",
  },
  {
    name: "Flower Friends",
    date: "6 months ago",
    rating: 5,
    text: "Highly recommend Tanzania Unwrapped! They provide exceptional service and local expertise that you won't find anywhere else in the region.",
  },
];

const ReviewsSection = () => {
  return (
    <section className="py-24 md:py-36 bg-muted/40 overflow-hidden">
      <div className="container">
        <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-16">
          <div className="max-w-2xl">
            <SectionHeader
              eyebrow="Guest Experiences"
              title="What our guests say."
              description="Real moments from the savanna, the summit, and the shore. We're proud to maintain a 5.0 rating from travelers across the globe."
              className="text-left mb-0"
            />
          </div>
          <div className="flex flex-col items-center md:items-end gap-4">
            <div className="flex flex-col items-end">
              <div className="flex gap-0.5 mb-1">
                {[...Array(5)].map((_, i) => (
                  <div key={i} className="h-4 w-4 bg-amber-400 rounded-sm" />
                ))}
              </div>
              <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">5.0 Star Rating on Google</span>
            </div>
            <div className="flex flex-wrap gap-3">
              <a 
                href="https://search.google.com/local/writereview?placeid=ChIJoUVcTisRNxgRdqrZwtgYOnE" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-border text-[10px] font-bold uppercase tracking-widest hover:bg-muted transition-colors shadow-sm"
              >
                Leave a review <ExternalLink className="h-3 w-3" />
              </a>
              <a 
                href="https://www.google.com/maps/place/?q=place_id:ChIJoUVcTisRNxgRdqrZwtgYOnE" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent text-accent-foreground text-[10px] font-bold uppercase tracking-widest hover:bg-accent/90 transition-colors shadow-sm"
              >
                Read all reviews <ArrowRight className="h-3 w-3" />
              </a>
            </div>
          </div>
        </div>

        <div className="px-12">
            <Carousel
                opts={{
                    align: "start",
                    loop: true,
                }}
                className="w-full"
            >
                <CarouselContent className="-ml-4 md:-ml-8">
                    {REVIEWS.map((review, index) => (
                    <CarouselItem key={index} className="pl-4 md:pl-8 md:basis-1/2 lg:basis-1/3">
                        <ReviewCard {...review} />
                    </CarouselItem>
                    ))}
                </CarouselContent>
                <CarouselPrevious className="hidden md:flex -left-16" />
                <CarouselNext className="hidden md:flex -right-16" />
            </Carousel>
        </div>
      </div>
    </section>
  );
};

export default ReviewsSection;
