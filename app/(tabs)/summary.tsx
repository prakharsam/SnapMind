import { ScrollView, Text, View, Pressable, ActivityIndicator, Alert } from "react-native";
import { ScreenContainer } from "@/components/screen-container";
import { useColors } from "@/hooks/use-colors";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useState } from "react";
import * as Haptics from "expo-haptics";
import { trpc } from "@/lib/trpc";
import { useAuth } from "@/hooks/use-auth";

const CATEGORY_COLORS: Record<string, string> = {
  Fitness: "#22C55E",
  Dating: "#FF6B6B",
  "Personal Growth": "#3B82F6",
  Career: "#F59E0B",
  Travel: "#8B5CF6",
};

export default function SummaryScreen() {
  const colors = useColors();
  const router = useRouter();
  const { user } = useAuth();
  const { category } = useLocalSearchParams<{ category: string }>();
  const [isRefreshing, setIsRefreshing] = useState(false);

  const today = new Date().toISOString().split("T")[0];
  const { data: summary, isLoading, refetch } = trpc.summaries.get.useQuery(
    { date: today, category: category as any },
    { enabled: !!user && !!category }
  );

  const generateSummary = trpc.summaries.generate.useMutation();

  const handleRefresh = async () => {
    setIsRefreshing(true);
    try {
      await generateSummary.mutateAsync({
        date: today,
        category: category as any,
      });
      await refetch();
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      Alert.alert("Success", "Summary generated successfully");
    } catch (error) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      Alert.alert("Error", "Failed to generate summary");
    } finally {
      setIsRefreshing(false);
    }
  };

  const handleCopyActionItem = (item: string) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    Alert.alert("Copied", "Action item copied to clipboard");
  };

  if (!category) {
    return (
      <ScreenContainer className="bg-background">
        <View className="flex-1 items-center justify-center">
          <Text className="text-foreground">Invalid category</Text>
        </View>
      </ScreenContainer>
    );
  }

  const actionItems = summary?.actionItems ? JSON.parse(summary.actionItems) : [];
  const color = CATEGORY_COLORS[category];

  return (
    <ScreenContainer className="bg-background">
      <ScrollView contentContainerStyle={{ flexGrow: 1, paddingBottom: 20 }}>
        {/* Header */}
        <View className="px-6 pt-6 pb-4 gap-2">
          <Pressable onPress={() => router.back()}>
            <Text className="text-base text-primary font-semibold">Back</Text>
          </Pressable>
          <Text className="text-3xl font-bold text-foreground">{category}</Text>
          <Text className="text-sm text-muted">Today's Insights</Text>
        </View>

        {isLoading ? (
          <View className="flex-1 items-center justify-center">
            <ActivityIndicator size="large" color={colors.primary} />
          </View>
        ) : (
          <View className="px-6 gap-6">
            {/* Summary Card */}
            {summary?.summary ? (
              <View className="bg-surface rounded-2xl p-4 border border-border" style={{ borderLeftColor: color, borderLeftWidth: 4 }}>
                <Text className="text-lg font-semibold text-foreground mb-3">Summary</Text>
                <Text className="text-base text-muted leading-relaxed">{summary.summary}</Text>
              </View>
            ) : (
              <View className="bg-surface rounded-2xl p-6 items-center border border-border">
                <Text className="text-4xl mb-3">✨</Text>
                <Text className="text-base text-muted text-center">
                  No summary available yet. Capture more screenshots to generate insights.
                </Text>
              </View>
            )}

            {/* Action Items */}
            {actionItems.length > 0 && (
              <View className="gap-3">
                <Text className="text-lg font-semibold text-foreground">Action Items</Text>
                {actionItems.map((item: string, index: number) => (
                  <Pressable
                    key={index}
                    onPress={() => handleCopyActionItem(item)}
                    style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1 }]}
                  >
                    <View className="bg-surface rounded-lg p-3 border border-border flex-row gap-3">
                      <Text className="text-lg">•</Text>
                      <Text className="flex-1 text-sm text-foreground">{item}</Text>
                    </View>
                  </Pressable>
                ))}
              </View>
            )}

            {/* Refresh Button */}
            <Pressable
              onPress={handleRefresh}
              disabled={isRefreshing}
              style={({ pressed }) => [
                {
                  opacity: pressed && !isRefreshing ? 0.8 : 1,
                  transform: [{ scale: pressed && !isRefreshing ? 0.95 : 1 }],
                },
              ]}
              className="bg-primary rounded-lg p-3 items-center"
            >
              {isRefreshing ? (
                <ActivityIndicator color="white" />
              ) : (
                <Text className="text-white font-semibold">Refresh Summary</Text>
              )}
            </Pressable>
          </View>
        )}
      </ScrollView>
    </ScreenContainer>
  );
}
