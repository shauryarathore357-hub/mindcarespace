import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { ChevronLeft, ChevronRight, Brain, CheckCircle, Heart, Users, Palette, Dumbbell, BookOpen, Lightbulb, Music, Camera, Zap } from "lucide-react";

interface Question {
  id: number;
  text: string;
  options: { value: string; label: string; dimension: string; points: number }[];
}

interface ActivityRecommendation {
  category: string;
  icon: any;
  activities: string[];
  color: string;
}

interface PersonalityResult {
  type: string;
  fullName: string;
  description: string;
  strengths: string[];
  activityRecommendations: ActivityRecommendation[];
  dimensions: {
    EI: { preference: string; score: number; description: string };
    SN: { preference: string; score: number; description: string };
    TF: { preference: string; score: number; description: string };
    JP: { preference: string; score: number; description: string };
  };
}

interface PersonalityTestProps {
  onTestComplete?: (results: PersonalityResult) => void;
}

export function PersonalityTest({ onTestComplete }: PersonalityTestProps) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [isComplete, setIsComplete] = useState(false);
  const [results, setResults] = useState<PersonalityResult | null>(null);

  const questions: Question[] = [
    // Extraversion vs Introversion (E/I)
    {
      id: 1,
      text: "At parties, I usually:",
      options: [
        { value: "mingle", label: "Mingle and meet new people", dimension: "E", points: 2 },
        { value: "friends", label: "Stay close to friends I know well", dimension: "I", points: 2 },
        { value: "mix", label: "Mix of both depending on my mood", dimension: "neutral", points: 0 }
      ]
    },
    {
      id: 2,
      text: "I gain energy from:",
      options: [
        { value: "people", label: "Being around people and social activities", dimension: "E", points: 2 },
        { value: "alone", label: "Spending time alone or in quiet reflection", dimension: "I", points: 2 },
        { value: "balance", label: "A good balance of both", dimension: "neutral", points: 0 }
      ]
    },
    {
      id: 3,
      text: "When working on a project, I prefer to:",
      options: [
        { value: "team", label: "Work with a team and discuss ideas openly", dimension: "E", points: 2 },
        { value: "solo", label: "Work independently and think things through quietly", dimension: "I", points: 2 },
        { value: "flexible", label: "Switch between both approaches as needed", dimension: "neutral", points: 0 }
      ]
    },
    {
      id: 4,
      text: "In conversations, I tend to:",
      options: [
        { value: "speak", label: "Think out loud and speak as ideas come to me", dimension: "E", points: 2 },
        { value: "reflect", label: "Think carefully before speaking", dimension: "I", points: 2 },
        { value: "adapt", label: "Adapt my style to the situation", dimension: "neutral", points: 0 }
      ]
    },
    {
      id: 5,
      text: "After a busy day, I prefer to:",
      options: [
        { value: "socialize", label: "Go out and socialize with friends", dimension: "E", points: 2 },
        { value: "recharge", label: "Stay home and recharge in quiet", dimension: "I", points: 2 },
        { value: "depends", label: "It depends on how the day went", dimension: "neutral", points: 0 }
      ]
    },
    
    // Sensing vs Intuition (S/N)
    {
      id: 6,
      text: "I prefer to focus on:",
      options: [
        { value: "facts", label: "Facts, details, and concrete information", dimension: "S", points: 2 },
        { value: "possibilities", label: "Possibilities, patterns, and the big picture", dimension: "N", points: 2 },
        { value: "both", label: "Both equally, depending on the situation", dimension: "neutral", points: 0 }
      ]
    },
    {
      id: 7,
      text: "When learning something new, I:",
      options: [
        { value: "step-by-step", label: "Prefer step-by-step instructions and examples", dimension: "S", points: 2 },
        { value: "overview", label: "Want to understand the overall concept first", dimension: "N", points: 2 },
        { value: "combination", label: "Use a combination of both approaches", dimension: "neutral", points: 0 }
      ]
    },
    {
      id: 8,
      text: "I'm more interested in:",
      options: [
        { value: "practical", label: "Practical applications and proven methods", dimension: "S", points: 2 },
        { value: "theoretical", label: "Theoretical possibilities and innovative ideas", dimension: "N", points: 2 },
        { value: "balanced", label: "Finding balance between practical and innovative", dimension: "neutral", points: 0 }
      ]
    },
    {
      id: 9,
      text: "When describing an event, I typically:",
      options: [
        { value: "details", label: "Focus on specific details and what actually happened", dimension: "S", points: 2 },
        { value: "meaning", label: "Focus on the meaning and implications", dimension: "N", points: 2 },
        { value: "complete", label: "Try to give a complete picture with both", dimension: "neutral", points: 0 }
      ]
    },
    {
      id: 10,
      text: "I trust:",
      options: [
        { value: "experience", label: "Experience and established methods", dimension: "S", points: 2 },
        { value: "inspiration", label: "Inspiration and innovative approaches", dimension: "N", points: 2 },
        { value: "validate", label: "Both, but I validate new ideas carefully", dimension: "neutral", points: 0 }
      ]
    },
    
    // Thinking vs Feeling (T/F)
    {
      id: 11,
      text: "When making decisions, I prioritize:",
      options: [
        { value: "logic", label: "Logic, objective analysis, and fairness", dimension: "T", points: 2 },
        { value: "values", label: "Personal values and impact on people", dimension: "F", points: 2 },
        { value: "consider", label: "I consider both logic and personal impact", dimension: "neutral", points: 0 }
      ]
    },
    {
      id: 12,
      text: "I'm more comfortable with:",
      options: [
        { value: "criticism", label: "Giving and receiving constructive criticism", dimension: "T", points: 2 },
        { value: "harmony", label: "Maintaining harmony and avoiding conflict", dimension: "F", points: 2 },
        { value: "situational", label: "It depends on the situation and relationships involved", dimension: "neutral", points: 0 }
      ]
    },
    {
      id: 13,
      text: "In disagreements, I tend to:",
      options: [
        { value: "analyze", label: "Analyze the facts and argue my point logically", dimension: "T", points: 2 },
        { value: "understand", label: "Try to understand everyone's perspective and feelings", dimension: "F", points: 2 },
        { value: "mediate", label: "Look for compromises that work for everyone", dimension: "neutral", points: 0 }
      ]
    },
    {
      id: 14,
      text: "I value:",
      options: [
        { value: "competence", label: "Competence, efficiency, and achievement", dimension: "T", points: 2 },
        { value: "compassion", label: "Compassion, cooperation, and relationships", dimension: "F", points: 2 },
        { value: "excellence", label: "Excellence in both performance and relationships", dimension: "neutral", points: 0 }
      ]
    },
    {
      id: 15,
      text: "When someone is upset, I typically:",
      options: [
        { value: "solve", label: "Try to help them solve the problem logically", dimension: "T", points: 2 },
        { value: "support", label: "Offer emotional support and understanding", dimension: "F", points: 2 },
        { value: "ask", label: "Ask what kind of support they need", dimension: "neutral", points: 0 }
      ]
    },
    
    // Judging vs Perceiving (J/P)
    {
      id: 16,
      text: "I prefer my daily life to be:",
      options: [
        { value: "planned", label: "Planned and organized with clear structure", dimension: "J", points: 2 },
        { value: "flexible", label: "Flexible and open to spontaneous changes", dimension: "P", points: 2 },
        { value: "loose", label: "Loosely planned with room for flexibility", dimension: "neutral", points: 0 }
      ]
    },
    {
      id: 17,
      text: "When starting a project, I:",
      options: [
        { value: "plan", label: "Make a detailed plan before beginning", dimension: "J", points: 2 },
        { value: "dive", label: "Dive in and figure it out as I go", dimension: "P", points: 2 },
        { value: "outline", label: "Create a rough outline but stay adaptable", dimension: "neutral", points: 0 }
      ]
    },
    {
      id: 18,
      text: "Deadlines make me feel:",
      options: [
        { value: "motivated", label: "Motivated and help me stay focused", dimension: "J", points: 2 },
        { value: "stressed", label: "Stressed and restricted in my creativity", dimension: "P", points: 2 },
        { value: "useful", label: "They can be useful but I don't need them to be productive", dimension: "neutral", points: 0 }
      ]
    },
    {
      id: 19,
      text: "My workspace is typically:",
      options: [
        { value: "organized", label: "Neat, organized, and everything in its place", dimension: "J", points: 2 },
        { value: "creative", label: "A bit messy but I know where everything is", dimension: "P", points: 2 },
        { value: "functional", label: "Organized in my own system that works for me", dimension: "neutral", points: 0 }
      ]
    },
    {
      id: 20,
      text: "I prefer to:",
      options: [
        { value: "decide", label: "Make decisions quickly and move forward", dimension: "J", points: 2 },
        { value: "options", label: "Keep my options open as long as possible", dimension: "P", points: 2 },
        { value: "informed", label: "Make decisions when I have enough information", dimension: "neutral", points: 0 }
      ]
    }
  ];

  const handleAnswerChange = (value: string) => {
    setAnswers(prev => ({ ...prev, [currentQuestion]: value }));
  };

  const nextQuestion = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(prev => prev + 1);
    } else {
      completeTest();
    }
  };

  const prevQuestion = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(prev => prev - 1);
    }
  };

  const completeTest = () => {
    const scores = { E: 0, I: 0, S: 0, N: 0, T: 0, F: 0, J: 0, P: 0 };
    
    // Calculate scores for each dimension
    Object.entries(answers).forEach(([questionIndex, selectedValue]) => {
      const question = questions[parseInt(questionIndex)];
      const selectedOption = question.options.find(option => option.value === selectedValue);
      if (selectedOption && selectedOption.dimension !== "neutral") {
        scores[selectedOption.dimension as keyof typeof scores] += selectedOption.points;
      }
    });

    // Determine personality type
    const EI = scores.E >= scores.I ? "E" : "I";
    const SN = scores.S >= scores.N ? "S" : "N";
    const TF = scores.T >= scores.F ? "T" : "F";
    const JP = scores.J >= scores.P ? "J" : "P";
    const personalityType = `${EI}${SN}${TF}${JP}`;

    // Get personality type information
    const typeInfo = getPersonalityTypeInfo(personalityType);
    
    const result: PersonalityResult = {
      type: personalityType,
      fullName: typeInfo.name,
      description: typeInfo.description,
      strengths: typeInfo.strengths,
      activityRecommendations: getActivityRecommendations(personalityType),
      dimensions: {
        EI: {
          preference: EI,
          score: EI === "E" ? scores.E : scores.I,
          description: EI === "E" ? "You gain energy from the external world and interactions with others." : "You gain energy from your inner world and reflection."
        },
        SN: {
          preference: SN,
          score: SN === "S" ? scores.S : scores.N,
          description: SN === "S" ? "You focus on concrete information and practical details." : "You focus on patterns, possibilities, and the big picture."
        },
        TF: {
          preference: TF,
          score: TF === "T" ? scores.T : scores.F,
          description: TF === "T" ? "You make decisions based on logic and objective analysis." : "You make decisions based on values and their impact on people."
        },
        JP: {
          preference: JP,
          score: JP === "J" ? scores.J : scores.P,
          description: JP === "J" ? "You prefer structure, organization, and planned approaches." : "You prefer flexibility, spontaneity, and adaptability."
        }
      }
    };

    setResults(result);
    setIsComplete(true);
    onTestComplete?.(result);
    console.log("Personality test completed with results:", result);
  };

  const getPersonalityTypeInfo = (type: string) => {
    const typeDescriptions: Record<string, { name: string; description: string; strengths: string[] }> = {
      INTJ: {
        name: "The Architect",
        description: "Imaginative and strategic thinkers, with a plan for everything. You are independent, decisive, and have strong convictions. You see the big picture and work systematically to achieve your goals.",
        strengths: ["Strategic thinking", "Independence", "Determination", "Innovation", "Long-term vision"]
      },
      INTP: {
        name: "The Thinker",
        description: "Innovative inventors with an unquenchable thirst for knowledge. You are logical, independent, and love exploring theoretical and abstract concepts.",
        strengths: ["Analytical thinking", "Creativity", "Independence", "Flexibility", "Problem-solving"]
      },
      ENTJ: {
        name: "The Commander",
        description: "Bold, imaginative and strong-willed leaders, always finding a way or making one. You are natural-born leaders who are efficient and decisive.",
        strengths: ["Leadership", "Strategic planning", "Efficiency", "Confidence", "Determination"]
      },
      ENTP: {
        name: "The Debater",
        description: "Smart and curious thinkers who cannot resist an intellectual challenge. You are quick-witted, innovative, and love exploring new possibilities.",
        strengths: ["Innovation", "Enthusiasm", "Versatility", "Quick thinking", "Charisma"]
      },
      INFJ: {
        name: "The Advocate",
        description: "Quiet and mystical, yet very inspiring and tireless idealists. You are creative, insightful, and motivated by helping others reach their potential.",
        strengths: ["Insight", "Compassion", "Inspiration", "Determination", "Creativity"]
      },
      INFP: {
        name: "The Mediator",
        description: "Poetic, kind and altruistic people, always eager to help a good cause. You are idealistic, loyal, and deeply committed to your values.",
        strengths: ["Empathy", "Creativity", "Open-mindedness", "Passion", "Dedication"]
      },
      ENFJ: {
        name: "The Protagonist",
        description: "Charismatic and inspiring leaders, able to mesmerize their listeners. You are natural teachers who are passionate about helping others grow.",
        strengths: ["Charisma", "Empathy", "Communication", "Leadership", "Altruism"]
      },
      ENFP: {
        name: "The Campaigner",
        description: "Enthusiastic, creative and sociable free spirits, who can always find a reason to smile. You are energetic, optimistic, and love connecting with others.",
        strengths: ["Enthusiasm", "Creativity", "Social skills", "Optimism", "Flexibility"]
      },
      ISTJ: {
        name: "The Logistician",
        description: "Practical and fact-minded, reliable and responsible. You value tradition, loyalty, and hard work, preferring to work within established systems.",
        strengths: ["Reliability", "Organization", "Dedication", "Practicality", "Integrity"]
      },
      ISFJ: {
        name: "The Protector",
        description: "Warm-hearted and dedicated, always ready to protect a loved one. You are caring, responsible, and committed to helping others feel secure.",
        strengths: ["Compassion", "Reliability", "Patience", "Loyalty", "Supportiveness"]
      },
      ESTJ: {
        name: "The Executive",
        description: "Excellent administrators, unsurpassed at managing things or people. You are organized, practical, and focused on getting results efficiently.",
        strengths: ["Organization", "Leadership", "Dedication", "Strong-willed", "Reliability"]
      },
      ESFJ: {
        name: "The Consul",
        description: "Extraordinarily caring, social and popular people, always eager to help. You are warm, responsible, and deeply committed to serving others.",
        strengths: ["Social skills", "Empathy", "Loyalty", "Reliability", "Supportiveness"]
      },
      ISTP: {
        name: "The Virtuoso",
        description: "Bold and practical experimenters, masters of all kinds of tools. You are adaptable, independent, and skilled at understanding how things work.",
        strengths: ["Practicality", "Flexibility", "Problem-solving", "Independence", "Efficiency"]
      },
      ISFP: {
        name: "The Adventurer",
        description: "Flexible and charming artists, always ready to explore new possibilities. You are gentle, caring, and deeply committed to your personal values.",
        strengths: ["Creativity", "Flexibility", "Compassion", "Open-mindedness", "Passion"]
      },
      ESTP: {
        name: "The Entrepreneur",
        description: "Smart, energetic and very perceptive people, who truly enjoy living on the edge. You are spontaneous, adaptable, and love taking action.",
        strengths: ["Adaptability", "Energy", "Practicality", "Social skills", "Spontaneity"]
      },
      ESFP: {
        name: "The Entertainer",
        description: "Spontaneous, energetic and enthusiastic people - life is never boring around them. You are warm, optimistic, and love bringing joy to others.",
        strengths: ["Enthusiasm", "Social skills", "Creativity", "Spontaneity", "Optimism"]
      }
    };

    return typeDescriptions[type] || {
      name: "Unique Type",
      description: "You have a unique personality that combines various traits in interesting ways.",
      strengths: ["Adaptability", "Uniqueness", "Balance"]
    };
  };

  const getActivityRecommendations = (type: string): ActivityRecommendation[] => {
    const activityMap: Record<string, ActivityRecommendation[]> = {
      INTJ: [
        {
          category: "Strategic Learning",
          icon: BookOpen,
          activities: [
            "Read philosophy and strategy books in quiet spaces",
            "Take online courses in areas of personal interest", 
            "Create long-term personal development plans",
            "Practice chess or strategic board games alone"
          ],
          color: "bg-blue-100 text-blue-800 border-blue-200"
        },
        {
          category: "Creative Expression",
          icon: Lightbulb,
          activities: [
            "Write in a private journal or start a blog",
            "Design and plan future projects or goals",
            "Learn a new skill through structured practice",
            "Create mind maps of complex ideas or concepts"
          ],
          color: "bg-purple-100 text-purple-800 border-purple-200"
        },
        {
          category: "Mindful Reflection",
          icon: Heart,
          activities: [
            "Practice meditation in complete solitude",
            "Take long walks in nature without distractions",
            "Engage in quiet contemplation and self-reflection",
            "Practice mindfulness while doing routine tasks"
          ],
          color: "bg-green-100 text-green-800 border-green-200"
        }
      ],
      INTP: [
        {
          category: "Intellectual Exploration",
          icon: Lightbulb,
          activities: [
            "Explore new theories and abstract concepts",
            "Engage in thought experiments and mental puzzles",
            "Research fascinating topics with no practical purpose",
            "Learn programming or explore mathematical concepts"
          ],
          color: "bg-purple-100 text-purple-800 border-purple-200"
        },
        {
          category: "Creative Problem-Solving",
          icon: Zap,
          activities: [
            "Build or tinker with mechanical objects",
            "Try experimental cooking without recipes",
            "Create art or music as pure self-expression",
            "Design innovative solutions to everyday problems"
          ],
          color: "bg-yellow-100 text-yellow-800 border-yellow-200"
        },
        {
          category: "Solo Recharging",
          icon: Heart,
          activities: [
            "Spend time in quiet, unstructured solitude",
            "Take nature walks for mental clarity",
            "Practice gentle yoga or tai chi",
            "Listen to instrumental music while relaxing"
          ],
          color: "bg-green-100 text-green-800 border-green-200"
        }
      ],
      ENTJ: [
        {
          category: "Leadership Development",
          icon: Users,
          activities: [
            "Join leadership groups or professional networks",
            "Mentor others in your areas of expertise",
            "Organize community events or initiatives",
            "Take on challenging team projects"
          ],
          color: "bg-red-100 text-red-800 border-red-200"
        },
        {
          category: "Goal Achievement",
          icon: Zap,
          activities: [
            "Set and track ambitious personal goals",
            "Engage in competitive sports or activities",
            "Plan and execute large personal projects",
            "Challenge yourself with difficult physical workouts"
          ],
          color: "bg-yellow-100 text-yellow-800 border-yellow-200"
        },
        {
          category: "Strategic Networking",
          icon: BookOpen,
          activities: [
            "Attend professional conferences and seminars",
            "Read biographies of successful leaders",
            "Join debate clubs or discussion groups",
            "Take courses in management or strategy"
          ],
          color: "bg-blue-100 text-blue-800 border-blue-200"
        }
      ],
      ENTP: [
        {
          category: "Social Innovation",
          icon: Users,
          activities: [
            "Brainstorm creative solutions with friends",
            "Join improv classes or debate teams",
            "Attend networking events and meet new people",
            "Collaborate on innovative projects with others"
          ],
          color: "bg-red-100 text-red-800 border-red-200"
        },
        {
          category: "Creative Exploration",
          icon: Lightbulb,
          activities: [
            "Try new hobbies regularly and explore interests",
            "Start multiple creative projects simultaneously",
            "Experiment with new technologies or tools",
            "Write, sketch, or create without strict plans"
          ],
          color: "bg-purple-100 text-purple-800 border-purple-200"
        },
        {
          category: "Adventure & Learning",
          icon: Zap,
          activities: [
            "Take spontaneous trips to new places",
            "Try extreme sports or adventurous activities",
            "Learn about diverse topics through podcasts",
            "Attend workshops in completely new fields"
          ],
          color: "bg-yellow-100 text-yellow-800 border-yellow-200"
        }
      ],
      INFJ: [
        {
          category: "Meaningful Connections",
          icon: Heart,
          activities: [
            "Have deep one-on-one conversations with close friends",
            "Volunteer for causes you deeply care about",
            "Practice active listening and empathy with others",
            "Write heartfelt letters or messages to loved ones"
          ],
          color: "bg-green-100 text-green-800 border-green-200"
        },
        {
          category: "Creative Expression",
          icon: Palette,
          activities: [
            "Write poetry, stories, or personal reflections",
            "Create art that expresses your inner world",
            "Practice photography to capture meaningful moments",
            "Learn a musical instrument for emotional expression"
          ],
          color: "bg-pink-100 text-pink-800 border-pink-200"
        },
        {
          category: "Spiritual Growth",
          icon: BookOpen,
          activities: [
            "Practice meditation and mindfulness daily",
            "Read books on personal growth and spirituality",
            "Spend time in nature for inner peace",
            "Keep a gratitude journal and reflect regularly"
          ],
          color: "bg-blue-100 text-blue-800 border-blue-200"
        }
      ],
      INFP: [
        {
          category: "Authentic Expression",
          icon: Palette,
          activities: [
            "Create art, music, or writing from your heart",
            "Express yourself through dance or movement",
            "Decorate your personal space to reflect your values",
            "Practice creative writing or storytelling"
          ],
          color: "bg-pink-100 text-pink-800 border-pink-200"
        },
        {
          category: "Values-Based Action",
          icon: Heart,
          activities: [
            "Volunteer for causes aligned with your beliefs",
            "Support friends going through difficult times",
            "Practice random acts of kindness daily",
            "Advocate for social issues you care about"
          ],
          color: "bg-green-100 text-green-800 border-green-200"
        },
        {
          category: "Personal Reflection",
          icon: BookOpen,
          activities: [
            "Keep a personal journal for self-discovery",
            "Take long walks in beautiful, peaceful settings",
            "Read books that inspire and move you emotionally",
            "Practice meditation focused on loving-kindness"
          ],
          color: "bg-blue-100 text-blue-800 border-blue-200"
        }
      ],
      ENFJ: [
        {
          category: "Community Building",
          icon: Users,
          activities: [
            "Organize group activities and social gatherings",
            "Lead community service projects",
            "Teach or mentor others in your skills",
            "Create supportive environments for others to grow"
          ],
          color: "bg-red-100 text-red-800 border-red-200"
        },
        {
          category: "Personal Development",
          icon: Heart,
          activities: [
            "Practice self-care rituals consistently",
            "Set boundaries while maintaining compassion",
            "Engage in activities that recharge your energy",
            "Take time for personal reflection and growth"
          ],
          color: "bg-green-100 text-green-800 border-green-200"
        },
        {
          category: "Creative Leadership",
          icon: Lightbulb,
          activities: [
            "Create inspiring presentations or content",
            "Lead creative workshops or group activities",
            "Write motivational content or speak publicly",
            "Design programs that help others reach goals"
          ],
          color: "bg-purple-100 text-purple-800 border-purple-200"
        }
      ],
      ENFP: [
        {
          category: "Social Energy",
          icon: Users,
          activities: [
            "Meet new people in diverse social settings",
            "Join clubs or groups based on your interests",
            "Attend parties, festivals, and community events",
            "Plan fun group activities and adventures"
          ],
          color: "bg-red-100 text-red-800 border-red-200"
        },
        {
          category: "Creative Adventures",
          icon: Palette,
          activities: [
            "Try different art forms and creative mediums",
            "Start passion projects that excite you",
            "Explore new places and document the experience",
            "Learn new skills through fun, hands-on activities"
          ],
          color: "bg-pink-100 text-pink-800 border-pink-200"
        },
        {
          category: "Inspirational Growth",
          icon: Zap,
          activities: [
            "Attend motivational events and conferences",
            "Read uplifting books and listen to positive podcasts",
            "Practice gratitude and celebrate small victories",
            "Share your enthusiasm and inspire others"
          ],
          color: "bg-yellow-100 text-yellow-800 border-yellow-200"
        }
      ],
      ISTJ: [
        {
          category: "Structured Wellness",
          icon: Heart,
          activities: [
            "Follow a consistent exercise routine",
            "Create and stick to healthy daily habits",
            "Practice stress management through routine",
            "Maintain regular sleep and meal schedules"
          ],
          color: "bg-green-100 text-green-800 border-green-200"
        },
        {
          category: "Skill Building",
          icon: BookOpen,
          activities: [
            "Take courses to improve professional skills",
            "Learn practical skills through step-by-step guides",
            "Organize and optimize your living or work space",
            "Master traditional crafts or hobbies methodically"
          ],
          color: "bg-blue-100 text-blue-800 border-blue-200"
        },
        {
          category: "Reliable Recreation",
          icon: Dumbbell,
          activities: [
            "Engage in regular, predictable physical activities",
            "Join established clubs or community groups",
            "Practice hobbies with clear rules and structure",
            "Maintain traditions that bring comfort and joy"
          ],
          color: "bg-orange-100 text-orange-800 border-orange-200"
        }
      ],
      ISFJ: [
        {
          category: "Caring Connections",
          icon: Heart,
          activities: [
            "Cook meals for family and friends",
            "Create comfort through acts of service",
            "Practice gentle self-care routines",
            "Maintain close, nurturing relationships"
          ],
          color: "bg-green-100 text-green-800 border-green-200"
        },
        {
          category: "Peaceful Activities",
          icon: BookOpen,
          activities: [
            "Read comforting books in cozy settings",
            "Practice gentle crafts like knitting or gardening",
            "Take peaceful walks in familiar, beautiful places",
            "Listen to soothing music while doing quiet activities"
          ],
          color: "bg-blue-100 text-blue-800 border-blue-200"
        },
        {
          category: "Supportive Community",
          icon: Users,
          activities: [
            "Volunteer in supportive, helping roles",
            "Participate in small, close-knit community groups",
            "Offer emotional support to friends and family",
            "Engage in team activities where everyone feels valued"
          ],
          color: "bg-red-100 text-red-800 border-red-200"
        }
      ],
      ESTJ: [
        {
          category: "Leadership & Achievement",
          icon: Zap,
          activities: [
            "Lead community projects or initiatives",
            "Set and achieve challenging fitness goals",
            "Organize events and coordinate team activities",
            "Take on responsibilities that showcase your skills"
          ],
          color: "bg-yellow-100 text-yellow-800 border-yellow-200"
        },
        {
          category: "Social Leadership",
          icon: Users,
          activities: [
            "Host gatherings and bring people together",
            "Join professional or community leadership roles",
            "Coach or mentor others in skill development",
            "Participate actively in team sports or group fitness"
          ],
          color: "bg-red-100 text-red-800 border-red-200"
        },
        {
          category: "Structured Growth",
          icon: BookOpen,
          activities: [
            "Take courses that lead to certifications",
            "Read biographies of successful leaders",
            "Attend workshops on management and efficiency",
            "Create and follow detailed personal improvement plans"
          ],
          color: "bg-blue-100 text-blue-800 border-blue-200"
        }
      ],
      ESFJ: [
        {
          category: "Social Harmony",
          icon: Users,
          activities: [
            "Host social gatherings and celebrations",
            "Participate in community events and traditions",
            "Create welcoming environments for others",
            "Join group activities where everyone feels included"
          ],
          color: "bg-red-100 text-red-800 border-red-200"
        },
        {
          category: "Caring Activities",
          icon: Heart,
          activities: [
            "Practice self-care while caring for others",
            "Volunteer in roles that help people directly",
            "Create beautiful, comfortable spaces for loved ones",
            "Express appreciation and gratitude to others regularly"
          ],
          color: "bg-green-100 text-green-800 border-green-200"
        },
        {
          category: "Creative Expression",
          icon: Palette,
          activities: [
            "Engage in crafts that create gifts for others",
            "Decorate and beautify shared spaces",
            "Learn cooking and baking to share with loved ones",
            "Practice photography to capture happy moments"
          ],
          color: "bg-pink-100 text-pink-800 border-pink-200"
        }
      ],
      ISTP: [
        {
          category: "Hands-On Learning",
          icon: Zap,
          activities: [
            "Build, repair, or create things with your hands",
            "Learn practical skills through direct experience",
            "Work on mechanical projects or crafts",
            "Experiment with tools and techniques independently"
          ],
          color: "bg-yellow-100 text-yellow-800 border-yellow-200"
        },
        {
          category: "Active Adventure",
          icon: Dumbbell,
          activities: [
            "Engage in individual sports or outdoor activities",
            "Try new physical challenges and adventures",
            "Practice skills that require precision and focus",
            "Explore nature through hiking, cycling, or climbing"
          ],
          color: "bg-orange-100 text-orange-800 border-orange-200"
        },
        {
          category: "Independent Exploration",
          icon: Camera,
          activities: [
            "Travel and explore new places alone or with close friends",
            "Practice photography or document your experiences",
            "Learn through trial and error without formal instruction",
            "Take breaks in quiet, natural settings to recharge"
          ],
          color: "bg-blue-100 text-blue-800 border-blue-200"
        }
      ],
      ISFP: [
        {
          category: "Artistic Expression",
          icon: Palette,
          activities: [
            "Create art, music, or crafts that reflect your feelings",
            "Express yourself through dance, movement, or performance",
            "Explore different artistic mediums and techniques",
            "Use creativity as a form of emotional processing"
          ],
          color: "bg-pink-100 text-pink-800 border-pink-200"
        },
        {
          category: "Nature Connection",
          icon: Heart,
          activities: [
            "Spend time in natural settings for peace and inspiration",
            "Practice mindfulness and meditation outdoors",
            "Garden or care for plants and animals",
            "Take photography walks to capture natural beauty"
          ],
          color: "bg-green-100 text-green-800 border-green-200"
        },
        {
          category: "Gentle Growth",
          icon: BookOpen,
          activities: [
            "Read books that inspire and move you emotionally",
            "Practice gentle, self-compassionate personal growth",
            "Learn new skills at your own pace without pressure",
            "Engage in quiet reflection and journaling"
          ],
          color: "bg-blue-100 text-blue-800 border-blue-200"
        }
      ],
      ESTP: [
        {
          category: "Active Social Life",
          icon: Users,
          activities: [
            "Participate in group sports and team activities",
            "Attend social events, parties, and gatherings",
            "Try new restaurants and social experiences",
            "Engage in competitive activities with friends"
          ],
          color: "bg-red-100 text-red-800 border-red-200"
        },
        {
          category: "Physical Adventure",
          icon: Dumbbell,
          activities: [
            "Try extreme sports and adventurous activities",
            "Engage in high-energy workouts and fitness challenges",
            "Go on spontaneous outdoor adventures",
            "Practice sports that require quick reflexes and skill"
          ],
          color: "bg-orange-100 text-orange-800 border-orange-200"
        },
        {
          category: "Spontaneous Fun",
          icon: Zap,
          activities: [
            "Make impulsive plans and embrace spontaneity",
            "Try new activities and experiences regularly",
            "Travel to exciting destinations with friends",
            "Engage in activities that provide immediate enjoyment"
          ],
          color: "bg-yellow-100 text-yellow-800 border-yellow-200"
        }
      ],
      ESFP: [
        {
          category: "Joyful Social Connection",
          icon: Users,
          activities: [
            "Organize fun gatherings and celebration events",
            "Dance, sing, or perform for the joy of self-expression",
            "Meet new people and make friends easily",
            "Participate in group activities that bring laughter"
          ],
          color: "bg-red-100 text-red-800 border-red-200"
        },
        {
          category: "Creative Performance",
          icon: Music,
          activities: [
            "Take drama, music, or dance classes",
            "Share your talents through performances or social media",
            "Try different forms of artistic expression",
            "Create content that brings joy to others"
          ],
          color: "bg-purple-100 text-purple-800 border-purple-200"
        },
        {
          category: "Positive Energy",
          icon: Zap,
          activities: [
            "Practice gratitude and celebrate life's small pleasures",
            "Engage in activities that boost your mood naturally",
            "Spread positivity and encourage others",
            "Try new experiences that excite and energize you"
          ],
          color: "bg-yellow-100 text-yellow-800 border-yellow-200"
        }
      ]
    };

    return activityMap[type] || [
      {
        category: "General Wellness",
        icon: Heart,
        activities: [
          "Practice mindfulness and meditation",
          "Engage in regular physical activity",
          "Connect with supportive friends and family",
          "Pursue hobbies that bring you joy"
        ],
        color: "bg-green-100 text-green-800 border-green-200"
      },
      {
        category: "Personal Growth",
        icon: BookOpen,
        activities: [
          "Set achievable goals and celebrate progress",
          "Learn something new that interests you",
          "Practice self-reflection and journaling",
          "Try activities outside your comfort zone"
        ],
        color: "bg-blue-100 text-blue-800 border-blue-200"
      }
    ];
  };

  const progress = ((currentQuestion + 1) / questions.length) * 100;

  if (isComplete && results) {
    return (
      <div className="max-w-4xl mx-auto p-4 space-y-6">
        <Card>
          <CardHeader className="text-center">
            <div className="mx-auto w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4">
              <CheckCircle className="h-8 w-8 text-primary" />
            </div>
            <CardTitle className="text-3xl font-salina-medium" data-testid="personality-type">
              {results.type} - {results.fullName}
            </CardTitle>
            <CardDescription className="text-lg text-description mt-4">
              Based on your responses, here's your comprehensive personality analysis
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-8">
            {/* Main Description */}
            <div className="text-center p-6 bg-accent/20 rounded-lg">
              <p className="text-lg leading-relaxed text-description" data-testid="personality-description">
                {results.description}
              </p>
            </div>

            {/* Four Dimensions */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {Object.entries(results.dimensions).map(([key, dimension]) => {
                const dimensionLabels = {
                  EI: { E: "Extraversion", I: "Introversion" },
                  SN: { S: "Sensing", N: "Intuition" },
                  TF: { T: "Thinking", F: "Feeling" },
                  JP: { J: "Judging", P: "Perceiving" }
                };
                
                const labels = dimensionLabels[key as keyof typeof dimensionLabels];
                const maxScore = 10; // Maximum possible score per dimension (5 questions × 2 points)
                const percentage = Math.round((dimension.score / maxScore) * 100);
                
                return (
                  <div key={key} className="space-y-3 p-4 bg-card/50 rounded-lg border" data-testid={`dimension-${key.toLowerCase()}`}>
                    <div className="flex justify-between items-center">
                      <h3 className="font-semibold text-lg">
                        {key === "EI" && `${labels[dimension.preference as keyof typeof labels]} (${dimension.preference})`}
                        {key === "SN" && `${labels[dimension.preference as keyof typeof labels]} (${dimension.preference})`}
                        {key === "TF" && `${labels[dimension.preference as keyof typeof labels]} (${dimension.preference})`}
                        {key === "JP" && `${labels[dimension.preference as keyof typeof labels]} (${dimension.preference})`}
                      </h3>
                      <span className="text-xl font-bold text-primary">{percentage}%</span>
                    </div>
                    <Progress value={percentage} className="h-3" />
                    <p className="text-sm text-muted-foreground">{dimension.description}</p>
                  </div>
                );
              })}
            </div>

            {/* Strengths */}
            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-center">Your Key Strengths</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {results.strengths.map((strength, index) => (
                  <div 
                    key={index} 
                    className="p-3 bg-primary/10 rounded-lg text-center border border-primary/20"
                    data-testid={`strength-${index}`}
                  >
                    <span className="font-medium text-primary">{strength}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Activity Recommendations */}
            <div className="space-y-6">
              <div className="text-center">
                <h3 className="text-2xl font-semibold mb-2 font-salina-medium">Personalized Wellness Activities</h3>
                <p className="text-description">
                  Based on your <strong>{results.fullName}</strong> personality, these activities are specially chosen to boost your happiness and wellbeing.
                </p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {results.activityRecommendations.map((category, categoryIndex) => {
                  const Icon = category.icon;
                  return (
                    <Card key={categoryIndex} className="hover-elevate" data-testid={`activity-category-${categoryIndex}`}>
                      <CardHeader className="pb-3">
                        <div className="flex items-center gap-3 mb-2">
                          <div className={`p-2 rounded-lg ${category.color}`}>
                            <Icon className="h-5 w-5" />
                          </div>
                          <CardTitle className="text-lg">{category.category}</CardTitle>
                        </div>
                      </CardHeader>
                      <CardContent className="space-y-2">
                        {category.activities.map((activity, activityIndex) => (
                          <div 
                            key={activityIndex}
                            className="flex items-start gap-3 p-3 bg-accent/10 rounded-lg border border-accent/20 hover-elevate"
                            data-testid={`activity-${categoryIndex}-${activityIndex}`}
                          >
                            <div className="w-2 h-2 rounded-full bg-accent mt-2 flex-shrink-0" />
                            <p className="text-sm text-description leading-relaxed">
                              {activity}
                            </p>
                          </div>
                        ))}
                      </CardContent>
                    </Card>
                  );
                })}
              </div>

              <div className="mt-6 p-6 bg-gradient-to-r from-primary/10 to-accent/10 rounded-lg border">
                <div className="text-center space-y-3">
                  <div className="flex justify-center">
                    <Heart className="h-8 w-8 text-primary" />
                  </div>
                  <h4 className="font-semibold text-lg">Your Wellness Journey Starts Here</h4>
                  <p className="text-description max-w-2xl mx-auto">
                    These personalized activities are designed to align with your natural preferences and strengths. 
                    Try incorporating 1-2 activities from different categories into your weekly routine for optimal wellbeing and happiness.
                  </p>
                  <div className="flex justify-center gap-2 mt-4">
                    <Badge variant="secondary">Personalized for {results.type}</Badge>
                    <Badge variant="outline">Evidence-based</Badge>
                    <Badge variant="outline">Therapeutic</Badge>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="mt-8 p-6 bg-accent/30 rounded-lg border">
              <h4 className="font-semibold mb-3 text-lg">Personalized Mental Health Insights</h4>
              <p className="text-muted-foreground leading-relaxed">
                As a <strong>{results.fullName}</strong>, your mental wellness journey is unique. Your AI companion 
                will use these personality insights to provide tailored support strategies, communication styles, 
                and coping mechanisms that align with your natural preferences and strengths.
              </p>
            </div>
            
            <Button 
              className="w-full font-salina-medium" 
              onClick={() => window.location.reload()}
              data-testid="button-retake-test"
            >
              Retake Assessment
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  const currentQ = questions[currentQuestion];

  return (
    <div className="max-w-2xl mx-auto p-4 space-y-6">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Brain className="h-5 w-5 text-primary" />
              <CardTitle>Personality Assessment</CardTitle>
            </div>
            <span className="text-sm text-muted-foreground">
              {currentQuestion + 1} of {questions.length}
            </span>
          </div>
          <Progress value={progress} className="mb-4" />
          <CardDescription>
            This comprehensive 20-question assessment identifies your personality type among 16 distinct types 
            based on four key dimensions, helping us provide personalized mental health support.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-4">
            <h3 className="text-xl font-semibold" data-testid="question-text">
              {currentQ.text}
            </h3>
            
            <RadioGroup 
              value={answers[currentQuestion] || ""} 
              onValueChange={handleAnswerChange}
              className="space-y-3"
            >
              {currentQ.options.map((option, index) => (
                <div 
                  key={index} 
                  className="flex items-start space-x-3 p-3 rounded-lg hover:bg-muted/50 transition-colors"
                >
                  <RadioGroupItem 
                    value={option.value} 
                    id={`option-${index}`}
                    data-testid={`radio-option-${index}`}
                    className="mt-1"
                  />
                  <Label 
                    htmlFor={`option-${index}`} 
                    className="text-sm leading-relaxed cursor-pointer flex-1"
                  >
                    {option.label}
                  </Label>
                </div>
              ))}
            </RadioGroup>
          </div>
          
          <div className="flex justify-between pt-6">
            <Button
              variant="outline"
              onClick={prevQuestion}
              disabled={currentQuestion === 0}
              data-testid="button-previous"
            >
              <ChevronLeft className="h-4 w-4 mr-2" />
              Previous
            </Button>
            
            <Button
              onClick={nextQuestion}
              disabled={!answers[currentQuestion]}
              data-testid="button-next"
            >
              {currentQuestion === questions.length - 1 ? "Complete Test" : "Next"}
              <ChevronRight className="h-4 w-4 ml-2" />
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}