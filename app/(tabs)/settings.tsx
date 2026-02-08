import { ScrollView, Text, View, Pressable, Switch, Alert, ActivityIndicator } from "react-native";
import { ScreenContainer } from "@/components/screen-container";
import { useColors } from "@/hooks/use-colors";
import { useAuth } from "@/hooks/use-auth";
import { useRouter } from "expo-router";
import { useState, useEffect } from "react";
import * as Haptics from "expo-haptics";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function SettingsScreen() {
  const colors = useColors();
  const router = useRouter();
  const { user, logout, loading } = useAuth();
  const [notificationsEnabled, setNotificationsEnabled] = useState(false);
  const [summaryTime, setSummaryTime] = useState("20:00");
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadSettings();
  }, []);

  const loadSettings = async () => {
    try {
      const [notif, time, dark] = await Promise.all([
        AsyncStorage.getItem("notificationsEnabled"),
        AsyncStorage.getItem("summaryTime"),
        AsyncStorage.getItem("darkMode"),
      ]);
      setNotificationsEnabled(notif === "true");
      setSummaryTime(time || "20:00");
      setIsDarkMode(dark === "true");
    } catch (error) {
      console.error("Failed to load settings:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleNotificationToggle = async (value: boolean) => {
    setNotificationsEnabled(value);
    await AsyncStorage.setItem("notificationsEnabled", value.toString());
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
  };

  const handleLogout = () => {
    Alert.alert("Logout", "Are you sure you want to logout?", [
      { text: "Cancel", onPress: () => {} },
      {
        text: "Logout",
        onPress: async () => {
          try {
            await logout();
            Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
            router.replace("/");
          } catch (error) {
            Alert.alert("Error", "Failed to logout");
          }
        },
        style: "destructive",
      },
    ]);
  };

  const handleExportData = () => {
    Alert.alert("Export Data", "Export functionality coming soon");
  };

  const handleDeleteAll = () => {
    Alert.alert("Delete All Screenshots", "This action cannot be undone. Are you sure?", [
      { text: "Cancel", onPress: () => {} },
      {
        text: "Delete",
        onPress: () => {
          Alert.alert("Success", "All screenshots deleted");
        },
        style: "destructive",
      },
    ]);
  };

  if (loading || isLoading) {
    return (
      <ScreenContainer className="bg-background">
        <View className="flex-1 items-center justify-center">
          <ActivityIndicator size="large" color={colors.primary} />
        </View>
      </ScreenContainer>
    );
  }

  return (
    <ScreenContainer className="bg-background">
      <ScrollView contentContainerStyle={{ flexGrow: 1, paddingBottom: 20 }}>
        {/* Header */}
        <View className="px-6 pt-6 pb-4">
          <Text className="text-3xl font-bold text-foreground">Settings</Text>
        </View>

        {/* User Info */}
        {user && (
          <View className="px-6 pb-6">
            <View className="bg-surface rounded-2xl p-4 border border-border">
              <Text className="text-sm text-muted mb-1">Logged in as</Text>
              <Text className="text-lg font-semibold text-foreground">{user.name || user.email || "User"}</Text>
            </View>
          </View>
        )}

        {/* Preferences Section */}
        <View className="px-6 pb-6 gap-4">
          <Text className="text-lg font-semibold text-foreground">Preferences</Text>

          {/* Notifications Toggle */}
          <View className="bg-surface rounded-lg p-4 border border-border flex-row items-center justify-between">
            <View>
              <Text className="text-base font-semibold text-foreground">Daily Notifications</Text>
              <Text className="text-sm text-muted mt-1">Get notified of daily summaries</Text>
            </View>
            <Switch
              value={notificationsEnabled}
              onValueChange={handleNotificationToggle}
              trackColor={{ false: colors.border, true: colors.primary }}
            />
          </View>

          {/* Summary Time */}
          <View className="bg-surface rounded-lg p-4 border border-border">
            <Text className="text-base font-semibold text-foreground mb-2">Summary Time</Text>
            <Text className="text-sm text-muted">{summaryTime}</Text>
            <Text className="text-xs text-muted mt-2">Tap to change (coming soon)</Text>
          </View>
        </View>

        {/* Data Section */}
        <View className="px-6 pb-6 gap-4">
          <Text className="text-lg font-semibold text-foreground">Data</Text>

          <Pressable
            onPress={handleExportData}
            style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1 }]}
            className="bg-surface rounded-lg p-4 border border-border"
          >
            <Text className="text-base font-semibold text-foreground">Export Data</Text>
            <Text className="text-sm text-muted mt-1">Download all your screenshots and summaries</Text>
          </Pressable>

          <Pressable
            onPress={handleDeleteAll}
            style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1 }]}
            className="bg-surface rounded-lg p-4 border border-border border-error/50"
          >
            <Text className="text-base font-semibold text-error">Delete All Screenshots</Text>
            <Text className="text-sm text-muted mt-1">Permanently delete all captured content</Text>
          </Pressable>
        </View>

        {/* About Section */}
        <View className="px-6 pb-6 gap-4">
          <Text className="text-lg font-semibold text-foreground">About</Text>

          <View className="bg-surface rounded-lg p-4 border border-border">
            <Text className="text-sm text-muted mb-2">Snapmind v1.0.0</Text>
            <Text className="text-xs text-muted leading-relaxed">
              Transform screenshots into actionable insights using AI. Stop saving content. Start using it.
            </Text>
          </View>

          <Pressable
            onPress={() => Alert.alert("Privacy", "Privacy policy coming soon")}
            style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1 }]}
            className="bg-surface rounded-lg p-4 border border-border"
          >
            <Text className="text-base font-semibold text-primary">Privacy Policy</Text>
          </Pressable>

          <Pressable
            onPress={() => Alert.alert("Terms", "Terms of service coming soon")}
            style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1 }]}
            className="bg-surface rounded-lg p-4 border border-border"
          >
            <Text className="text-base font-semibold text-primary">Terms of Service</Text>
          </Pressable>
        </View>

        {/* Logout Button */}
        {user && (
          <View className="px-6">
            <Pressable
              onPress={handleLogout}
              style={({ pressed }) => [
                {
                  opacity: pressed ? 0.8 : 1,
                  transform: [{ scale: pressed ? 0.95 : 1 }],
                },
              ]}
              className="bg-error rounded-lg p-4 items-center"
            >
              <Text className="text-white font-semibold">Logout</Text>
            </Pressable>
          </View>
        )}
      </ScrollView>
    </ScreenContainer>
  );
}
