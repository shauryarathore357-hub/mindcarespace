import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Brain, Heart, MessageCircle, BarChart3, Shield, Clock } from "lucide-react";

interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  onClick?: () => void;
}

function FeatureCard({ icon, title, description, onClick }: FeatureCardProps) {
  return (
    <Card className="hover-elevate cursor-pointer transition-all duration-200" onClick={onClick} data-testid={`card-feature-${title.toLowerCase().replace(/\s+/g, '-')}`}>
      <CardHeader className="text-center pb-4">
        <div className="mx-auto w-12 h-12 flex items-center justify-center rounded-full bg-primary/10 text-primary mb-4">
          {icon}
        </div>
        <CardTitle className="text-xl font-semibold">{title}</CardTitle>
      </CardHeader>
      <CardContent className="text-center">
        <CardDescription className="text-base leading-relaxed">
          {description}
        </CardDescription>
      </CardContent>
    </Card>
  );
}

interface FeatureCardsProps {
  onFeatureClick?: (feature: string) => void;
}

export function FeatureCards({ onFeatureClick }: FeatureCardsProps) {
  const features = [
    {
      icon: <Heart className="h-6 w-6" />,
      title: "Emotion Detection",
      description: "Advanced facial recognition analyzes your emotions in real-time, providing insights into your mental state and mood patterns."
    },
    {
      icon: <Brain className="h-6 w-6" />,
      title: "Personality Assessment",
      description: "Comprehensive psychological evaluation that reveals your personality traits and provides personalized mental health recommendations."
    },
    {
      icon: <MessageCircle className="h-6 w-6" />,
      title: "AI Therapy Companion",
      description: "24/7 intelligent chat support powered by advanced AI, offering therapeutic conversations and mental health guidance."
    },
    {
      icon: <BarChart3 className="h-6 w-6" />,
      title: "Progress Tracking",
      description: "Monitor your mental health journey with detailed analytics, mood trends, and personalized insights over time."
    },
    {
      icon: <Shield className="h-6 w-6" />,
      title: "Privacy & Security",
      description: "Your mental health data is protected with enterprise-grade encryption and HIPAA compliance standards."
    },
    {
      icon: <Clock className="h-6 w-6" />,
      title: "Always Available",
      description: "Access support whenever you need it. Our platform provides round-the-clock assistance for your mental wellness."
    }
  ];

  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-semibold mb-4">
            Comprehensive Mental Health Support
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Our platform combines cutting-edge AI technology with evidence-based mental health practices 
            to provide you with personalized, effective support.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <FeatureCard
              key={index}
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
              onClick={() => onFeatureClick?.(feature.title)}
            />
          ))}
        </div>
        
        <div className="text-center mt-12">
          <Button size="lg" data-testid="button-explore-features">
            Explore All Features
          </Button>
        </div>
      </div>
    </section>
  );
}