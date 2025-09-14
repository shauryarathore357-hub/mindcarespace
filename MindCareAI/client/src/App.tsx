import { useState } from "react";
import { Switch, Route, useLocation } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ThemeProvider } from "./components/ThemeProvider";
import { ThemeToggle } from "./components/ThemeToggle";
import { HeroSection } from "./components/HeroSection";
import { FeatureCards } from "./components/FeatureCards";
import { AuthForms } from "./components/AuthForms";
import { EmotionDetection } from "./components/EmotionDetection";
import { PersonalityTest } from "./components/PersonalityTest";
import { ChatCompanion } from "./components/ChatCompanion";
import { Dashboard } from "./components/Dashboard";
import NotFound from "@/pages/not-found";
import { 
  Brain, 
  Heart, 
  MessageCircle, 
  BarChart3, 
  Home,
  User,
  LogOut
} from "lucide-react";

// Landing Page Component
function LandingPage() {
  const [, setLocation] = useLocation();
  
  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-md border-b">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
              <Brain className="h-4 w-4 text-primary-foreground" />
            </div>
            <span className="text-xl font-semibold">MindSpace</span>
            <Badge variant="outline" className="ml-2">Beta</Badge>
          </div>
          <div className="flex items-center gap-4">
            <ThemeToggle />
            <Button 
              variant="outline" 
              onClick={() => setLocation("/auth")}
              data-testid="nav-login"
            >
              Login
            </Button>
            <Button 
              onClick={() => setLocation("/auth")}
              data-testid="nav-signup"
            >
              Get Started
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <HeroSection 
        onGetStarted={() => setLocation("/auth")}
        onLearnMore={() => {
          document.getElementById("features")?.scrollIntoView({ behavior: "smooth" });
        }}
      />

      {/* Features Section */}
      <div id="features">
        <FeatureCards 
          onFeatureClick={(feature) => {
            console.log("Feature selected:", feature);
            setLocation("/auth");
          }}
        />
      </div>

      {/* Footer */}
      <footer className="bg-muted py-12">
        <div className="container mx-auto px-4 text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Brain className="h-5 w-5 text-primary" />
            <span className="text-lg font-semibold">MindSpace</span>
          </div>
          <p className="text-muted-foreground mb-4">
            Empowering mental wellness through AI-powered support
          </p>
          <p className="text-sm text-muted-foreground">
            © 2024 MindSpace. All rights reserved. • Privacy Policy • Terms of Service
          </p>
        </div>
      </footer>
    </div>
  );
}

// Main App Component
function MainApp() {
  const [, setLocation] = useLocation();
  const [user] = useState({ name: "Alex Thompson", isAuthenticated: true }); // Mock user

  const handleLogout = () => {
    console.log("User logged out");
    setLocation("/");
  };

  const handleNavigation = (section: string) => {
    const routes = {
      "emotions": "/emotion-detection",
      "personality": "/personality-test",
      "chat": "/chat",
      "emotion-detection": "/emotion-detection",
      "personality-test": "/personality-test",
      "goals": "/dashboard"
    };
    setLocation(routes[section as keyof typeof routes] || "/dashboard");
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Top Navigation */}
      <nav className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                <Brain className="h-4 w-4 text-primary-foreground" />
              </div>
              <span className="text-xl font-semibold">MindSpace</span>
            </div>
            
            {/* Navigation Links */}
            <div className="hidden md:flex items-center gap-1">
              <Button 
                variant="ghost" 
                onClick={() => setLocation("/dashboard")}
                data-testid="nav-dashboard"
              >
                <Home className="h-4 w-4 mr-2" />
                Dashboard
              </Button>
              <Button 
                variant="ghost" 
                onClick={() => setLocation("/emotion-detection")}
                data-testid="nav-emotions"
              >
                <Heart className="h-4 w-4 mr-2" />
                Emotions
              </Button>
              <Button 
                variant="ghost" 
                onClick={() => setLocation("/personality-test")}
                data-testid="nav-personality"
              >
                <Brain className="h-4 w-4 mr-2" />
                Personality
              </Button>
              <Button 
                variant="ghost" 
                onClick={() => setLocation("/chat")}
                data-testid="nav-chat"
              >
                <MessageCircle className="h-4 w-4 mr-2" />
                AI Companion
              </Button>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <ThemeToggle />
            <Button 
              variant="ghost" 
              size="sm"
              className="flex items-center gap-2"
            >
              <User className="h-4 w-4" />
              <span className="hidden sm:inline">{user.name}</span>
            </Button>
            <Button 
              variant="outline" 
              size="sm"
              onClick={handleLogout}
              data-testid="button-logout"
            >
              <LogOut className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="min-h-[calc(100vh-4rem)]">
        <Switch>
          <Route path="/dashboard">
            <Dashboard onNavigate={handleNavigation} />
          </Route>
          <Route path="/emotion-detection">
            <div className="py-8">
              <EmotionDetection 
                onEmotionDetected={(emotion) => console.log("Emotion detected:", emotion)}
              />
            </div>
          </Route>
          <Route path="/personality-test">
            <div className="py-8">
              <PersonalityTest 
                onTestComplete={(results) => console.log("Test completed:", results)}
              />
            </div>
          </Route>
          <Route path="/chat">
            <div className="py-8 flex justify-center">
              <ChatCompanion 
                onMessageSent={(message) => console.log("Message sent:", message)}
              />
            </div>
          </Route>
          <Route>
            <Dashboard onNavigate={handleNavigation} />
          </Route>
        </Switch>
      </main>
    </div>
  );
}

// Router Component
function Router() {
  return (
    <Switch>
      <Route path="/" component={LandingPage} />
      <Route path="/auth">
        <AuthForms 
          onLogin={(email, password) => {
            console.log("Login attempt:", { email, password });
            window.location.href = "/dashboard";
          }}
          onSignup={(name, email, password) => {
            console.log("Signup attempt:", { name, email, password });
            window.location.href = "/dashboard";
          }}
        />
      </Route>
      <Route path="/dashboard" nest>
        <MainApp />
      </Route>
      <Route path="/emotion-detection" nest>
        <MainApp />
      </Route>
      <Route path="/personality-test" nest>
        <MainApp />
      </Route>
      <Route path="/chat" nest>
        <MainApp />
      </Route>
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <ThemeProvider defaultTheme="dark" storageKey="mindspace-ui-theme">
          <Toaster />
          <Router />
        </ThemeProvider>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
