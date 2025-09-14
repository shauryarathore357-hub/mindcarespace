import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { 
  Brain, 
  Heart, 
  MessageCircle, 
  TrendingUp, 
  Calendar,
  Target,
  Smile,
  Award
} from "lucide-react";

interface DashboardProps {
  onNavigate?: (section: string) => void;
}

export function Dashboard({ onNavigate }: DashboardProps) {
  // Mock user data for demo
  const userData = {
    name: "Alex Thompson", // todo: remove mock functionality
    streakDays: 7,
    totalSessions: 23,
    lastEmotion: "calm",
    personalityTraits: [
      { trait: "Openness", score: 78 },
      { trait: "Conscientiousness", score: 65 },
      { trait: "Extraversion", score: 45 },
      { trait: "Agreeableness", score: 82 },
      { trait: "Emotional Stability", score: 71 }
    ]
  };

  const recentEmotions = [ // todo: remove mock functionality
    { emotion: "happy", time: "2 hours ago", confidence: 85 },
    { emotion: "focused", time: "4 hours ago", confidence: 92 },
    { emotion: "calm", time: "6 hours ago", confidence: 78 },
    { emotion: "excited", time: "8 hours ago", confidence: 88 }
  ];

  const weeklyGoals = [ // todo: remove mock functionality
    { goal: "Practice mindfulness daily", progress: 70, completed: 5, total: 7 },
    { goal: "Chat sessions", progress: 60, completed: 3, total: 5 },
    { goal: "Emotion check-ins", progress: 85, completed: 6, total: 7 }
  ];

  const getEmotionColor = (emotion: string) => {
    const colors = {
      happy: "text-yellow-600 bg-yellow-100",
      calm: "text-blue-600 bg-blue-100",
      focused: "text-green-600 bg-green-100",
      excited: "text-orange-600 bg-orange-100"
    };
    return colors[emotion as keyof typeof colors] || "text-gray-600 bg-gray-100";
  };

  return (
    <div className="max-w-6xl mx-auto p-4 space-y-6">
      {/* Welcome Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold">Welcome back, {userData.name}!</h1>
          <p className="text-muted-foreground mt-1">
            Here's your mental wellness overview for today
          </p>
        </div>
        <Avatar className="w-12 h-12">
          <AvatarFallback className="bg-primary/10 text-primary font-semibold">
            {userData.name.split(' ').map(n => n[0]).join('')}
          </AvatarFallback>
        </Avatar>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="hover-elevate" data-testid="card-streak">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Current Streak</p>
                <p className="text-2xl font-bold">{userData.streakDays} days</p>
              </div>
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                <Calendar className="h-6 w-6 text-primary" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="hover-elevate" data-testid="card-sessions">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Total Sessions</p>
                <p className="text-2xl font-bold">{userData.totalSessions}</p>
              </div>
              <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center">
                <MessageCircle className="h-6 w-6 text-accent-foreground" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="hover-elevate" data-testid="card-current-mood">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Current Mood</p>
                <p className="text-2xl font-bold capitalize">{userData.lastEmotion}</p>
              </div>
              <div className={`w-12 h-12 rounded-full flex items-center justify-center ${getEmotionColor(userData.lastEmotion)}`}>
                <Heart className="h-6 w-6" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="hover-elevate" data-testid="card-wellness-score">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Wellness Score</p>
                <p className="text-2xl font-bold">85%</p>
              </div>
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                <TrendingUp className="h-6 w-6 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Emotions */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Smile className="h-5 w-5" />
              Recent Emotions
            </CardTitle>
            <CardDescription>
              Your emotional patterns from today
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {recentEmotions.map((item, index) => (
              <div 
                key={index}
                className="flex items-center justify-between p-3 bg-muted/50 rounded-lg"
                data-testid={`recent-emotion-${index}`}
              >
                <div className="flex items-center gap-3">
                  <Badge className={getEmotionColor(item.emotion)}>
                    {item.emotion}
                  </Badge>
                  <span className="text-sm text-muted-foreground">
                    {item.confidence}% confidence
                  </span>
                </div>
                <span className="text-sm text-muted-foreground">{item.time}</span>
              </div>
            ))}
            <Button 
              variant="outline" 
              className="w-full"
              onClick={() => onNavigate?.("emotions")}
              data-testid="button-view-emotion-history"
            >
              View Full History
            </Button>
          </CardContent>
        </Card>

        {/* Personality Insights */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Brain className="h-5 w-5" />
              Personality Profile
            </CardTitle>
            <CardDescription>
              Your personality traits and scores
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {userData.personalityTraits.slice(0, 3).map((trait, index) => (
              <div key={index} className="space-y-2" data-testid={`personality-trait-${index}`}>
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium">{trait.trait}</span>
                  <span className="text-sm text-muted-foreground">{trait.score}%</span>
                </div>
                <Progress value={trait.score} className="h-2" />
              </div>
            ))}
            <Button 
              variant="outline" 
              className="w-full"
              onClick={() => onNavigate?.("personality")}
              data-testid="button-view-full-profile"
            >
              View Full Profile
            </Button>
          </CardContent>
        </Card>

        {/* Weekly Goals */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Target className="h-5 w-5" />
              Weekly Goals
            </CardTitle>
            <CardDescription>
              Track your mental wellness objectives
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {weeklyGoals.map((goal, index) => (
              <div key={index} className="space-y-2" data-testid={`weekly-goal-${index}`}>
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium">{goal.goal}</span>
                  <span className="text-sm text-muted-foreground">
                    {goal.completed}/{goal.total}
                  </span>
                </div>
                <Progress value={goal.progress} className="h-2" />
              </div>
            ))}
            <Button 
              variant="outline" 
              className="w-full"
              onClick={() => onNavigate?.("goals")}
              data-testid="button-manage-goals"
            >
              Manage Goals
            </Button>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Award className="h-5 w-5" />
              Quick Actions
            </CardTitle>
            <CardDescription>
              Continue your mental wellness journey
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <Button 
              className="w-full justify-start"
              onClick={() => onNavigate?.("chat")}
              data-testid="button-start-chat"
            >
              <MessageCircle className="h-4 w-4 mr-2" />
              Start AI Chat Session
            </Button>
            <Button 
              variant="outline" 
              className="w-full justify-start"
              onClick={() => onNavigate?.("emotion-detection")}
              data-testid="button-check-emotions"
            >
              <Heart className="h-4 w-4 mr-2" />
              Check Current Emotions
            </Button>
            <Button 
              variant="outline" 
              className="w-full justify-start"
              onClick={() => onNavigate?.("personality-test")}
              data-testid="button-retake-assessment"
            >
              <Brain className="h-4 w-4 mr-2" />
              Retake Personality Assessment
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}