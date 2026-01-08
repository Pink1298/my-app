import { Button } from '@/components/ui/Button';
import { ScreenWrapper } from '@/components/ui/ScreenWrapper';
import { useRouter } from 'expo-router';
import { Text } from 'react-native';

export default function ModalScreen() {
  const router = useRouter();

  return (
    <ScreenWrapper className="bg-white dark:bg-zinc-900 justify-center items-center p-4">
      <Text className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Modal Title</Text>
      <Text className="text-base text-gray-500 dark:text-gray-400 text-center mb-8">
        This is a modal screen with full dark mode support.
      </Text>
      <Button title="Close Modal" onPress={() => router.back()} className="w-full" />
    </ScreenWrapper>
  );
}
