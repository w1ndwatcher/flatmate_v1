import { router } from 'expo-router';
import { useState } from 'react';

import { Button } from '@/components/Button';
import { Dropdown } from '@/components/Dropdown';
import { Screen } from '@/components/Screen';
import { STATES } from '@/data/places';
import { useSession } from '@/lib/session';

const toOptions = (names: string[]) => names.map((name) => ({ label: name, value: name }));

export default function LocationScreen() {
  const { draft, updateDraft } = useSession();
  const [state, setState] = useState(draft.state ?? '');
  const [city, setCity] = useState(draft.city ?? '');
  const [area, setArea] = useState(draft.area ?? '');

  const cities = STATES.find((item) => item.name === state)?.cities ?? [];
  const areas = cities.find((item) => item.name === city)?.areas ?? [];
  const complete = city !== '' && (areas.length === 0 || area !== '');

  function next() {
    updateDraft({ state, city, area });
    router.push('/preferences');
  }

  return (
    <Screen
      title={draft.role === 'lister' ? 'Where is your place?' : 'Where do you want to live?'}
      hint="Only your area and city are shown. Never your exact address.">
      <Dropdown
        label="State"
        placeholder="Select a state"
        options={toOptions(STATES.map((item) => item.name))}
        value={state}
        onChange={(value) => {
          if (value === state) return;
          setState(value);
          setCity('');
          setArea('');
        }}
      />
      {cities.length > 0 && (
        <Dropdown
          label="City"
          placeholder="Select a city"
          options={toOptions(cities.map((item) => item.name))}
          value={city}
          onChange={(value) => {
            if (value === city) return;
            setCity(value);
            setArea('');
          }}
        />
      )}
      {areas.length > 0 && (
        <Dropdown
          label="Area"
          placeholder="Select an area"
          options={toOptions(areas)}
          value={area}
          onChange={setArea}
        />
      )}
      <Button label="Continue" onPress={next} disabled={!complete} />
    </Screen>
  );
}
