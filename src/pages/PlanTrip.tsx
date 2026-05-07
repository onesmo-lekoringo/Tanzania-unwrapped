import { useState, useEffect } from "react";
import { useLocation, Link } from "react-router-dom";
import SectionHeader from "@/components/SectionHeader";
import { 
  Trees, 
  Mountain, 
  Waves, 
  Users, 
  User, 
  Heart, 
  Clock, 
  ShieldCheck, 
  ArrowRight, 
  ArrowLeft,
  Send,
  Sparkles,
  Map,
  Compass,
  Plus,
  Minus
} from "lucide-react";
import { cn } from "@/lib/utils";
import { toast } from "sonner";
import { Progress } from "@/components/ui/progress";
import { Slider } from "@/components/ui/slider";
import { DollarSign, Gem, Hotel } from "lucide-react";
import { ScrollReveal } from "@/components/ScrollReveal";

const STEPS = [
  { id: 1, title: "Interests", description: "What are you dreaming of?" },
  { id: 2, title: "The Crew", description: "Who are you traveling with?" },
  { id: 3, title: "The Style", description: "Duration and comfort" },
  { id: 4, title: "Budget", description: "What is your budget?" },
  { id: 5, title: "Contact", description: "Where should we send your plan?" },
];

const PlanTrip = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const location = useLocation();
  const packageData = location.state?.package;
  const isPackageMode = !!packageData;

  const [step, setStep] = useState(isPackageMode ? 2 : 1);
  const [selections, setSelections] = useState({
    interests: [] as string[],
    group: "",
    duration: packageData?.duration || "",
    comfort: packageData?.comfort || "",
    budget: packageData?.price ? parseInt(packageData.price.replace(/[^0-9]/g, "")) : 5000,
    travelerCount: 2,
    name: "",
    email: "",
    notes: "",
  });

  const nextStep = () => {
    if (isPackageMode) {
      if (step === 2) setStep(5);
    } else {
      setStep((s) => Math.min(s + 1, 5));
    }
  };

  const prevStep = () => {
    if (isPackageMode) {
      if (step === 5) setStep(2);
    } else {
      setStep((s) => Math.max(s - 1, 1));
    }
  };

  const toggleInterest = (id: string) => {
    setSelections((prev) => ({
      ...prev,
      interests: prev.interests.includes(id)
        ? prev.interests.filter((i) => i !== id)
        : [...prev.interests, id],
    }));
  };

  const setGroup = (group: string) => {
    let count = selections.travelerCount;
    if (group === "solo") count = 1;
    if (group === "couple") count = 2;
    setSelections({ ...selections, group, travelerCount: count });
  };
  const setDuration = (duration: string) => setSelections({ ...selections, duration });
  const setComfort = (comfort: string) => setSelections({ ...selections, comfort });
  const setBudget = (budget: number) => setSelections({ ...selections, budget });
  const setTravelerCount = (count: number) => setSelections({ ...selections, travelerCount: Math.max(1, count) });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const payload = {
      name: selections.name,
      email: selections.email,
      interests: selections.interests.map(i => {
        const labels: Record<string, string> = {
          safari: "Wildlife Safari",
          kili: "Kilimanjaro Trek",
          zanzibar: "Zanzibar Beaches",
          culture: "Cultural Immersion"
        };
        return labels[i] || i;
      }).join(", "),
      group: selections.group,
      travelerCount: selections.travelerCount,
      duration: selections.duration,
      comfort: selections.comfort,
      budget: selections.budget,
      notes: selections.notes,
      packageTitle: isPackageMode && packageData ? packageData.title : "",
    };

    try {
      const response = await fetch("/contact_form.php", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error("Failed to send proposal");
      }

      toast.success("Asante! Your enquiry has been sent to our experts.");
      setSelections({
        interests: [],
        group: "",
        duration: "",
        comfort: "",
        budget: 5000,
        travelerCount: 2,
        name: "",
        email: "",
        notes: "",
      });
      setStep(1);
    } catch (error) {
      console.error("Submission Error:", error);
      toast.error("Oops! Something went wrong. Please try again later.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const currentStepInfo = STEPS.find(s => s.id === step);
  const totalSteps = isPackageMode ? 2 : 5;
  const currentStepIndex = isPackageMode ? (step === 2 ? 1 : 2) : step;
  const progress = (currentStepIndex / totalSteps) * 100;

  return (
    <div className="bg-background min-h-screen pt-32 pb-24 md:pt-48 md:pb-36">
      <div className="container max-w-4xl">
        <div className="mb-12">
          <Link 
            to={isPackageMode && packageData.slug ? `/packages/${packageData.slug}` : "/packages"} 
            state={{ category: isPackageMode ? packageData.categoryId : undefined }}
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors group"
          >
            <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
            {isPackageMode ? `Back to ${packageData.title}` : "Back to all tours"}
          </Link>
          <ScrollReveal className="text-center mt-12">
            <SectionHeader
              eyebrow="Trip Designer"
              title="Design your perfect Tanzanian journey."
              description="Answer a few visual questions and our local experts will hand craft a suggested itinerary just for you."
            />
          </ScrollReveal>
        </div>

        {/* PROGRESS BAR */}
        <div className="mb-16 space-y-4">
          <div className="flex justify-between text-xs uppercase tracking-widest text-muted-foreground font-bold">
            <span>Step {currentStepIndex} of {totalSteps}</span>
            <span>{currentStepInfo?.title}</span>
          </div>
          <Progress value={progress} className="h-1.5" />
        </div>

        <ScrollReveal className="bg-card border border-border/50 rounded-3xl p-8 md:p-12 shadow-elegant relative overflow-hidden" animation="fade-up" delay={200}>
          {isPackageMode && (
            <div className="mb-10 p-6 bg-accent/5 border border-accent/20 rounded-2xl flex items-center gap-4">
              <Compass className="h-10 w-10 text-accent transition-transform hover:rotate-12 duration-500" />
              <div>
                <h4 className="font-display font-bold text-xl leading-tight">Enquiring about: {packageData.title}</h4>
                <p className="text-sm text-muted-foreground mt-1">
                  {packageData.duration} • {packageData.comfort} • {packageData.price}
                </p>
              </div>
            </div>
          )}
          {/* STEP 1: INTERESTS */}
          {step === 1 && (
            <div className="animate-in fade-in slide-in-from-right-8 duration-500">
              <h3 className="font-display font-bold text-3xl mb-8 flex items-center gap-3">
                <Sparkles className="h-8 w-8 text-accent" />
                What draws you to Tanzania?
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  { id: "safari", label: "Wildlife Safari", icon: Trees, desc: "Serengeti & the Great Migration" },
                  { id: "kili", label: "Kilimanjaro Trek", icon: Mountain, desc: "Climb the roof of Africa" },
                  { id: "zanzibar", label: "Zanzibar Beaches", icon: Waves, desc: "Crystal clear water & Stone Town" },
                  { id: "culture", label: "Cultural Immersion", icon: Heart, desc: "Meet the Maasai & Hadzabe" },
                ].map((item) => (
                  <button
                    key={item.id}
                    onClick={() => toggleInterest(item.id)}
                    className={cn(
                      "flex flex-col items-start p-6 rounded-2xl border transition-all duration-300 text-left group",
                      selections.interests.includes(item.id)
                        ? "bg-accent/5 border-accent shadow-md"
                        : "bg-background border-border hover:border-accent/40"
                    )}
                  >
                    <item.icon className={cn(
                      "h-8 w-8 mb-4 transition-colors",
                      selections.interests.includes(item.id) ? "text-accent" : "text-muted-foreground group-hover:text-accent"
                    )} />
                    <span className="font-display font-bold text-lg mb-1">{item.label}</span>
                    <span className="text-sm text-muted-foreground">{item.desc}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* STEP 2: GROUP */}
          {step === 2 && (
            <div className="animate-in fade-in slide-in-from-right-8 duration-500">
              <h3 className="font-display font-bold text-3xl mb-8 flex items-center gap-3">
                <Users className="h-8 w-8 text-accent" />
                Who are you traveling with?
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  { id: "solo", label: "Solo Traveler", icon: User, desc: "A personal journey of discovery" },
                  { id: "couple", label: "Couple", icon: Heart, desc: "Honeymoons or romantic escapes" },
                  { id: "family", label: "Family", icon: Users, desc: "Multi generational adventures" },
                  { id: "group", label: "Group of Friends", icon: Compass, desc: "Shared memories & fun" },
                ].map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setGroup(item.id)}
                    className={cn(
                      "flex flex-col items-start p-6 rounded-2xl border transition-all duration-300 text-left group",
                      selections.group === item.id
                        ? "bg-accent/5 border-accent shadow-md"
                        : "bg-background border-border hover:border-accent/40"
                    )}
                  >
                    <item.icon className={cn(
                      "h-8 w-8 mb-4 transition-colors",
                      selections.group === item.id ? "text-accent" : "text-muted-foreground group-hover:text-accent"
                    )} />
                    <span className="font-display font-bold text-lg mb-1">{item.label}</span>
                    <span className="text-sm text-muted-foreground">{item.desc}</span>
                  </button>
                ))}
              </div>

              {/* TRAVELER COUNTER */}
              <div className="mt-12 p-8 bg-muted/30 border border-border/50 rounded-3xl flex flex-col items-center gap-6 text-center">
                <div className="space-y-1">
                  <h4 className="font-display font-bold text-xl">How many travelers?</h4>
                  <p className="text-sm text-muted-foreground">Adjust the final number of people for your group.</p>
                </div>
                <div className="flex items-center gap-8">
                  <button 
                    onClick={() => setTravelerCount(selections.travelerCount - 1)}
                    className="h-14 w-14 rounded-full border-2 border-border flex items-center justify-center hover:border-accent hover:text-accent transition-all bg-background shadow-sm"
                  >
                    <Minus className="h-6 w-6" />
                  </button>
                  <span className="font-display font-black text-5xl tabular-nums w-16">{selections.travelerCount}</span>
                  <button 
                    onClick={() => setTravelerCount(selections.travelerCount + 1)}
                    className="h-14 w-14 rounded-full border-2 border-border flex items-center justify-center hover:border-accent hover:text-accent transition-all bg-background shadow-sm"
                  >
                    <Plus className="h-6 w-6" />
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* STEP 3: DURATION & COMFORT */}
          {step === 3 && (
            <div className="animate-in fade-in slide-in-from-right-8 duration-500">
              <h3 className="font-display font-bold text-3xl mb-8 flex items-center gap-3">
                <Clock className="h-8 w-8 text-accent" />
                Duration & Comfort
              </h3>
              
              <div className="mb-10">
                <p className="text-sm font-bold uppercase tracking-widest text-muted-foreground mb-4">How long will you stay?</p>
                <div className="grid grid-cols-3 gap-3">
                    {["1 to 7 Days", "8 to 14 Days", "15+ Days"].map(d => (
                        <button 
                            key={d}
                            onClick={() => setDuration(d)}
                            className={cn(
                                "py-3 rounded-xl border font-semibold transition-all",
                                selections.duration === d ? "bg-accent text-accent-foreground border-accent" : "bg-background border-border hover:border-accent/40"
                            )}
                        >
                            {d}
                        </button>
                    ))}
                </div>
              </div>

              <div>
                <p className="text-sm font-bold uppercase tracking-widest text-muted-foreground mb-4">What's your comfort style?</p>
                <div className="grid grid-cols-1 gap-4">
                    {[
                        { id: "comfort", label: "Classic Comfort", icon: Hotel, desc: "Quality tented camps & lodges with authentic safari charm." },
                        { id: "premium", label: "Premium Elegance", icon: Compass, desc: "Hand picked boutique properties with extra character and comfort." },
                        { id: "luxury", label: "Ultra Luxury", icon: Sparkles, desc: "The very best world class lodges with unmatched service and views." },
                    ].map(b => (
                        <button 
                            key={b.id}
                            onClick={() => setComfort(b.id)}
                            className={cn(
                                "flex items-center gap-4 p-5 rounded-2xl border transition-all text-left",
                                selections.comfort === b.id ? "bg-accent/5 border-accent shadow-sm" : "bg-background border-border hover:border-accent"
                            )}
                        >
                            <b.icon className={cn("h-6 w-6 shrink-0", selections.comfort === b.id ? "text-accent" : "text-muted-foreground")} />
                            <div>
                                <div className="font-bold">{b.label}</div>
                                <div className="text-xs text-muted-foreground">{b.desc}</div>
                            </div>
                        </button>
                    ))}
                </div>
              </div>
            </div>
          )}

          {/* STEP 4: BUDGET */}
          {step === 4 && (
            <div className="animate-in fade-in slide-in-from-right-8 duration-500">
              <h3 className="font-display font-bold text-3xl mb-8 flex items-center gap-3">
                <DollarSign className="h-8 w-8 text-accent" />
                Your Budget Range
              </h3>
              
              <div className="space-y-12 py-8">
                <div className="text-center space-y-4">
                  <div className="text-5xl font-display font-black text-foreground">
                    ${selections.budget.toLocaleString()}{selections.budget >= 20000 ? "+" : ""}
                  </div>
                  <p className="text-muted-foreground font-medium uppercase tracking-[0.1em] text-sm">
                    Estimated Budget (USD Per Person)
                  </p>
                </div>

                <div className="px-4">
                  <Slider
                    defaultValue={[selections.budget]}
                    max={20000}
                    min={1000}
                    step={500}
                    onValueChange={(val) => setBudget(val[0])}
                    className="py-4"
                  />
                  <div className="flex justify-between mt-4 text-xs font-bold text-muted-foreground uppercase tracking-widest">
                    <span>$1,000</span>
                    <span>$10,000</span>
                    <span>$20,000+</span>
                  </div>
                </div>

                <div className="bg-muted/30 border border-border/50 rounded-2xl p-6 flex items-start gap-4">
                  <Gem className="h-6 w-6 text-accent shrink-0 mt-1" />
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    This estimate helps our experts recommend the best properties and experiences within your range. All our trips are fully custom built for you.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* STEP 5: CONTACT & SUMMARY */}
          {step === 5 && (
            <div className="animate-in fade-in slide-in-from-right-8 duration-500">
              <h3 className="font-display font-bold text-3xl mb-8 flex items-center gap-3">
                <Map className="h-8 w-8 text-accent" />
                Ready to unwrap Tanzania?
              </h3>
              
              <div className="grid md:grid-cols-2 gap-12">
                <div className="space-y-6">
                    <div className="bg-muted/30 rounded-2xl p-6 border border-border">
                        <h4 className="text-xs font-black uppercase tracking-[0.2em] mb-4 text-muted-foreground">Your Choices</h4>
                        <ul className="space-y-3">
                            <li className="flex justify-between text-sm">
                                <span className="text-muted-foreground">Interests:</span>
                                <span className="font-bold capitalize">{selections.interests.join(", ") || "Everything!"}</span>
                            </li>
                            <li className="flex justify-between text-sm">
                                <span className="text-muted-foreground">Travelers:</span>
                                <span className="font-bold">{selections.travelerCount} {selections.travelerCount === 1 ? "Person" : "People"}</span>
                            </li>
                            {isPackageMode && (
                              <li className="flex justify-between text-sm py-2 border-y border-border/50 my-2">
                                  <span className="text-muted-foreground font-medium">Price per person:</span>
                                  <span className="font-bold">{packageData.price}</span>
                              </li>
                            )}
                            <li className="flex justify-between text-base pt-1">
                                <span className="font-display font-bold text-foreground">{isPackageMode ? "Total Estimated Price:" : "Target Budget:"}</span>
                                <span className="font-display font-black text-accent text-xl">
                                  {isPackageMode 
                                    ? `$${(selections.budget * selections.travelerCount).toLocaleString()} USD*`
                                    : `$${selections.budget.toLocaleString()}${selections.budget >= 20000 ? "+" : ""} USD`
                                  }
                                </span>
                            </li>
                            {isPackageMode && (
                              <li className="text-[10px] text-muted-foreground italic text-right mt-1">
                                *Final price subject to seasonal adjustments
                              </li>
                            )}
                        </ul>
                    </div>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-2 block">Name</label>
                    <input 
                        required 
                        className="w-full bg-background border border-border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-accent transition-all"
                        value={selections.name}
                        onChange={(e) => setSelections({...selections, name: e.target.value})}
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-2 block">Email</label>
                    <input 
                        required 
                        type="email"
                        className="w-full bg-background border border-border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-accent transition-all"
                        value={selections.email}
                        onChange={(e) => setSelections({...selections, email: e.target.value})}
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-2 block">Extra Notes</label>
                    <textarea 
                        rows={3}
                        className="w-full bg-background border border-border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-accent transition-all resize-none"
                        placeholder="Any specific requests or requirements?"
                        value={selections.notes}
                        onChange={(e) => setSelections({...selections, notes: e.target.value})}
                    />
                  </div>
                  <button 
                    disabled={isSubmitting}
                    className="w-full py-4 rounded-full bg-accent text-accent-foreground font-black uppercase tracking-widest text-sm hover:bg-accent/90 transition-all flex items-center justify-center gap-2 mt-4 shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? "Sending..." : "Get my proposal"} <Send className="h-4 w-4" />
                  </button>
                </form>
              </div>
            </div>
          )}

          {/* NAVIGATION BUTTONS */}
          <div className="mt-12 pt-8 border-t border-border/50 flex justify-between items-center">
            {((!isPackageMode && step > 1) || (isPackageMode && step === 5)) ? (
              <button 
                onClick={prevStep}
                className="flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-muted-foreground hover:text-foreground transition-colors"
              >
                <ArrowLeft className="h-4 w-4" /> Back
              </button>
            ) : <div />}
            
            {step < 5 && (
              <button 
                onClick={nextStep}
                disabled={(step === 1 && selections.interests.length === 0) || (step === 2 && !selections.group) || (step === 3 && (!selections.duration || !selections.comfort))}
                className="flex items-center gap-2 px-8 py-4 rounded-full bg-foreground text-background font-bold tracking-widest text-xs hover:bg-ink transition-all disabled:opacity-30"
              >
                Next <ArrowRight className="h-4 w-4" />
              </button>
            )}
          </div>
        </ScrollReveal>

        <div className="mt-12 text-center text-muted-foreground text-sm space-y-2">
          <p className="flex items-center justify-center gap-2">
            <ShieldCheck className="h-4 w-4 text-emerald-500" />
            Your data is secure. View our <Link to="/privacy" className="text-accent hover:underline">Privacy Policy</Link>.
          </p>
        </div>
      </div>
    </div>
  );
};

export default PlanTrip;
