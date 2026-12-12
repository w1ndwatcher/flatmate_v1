import { Redirect } from 'expo-router';

/** Only reachable while signed out (see the root layout). */
export default function Index() {
  return <Redirect href="/welcome" />;
}
