import { EmptyState } from '@/components/EmptyState';

export default function DiscoverScreen() {
  return (
    <EmptyState
      icon={{ ios: 'rectangle.stack', android: 'style', web: 'style' }}
      title="No profiles yet"
      message="People looking for a flat or a flatmate will show up here."
    />
  );
}
