import { EmptyState } from '@/components/EmptyState';

export default function ProfileScreen() {
  return (
    <EmptyState
      icon={{ ios: 'person', android: 'person', web: 'person' }}
      title="Your profile"
      message="Your details, preferences and photos will appear here."
    />
  );
}
