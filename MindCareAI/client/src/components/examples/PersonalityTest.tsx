import { PersonalityTest } from '../PersonalityTest';

export default function PersonalityTestExample() {
  return (
    <PersonalityTest
      onTestComplete={(results) => console.log('Test completed:', results)}
    />
  );
}