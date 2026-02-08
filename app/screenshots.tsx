import { FlatList, Text, View, Pressable, Image, ActivityIndicator, Alert } from "react-native";
import { ScreenContainer } from "@/components/screen-container";
import { useColors } from "@/hooks/use-colors";
import { useRouter } from "expo-router";
import { useState, useMemo } from "react";
import * as Haptics from "expo-haptics";
import { trpc } from "@/lib/trpc";
import { useAuth } from "@/hooks/use-auth";

const CATEGORIES = ["All", "Fitness", "Dating", "Personal Growth", "Career", "Travel"] as const;

const CATEGORY_COLORS: Record<string, string> = {
  Fitness: "#22C55E",
  Dating: "#FF6B6B",
  "Personal Growth": "#3B82F6",
  Career: "#F59E0B",
  Travel: "#8B5CF6",
};

export default function ScreenshotsScreen() {
  const colors = useColors();
  const router = useRouter();
  const { user } = useAuth();
  const [selectedFilter, setSelectedFilter] = useState("All");
  const { data: screenshots, isLoading, refetch } = trpc.screenshots.list.useQuery(undefined, {
    enabled: !!user,
  });
  const deleteScreenshot = trpc.screenshots.delete.useMutation();

  const filteredScreenshots = useMemo(() => {
    if (!screenshots) return [];
    if (selectedFilter === "All") return screenshots;
    return screenshots.filter((s) => s.category === selectedFilter);
  }, [screenshots, selectedFilter]);

  const handleDelete = (id: number) => {
    Alert.alert(
      "Delete Screenshot",
      "Are you sure you want to delete this screenshot?",
      [
        { text: "Cancel", onPress: () => {} },
        {
          text: "Delete",
          onPress: async () => {
            try {
              await deleteScreenshot.mutateAsync({ id });
              Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
              refetch();
            } catch (error) {
              Alert.alert("Error", "Failed to delete screenshot");
            }
          },
          style: "destructive",
        },
      ]
    );
  };

  const isFilterActive = (category: string) => selectedFilter === category;

  const renderScreenshot = ({ item }: any) => (
    <Pressable
      style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1 }]}
      onLongPress={() => handleDelete(item.id)}
    >
      <View className="bg-surface rounded-lg overflow-hidden border border-border">
        <Image
          source={{ uri: item.imageUrl }}
          style={{ width: "100%", height: 150 }}
        />
        <View className="p-2 gap-1">
          <View className="flex-row items-center justify-between">
            <Text
              className="text-xs font-semibold text-white px-2 py-1 rounded"
              style={{ backgroundColor: CATEGORY_COLORS[item.category] }}
            >
              {item.category}
            </Text>
            <Text className="text-xs text-muted">
              {new Date(item.createdAt).toLocaleDateString()}
            </Text>
          </View>
        </View>
      </View>
    </Pressable>
  );

  return (
    <ScreenContainer className="bg-background">
      <View className="px-6 pt-6 pb-4">
        <Text className="text-3xl font-bold text-foreground">My Screenshots</Text>
      </View>

      {/* Filter */}
      <FlatList
        horizontal
        data={CATEGORIES}
        keyExtractor={(item) => item}
        contentContainerStyle={{ paddingHorizontal: 24, gap: 8, paddingBottom: 12 }}
        renderItem={({ item }) => {
          const isActive = isFilterActive(item);
          const bgClass = isActive ? "bg-primary border-primary" : "bg-surface border-border";
          const textClass = isActive ? "text-white" : "text-foreground";

          return (
            <Pressable
              onPress={() => {
                setSelectedFilter(item);
                Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
              }}
              style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1 }]}
            >
              <View className={`px-4 py-2 rounded-full border ${bgClass}`}>
                <Text className={`font-semibold ${textClass}`}>{item}</Text>
              </View>
            </Pressable>
          );
        }}
        scrollEnabled
        showsHorizontalScrollIndicator={false}
      />

      {/* Screenshots Grid */}
      {isLoading ? (
        <View className="flex-1 items-center justify-center">
          <ActivityIndicator size="large" color={colors.primary} />
        </View>
      ) : filteredScreenshots.length === 0 ? (
        <View className="flex-1 items-center justify-center px-6">
          <Text className="text-4xl mb-4">📸</Text>
          <Text className="text-lg font-semibold text-foreground mb-2">No screenshots yet</Text>
          <Text className="text-sm text-muted text-center">
            Start capturing screenshots to see them here
          </Text>
        </View>
      ) : (
        <FlatList
          data={filteredScreenshots}
          keyExtractor={(item) => item.id.toString()}
          numColumns={2}
          contentContainerStyle={{ paddingHorizontal: 24, paddingBottom: 20, gap: 12 }}
          columnWrapperStyle={{ gap: 12 }}
          renderItem={renderScreenshot}
          scrollEnabled={false}
        />
      )}
    </ScreenContainer>
  );
}
