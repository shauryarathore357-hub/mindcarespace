import { FeatureCards } from '../FeatureCards';

export default function FeatureCardsExample() {
  return (
    <FeatureCards
      onFeatureClick={(feature) => console.log('Feature clicked:', feature)}
    />
  );
}