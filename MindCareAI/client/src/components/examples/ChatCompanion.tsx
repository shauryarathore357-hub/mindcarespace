import { ChatCompanion } from '../ChatCompanion';

export default function ChatCompanionExample() {
  return (
    <div className="h-screen p-4">
      <ChatCompanion
        onMessageSent={(message) => console.log('Message sent:', message)}
      />
    </div>
  );
}