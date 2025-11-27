import { Slot } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { SavedPropertiesProvider } from '../../context/SavedPropertiesContext';

export default function Layout() {
  return (
    <SavedPropertiesProvider>
      <SafeAreaView style={{ flex: 1 }}>
        <Slot />
      </SafeAreaView>
    </SavedPropertiesProvider>
  );
}
