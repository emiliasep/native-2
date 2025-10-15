import { Link, Stack } from "expo-router";
import { Button, Text, View } from "react-native";

export default function Index() {
  return (

      <View style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
      >
        <Stack.Screen
          options={{
            title: 'My Application',
            headerStyle: { backgroundColor: '#f4901eff' },
            headerTintColor: '#fff',
            headerTitleStyle: {
              fontWeight: 'bold',
            },
          }}
        />
        <Text>Hello, This is my App!</Text>
        <Link href='/second' push asChild>
          <Button title="Press to second" />
        </Link>
      </View>

      );
}
