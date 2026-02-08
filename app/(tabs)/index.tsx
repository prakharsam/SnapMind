import { ScrollView, Text, View, Pressable, ActivityIndicator } from "react-native";
import { ScreenContainer } from "@/components/screen-container";
import { useColors } from "@/hooks/use-colors";
import { trpc } from "@/lib/trpc";
import { useAuth } from "@/hooks/use-auth";
import { useRouter } from "expo-router";
import { useMemo } from "react";
import * as Haptics from "expo-haptics";

const CATEGORIES = ["Fitness", "Dating", "Personal Growth", "Career", "Travel"] as const;

const CATEGORY_ICONS: Record<string, string> = {
  Fitness: "🏋️",
  Dating: "💕",
  "Personal Growth": "🌱",
  Career: "💼",
  Travel: "✈️",
};

const CATEGORY_COLORS: Record<string, string> = {
  Fitness: "#22C55E",
  Dating: "#FF6B6B",
  "Personal Growth": "#3B82F6",
  Career: "#F59E0B",
  Travel: "#8B5CF6",
};

export default function HomeScreen() {
  const colors = useColors();
  const router = useRouter();
  const { user } = useAuth();
  const { data: screenshots, isLoading: screenshotsLoading } = trpc.screenshots.list.useQuery(undefined, {
    enabled: !!user,
  });
  const { data: summaries, isLoading: summariesLoading } = trpc.summaries.byDate.useQuery(
    { date: new Date().toISOString().split("T")[0] },
    { enabled: !!user }
  );

  const screenshotsByCategory = useMemo(() => {
    if (!screenshots) return {};
    const grouped: Record<string, number> = {};
    CATEGORIES.forEach((cat) => {
      grouped[cat] = screenshots.filter((s) => s.category === cat).length;
    });
    return grouped;
  }, [screenshots]);

  const handleCapturePress = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    router.push("/capture");
  };

  const handleCardPress = (category: string) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    router.push({
      pathname: "summary" as any,
      params: { category },
    });
  };

  const isLoading = screenshotsLoading || summariesLoading;

  return (
    <ScreenContainer className="bg-background">
      <ScrollView contentContainerStyle={{ flexGrow: 1, paddingBottom: 20 }}>
        {/* Header */}
        <View className="px-6 pt-6 pb-4">
          <Text className="text-4xl font-bold text-foreground">Snapmind</Text>
          <Text className="text-base text-muted mt-1">
            {new Date().toLocaleDateString("en-US", { weekday: "long", month: "short", day: "numeric" })}
          </Text>
        </View>

        {/* Daily Summary Cards */}
        <View className="px-6 gap-3">
          {isLoading ? (
            <View className="py-8 items-center">
              <ActivityIndicator size="large" color={colors.primary} />
            </View>
          ) : (
            CATEGORIES.map((category) => {
              const count = screenshotsByCategory[category] || 0;
              const summary = summaries?.find((s) => s.category === category);
              const color = CATEGORY_COLORS[category];

              return (
                <Pressable
                  key={category}
                  onPress={() => handleCardPress(category)}
                  style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1 }]}
                >
                  <View
                    className="bg-surface rounded-2xl p-4 border border-border"
                    style={{ borderLeftColor: color, borderLeftWidth: 4 }}
                  >
                    <View className="flex-row items-center justify-between mb-2">
                      <View className="flex-row items-center gap-2">
                        <Text className="text-2xl">{CATEGORY_ICONS[category]}</Text>
                        <View>
                          <Text className="text-lg font-semibold text-foreground">{category}</Text>
                          <Text className="text-sm text-muted">{count} screenshot{count !== 1 ? "s" : ""}</Text>
                        </View>
                      </View>
                      <Text className="text-2xl font-bold" style={{ color }}>
                        {count}
                      </Text>
                    </View>
                    {summary?.summary && (
                      <Text className="text-sm text-muted leading-relaxed line-clamp-2">
                        {summary.summary}
                      </Text>
                    )}
                  </View>
                </Pressable>
              );
            })
          )}
        </View>
      </ScrollView>

      {/* Floating Action Button */}
      <Pressable
        onPress={handleCapturePress}
        style={({ pressed }) => [
          {
            position: "absolute",
            bottom: 80,
            right: 24,
            width: 56,
            height: 56,
            borderRadius: 28,
            backgroundColor: colors.primary,
            justifyContent: "center",
            alignItems: "center",
            opacity: pressed ? 0.8 : 1,
            transform: [{ scale: pressed ? 0.95 : 1 }],
          },
        ]}
      >
        <Text className="text-2xl">📸</Text>
      </Pressable>
    </ScreenContainer>
  );
}
