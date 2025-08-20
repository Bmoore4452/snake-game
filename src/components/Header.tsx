import { TouchableOpacity, StyleSheet, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { Colors } from "../styles/Colors";
import { FontAwesome } from "@expo/vector-icons";
import { JSX } from "react";

interface HeaderProps {
    reloadGame: () => void;
    pauseGame: () => void;
    children: JSX.Element;
    isPaused: boolean;

}

export default function Header({ reloadGame, pauseGame, children, isPaused }: HeaderProps): JSX.Element {
    return (
        <View style={styles.header}>
            <TouchableOpacity onPress={reloadGame}>
                <FontAwesome name="refresh" size={24} color={Colors.text} />
            </TouchableOpacity>
            <TouchableOpacity onPress={pauseGame}>
                <Ionicons name={isPaused ? "play" : "pause"} size={24} color={Colors.text} style={{alignItems: "center" }} />
            </TouchableOpacity>
            {children}
        </View>
    );
}

const styles = StyleSheet.create({
    header: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        padding: 16,
        backgroundColor: Colors.background,
    },
});
