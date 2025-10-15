import { Link, Stack } from "expo-router";
import { Button, Text, View } from "react-native";

export default function ThirdScreen() {
    return (
        <View style={{
            flex: 1,
            justifyContent: "center",
            alignItems: "center",
        }}>
            <Stack.Screen
                options={{
                    title: "Third Page",
                    headerStyle: { backgroundColor: "#6cf41eff" },
                    headerTintColor: "#fff",
                }}
            />
            <Text>This is the third page!</Text>
            <Link href="/" asChild>
                <Button title="Press" />
            </Link>
              <Link href="/" dismissTo asChild>
            <Button title="Press to Go Back to Index" />
            </Link>
        </View>
    )
}
