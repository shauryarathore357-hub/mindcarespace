import { EmotionDetection } from '../EmotionDetection';

export default function EmotionDetectionExample() {
  return (
    <EmotionDetection
      onEmotionDetected={(emotion) => console.log('Emotion detected:', emotion)}
    />
  );
}