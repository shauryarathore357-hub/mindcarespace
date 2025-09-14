import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Heart, Shield, Zap } from "lucide-react";

interface HeroSectionProps {
  onGetStarted?: () => void;
  onLearnMore?: () => void;
}

// Calming breathing animation component
function BreathingElements() {
  return (
    <div className="absolute inset-0 overflow-hidden">
      {/* Central breathing circle */}
      <div className="absolute w-96 h-96 breathing-circle animate-breathe" 
           style={{ top: '50%', left: '50%', transform: 'translate(-50%, -50%)' }} />
      
      {/* Orbiting particles */}
      <div className="absolute w-8 h-8 particle rounded-full animate-orbit-1" 
           style={{ top: '50%', left: '50%', transform: 'translate(-50%, -50%)' }} />
      <div className="absolute w-6 h-6 particle rounded-full animate-orbit-2" 
           style={{ top: '50%', left: '50%', transform: 'translate(-50%, -50%)' }} />
      <div className="absolute w-4 h-4 particle rounded-full animate-orbit-3" 
           style={{ top: '50%', left: '50%', transform: 'translate(-50%, -50%)' }} />
      <div className="absolute w-5 h-5 particle rounded-full animate-orbit-4" 
           style={{ top: '50%', left: '50%', transform: 'translate(-50%, -50%)' }} />
      
      {/* Floating meditation elements */}
      <div className="absolute w-16 h-16 meditation-element animate-meditation-float" 
           style={{ top: '20%', left: '15%', animationDelay: '0s' }} />
      <div className="absolute w-12 h-12 meditation-element animate-meditation-float" 
           style={{ top: '70%', right: '20%', animationDelay: '2s' }} />
      <div className="absolute w-20 h-20 meditation-element animate-meditation-float" 
           style={{ bottom: '25%', left: '25%', animationDelay: '4s' }} />
      
      {/* Gentle energy streams */}
      <div className="absolute w-64 h-1 energy-stream animate-energy-flow" 
           style={{ top: '30%', left: '10%', transform: 'rotate(-15deg)' }} />
      <div className="absolute w-48 h-1 energy-stream animate-energy-flow" 
           style={{ bottom: '40%', right: '15%', transform: 'rotate(20deg)', animationDelay: '3s' }} />
      
      {/* Morphing shapes */}
      <div className="absolute w-32 h-32 morphing-shape animate-morph" 
           style={{ top: '15%', right: '30%', animationDelay: '1s' }} />
      <div className="absolute w-24 h-24 morphing-shape animate-morph" 
           style={{ bottom: '20%', left: '70%', animationDelay: '5s' }} />
      
      {/* Zen particles */}
      <div className="absolute w-3 h-3 zen-particle animate-zen-drift" 
           style={{ top: '25%', left: '60%', animationDelay: '0s' }} />
      <div className="absolute w-2 h-2 zen-particle animate-zen-drift" 
           style={{ top: '60%', left: '80%', animationDelay: '3s' }} />
      <div className="absolute w-4 h-4 zen-particle animate-zen-drift" 
           style={{ bottom: '35%', right: '45%', animationDelay: '6s' }} />
      <div className="absolute w-3 h-3 zen-particle animate-zen-drift" 
           style={{ top: '45%', left: '20%', animationDelay: '9s' }} />
    </div>
  );
}

export function HeroSection({ onGetStarted, onLearnMore }: HeroSectionProps) {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-warm">
      {/* Animated Background Elements */}
      <BreathingElements />
      
      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center text-foreground animate-fadeIn">
        <Badge 
          variant="outline" 
          className="mb-6 bg-primary/10 border-primary/20 text-primary backdrop-blur-sm"
          data-testid="badge-ai-powered"
        >
          <Zap className="h-3 w-3 mr-1" />
          AI-Powered Mental Health Support
        </Badge>
        
        <h1 className="text-4xl md:text-6xl font-semibold mb-6 leading-tight text-foreground heading-salina">
          Your Journey to
          <span className="block text-primary">Mental Wellness</span>
          <span className="block">Starts Here</span>
        </h1>
        
        <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto text-muted-foreground leading-relaxed text-subtitle">
          Experience personalized mental health support with advanced emotion detection, 
          personality insights, and 24/7 AI companion therapy.
        </p>
        
        {/* Feature Highlights */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          <div className="flex items-center gap-2 bg-card/80 backdrop-blur-sm rounded-full px-4 py-2 border border-border/50">
            <Heart className="h-4 w-4 text-primary" />
            <span className="text-sm font-medium text-card-foreground">Emotion Detection</span>
          </div>
          <div className="flex items-center gap-2 bg-card/80 backdrop-blur-sm rounded-full px-4 py-2 border border-border/50">
            <Shield className="h-4 w-4 text-primary" />
            <span className="text-sm font-medium text-card-foreground">Privacy First</span>
          </div>
          <div className="flex items-center gap-2 bg-card/80 backdrop-blur-sm rounded-full px-4 py-2 border border-border/50">
            <Zap className="h-4 w-4 text-primary" />
            <span className="text-sm font-medium text-card-foreground">24/7 AI Support</span>
          </div>
        </div>
        
        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button 
            size="lg" 
            className="bg-primary text-primary-foreground hover:bg-primary/90 shadow-lg"
            onClick={onGetStarted}
            data-testid="button-get-started"
          >
            Get Started Free
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
          <Button 
            variant="outline" 
            size="lg"
            className="border-primary/30 text-foreground bg-card/80 backdrop-blur-sm hover:bg-card/90 shadow-md"
            onClick={onLearnMore}
            data-testid="button-learn-more"
          >
            Learn More
          </Button>
        </div>
        
        <p className="text-sm text-muted-foreground mt-6">
          Free forever • No credit card required • HIPAA compliant
        </p>
      </div>
    </section>
  );
}