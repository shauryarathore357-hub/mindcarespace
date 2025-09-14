import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Camera, CameraOff, Play, Square, Loader2 } from "lucide-react";

interface EmotionData {
  emotion: string;
  confidence: number;
  timestamp: Date;
}

interface EmotionDetectionProps {
  onEmotionDetected?: (emotion: EmotionData) => void;
}

export function EmotionDetection({ onEmotionDetected }: EmotionDetectionProps) {
  const [isActive, setIsActive] = useState(false);
  const [currentEmotion, setCurrentEmotion] = useState<EmotionData | null>(null);
  const [emotionHistory, setEmotionHistory] = useState<EmotionData[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  // Mock emotions for demo purposes
  const mockEmotions = ["happy", "calm", "focused", "stressed", "sad", "excited", "neutral"];

  const startDetection = async () => {
    if (isLoading || isActive) return;

    setIsLoading(true);
    setError(null);

    try {
      // Check if browser supports getUserMedia
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        throw new Error("Camera access is not supported in this browser");
      }

      // Request camera access with specific constraints
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { 
          width: { ideal: 640 },
          height: { ideal: 480 },
          facingMode: 'user'
        } 
      });

      // Store stream reference for cleanup
      streamRef.current = stream;

      // Set up video element
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        
        // Wait for video to be ready and play
        await new Promise<void>((resolve, reject) => {
          if (!videoRef.current) {
            reject(new Error("Video element not found"));
            return;
          }

          const video = videoRef.current;
          
          const onCanPlay = () => {
            video.removeEventListener('canplay', onCanPlay);
            video.removeEventListener('error', onError);
            resolve();
          };

          const onError = () => {
            video.removeEventListener('canplay', onCanPlay);
            video.removeEventListener('error', onError);
            reject(new Error("Failed to load video"));
          };

          video.addEventListener('canplay', onCanPlay);
          video.addEventListener('error', onError);

          // Start playing
          video.play().catch(reject);
        });
      }
      
      setIsActive(true);
      
      // Start mock emotion detection every 3 seconds
      intervalRef.current = setInterval(() => {
        const randomEmotion = mockEmotions[Math.floor(Math.random() * mockEmotions.length)];
        const emotionData: EmotionData = {
          emotion: randomEmotion,
          confidence: Math.random() * 0.4 + 0.6, // 60-100% confidence
          timestamp: new Date()
        };
        
        setCurrentEmotion(emotionData);
        setEmotionHistory(prev => [emotionData, ...prev].slice(0, 10));
        onEmotionDetected?.(emotionData);
        console.log("Emotion detected:", emotionData);
      }, 3000);

    } catch (err) {
      console.error("Camera error:", err);
      let errorMessage = "Failed to access camera. ";
      
      if (err instanceof Error) {
        if (err.name === 'NotAllowedError') {
          errorMessage += "Please allow camera permissions and try again.";
        } else if (err.name === 'NotFoundError') {
          errorMessage += "No camera found on this device.";
        } else if (err.name === 'NotReadableError') {
          errorMessage += "Camera is being used by another application.";
        } else {
          errorMessage += err.message;
        }
      } else {
        errorMessage += "Unknown error occurred.";
      }
      
      setError(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  const stopDetection = () => {
    // Stop the camera stream
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
    }

    // Clear video source
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }

    // Clear emotion detection interval
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }

    setIsActive(false);
    setCurrentEmotion(null);
  };

  // Cleanup on component unmount
  useEffect(() => {
    return () => {
      stopDetection();
    };
  }, []);

  const getEmotionColor = (emotion: string) => {
    const colors = {
      happy: "bg-yellow-100 text-yellow-800 border-yellow-200",
      calm: "bg-blue-100 text-blue-800 border-blue-200",
      focused: "bg-green-100 text-green-800 border-green-200",
      stressed: "bg-red-100 text-red-800 border-red-200",
      sad: "bg-gray-100 text-gray-800 border-gray-200",
      excited: "bg-orange-100 text-orange-800 border-orange-200",
      neutral: "bg-slate-100 text-slate-800 border-slate-200"
    };
    return colors[emotion as keyof typeof colors] || "bg-gray-100 text-gray-800 border-gray-200";
  };

  return (
    <div className="max-w-4xl mx-auto p-4 space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Camera className="h-5 w-5" />
            Real-time Emotion Detection
          </CardTitle>
          <CardDescription>
            Use your camera to analyze emotions in real-time. Your facial expressions help us understand your current mental state.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Camera Feed */}
          <div className="relative">
            <div className="aspect-video bg-muted rounded-lg overflow-hidden flex items-center justify-center">
              {isActive ? (
                <video
                  ref={videoRef}
                  autoPlay
                  muted
                  className="w-full h-full object-cover"
                  data-testid="video-emotion-feed"
                />
              ) : (
                <div className="text-center text-muted-foreground">
                  <Camera className="h-16 w-16 mx-auto mb-4 opacity-50" />
                  <p>Camera feed will appear here</p>
                </div>
              )}
            </div>
            
            {/* Emotion Overlay */}
            {currentEmotion && isActive && (
              <div className="absolute top-4 left-4">
                <Badge 
                  className={`${getEmotionColor(currentEmotion.emotion)} px-3 py-1`}
                  data-testid="badge-current-emotion"
                >
                  {currentEmotion.emotion} ({Math.round(currentEmotion.confidence * 100)}%)
                </Badge>
              </div>
            )}
          </div>

          {/* Controls */}
          <div className="flex gap-4 justify-center">
            {!isActive ? (
              <Button 
                onClick={startDetection} 
                disabled={isLoading}
                data-testid="button-start-detection"
              >
                {isLoading ? (
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                ) : (
                  <Play className="h-4 w-4 mr-2" />
                )}
                {isLoading ? "Starting Camera..." : "Start Detection"}
              </Button>
            ) : (
              <Button 
                variant="destructive" 
                onClick={stopDetection} 
                disabled={isLoading}
                data-testid="button-stop-detection"
              >
                <Square className="h-4 w-4 mr-2" />
                Stop Detection
              </Button>
            )}
          </div>

          {error && (
            <div className="bg-destructive/10 border border-destructive/20 rounded-lg p-4 text-destructive">
              <div className="flex items-center gap-2">
                <CameraOff className="h-4 w-4" />
                <span className="font-medium">Camera Error</span>
              </div>
              <p className="mt-1 text-sm">{error}</p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Emotion History */}
      {emotionHistory.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Recent Emotions</CardTitle>
            <CardDescription>
              Your emotional patterns over the last few minutes
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {emotionHistory.map((emotion, index) => (
                <div 
                  key={index} 
                  className="flex items-center justify-between p-3 bg-muted/50 rounded-lg"
                  data-testid={`emotion-history-${index}`}
                >
                  <div className="flex items-center gap-3">
                    <Badge className={getEmotionColor(emotion.emotion)}>
                      {emotion.emotion}
                    </Badge>
                    <span className="text-sm text-muted-foreground">
                      {Math.round(emotion.confidence * 100)}% confidence
                    </span>
                  </div>
                  <span className="text-sm text-muted-foreground">
                    {emotion.timestamp.toLocaleTimeString()}
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}