import { Text, View } from "react-native";
import {Link} from "expo-router";
export default function Home() {
  return (
    <View className="flex-1 items-center justify-center bg-dark-200">
      <Text className="text-light-200 text-5xl font-bold">Welcome!</Text>
      <Link href="/onboarding">
        <Text className="text-white">Onboarding</Text>
      </Link>
      <Link href="/movie/avengers">
        <Text className="text-white">Avenger Movie</Text>
      </Link>
    </View>
  );
}
