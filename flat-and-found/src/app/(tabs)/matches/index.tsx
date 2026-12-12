import { EmptyState } from '@/components/EmptyState';

export default function MatchesScreen() {
  return (
    <EmptyState
      icon={{ ios: 'heart', android: 'favorite', web: 'favorite' }}
      title="No matches yet"
      message="When you both like each other, you can chat here."
    />
  );
}
