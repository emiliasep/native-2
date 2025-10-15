import { Link, Stack } from "expo-router";
import { Button, Text, View } from "react-native";

export default function SecondScreen() {
    return (
        <View style={{
            flex: 1,
            justifyContent: "center",
            alignItems: "center",
        }}>
            <Stack.Screen
                options={{
                    title: "Second Page",
                    headerStyle: { backgroundColor: "#f4ed1eff" },
                    headerTintColor: "#fff",
                }}
            />
            <Text>This is the second page!</Text>
            <Link href="/third" asChild>
            <Button title="Press to Third" />
            </Link>
            <Link href="/" dismissTo asChild>
            <Button title="Press to Go Back" />
            </Link>
        </View>
    )
}
