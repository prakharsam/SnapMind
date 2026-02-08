import { ScrollView, Text, View, Pressable, Image, ActivityIndicator, Alert } from "react-native";
import { ScreenContainer } from "@/components/screen-container";
import { useColors } from "@/hooks/use-colors";
import { useRouter } from "expo-router";
import { useState } from "react";
import * as ImagePicker from "expo-image-picker";
import * as Haptics from "expo-haptics";
import { trpc } from "@/lib/trpc";
import { useAuth } from "@/hooks/use-auth";
import * as FileSystem from "expo-file-system/legacy";

const CATEGORIES = ["Fitness", "Dating", "Personal Growth", "Career", "Travel"] as const;

const CATEGORY_COLORS: Record<string, string> = {
  Fitness: "#22C55E",
  Dating: "#FF6B6B",
  "Personal Growth": "#3B82F6",
  Career: "#F59E0B",
  Travel: "#8B5CF6",
};

export default function CaptureScreen() {
  const colors = useColors();
  const router = useRouter();
  const { user } = useAuth();
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const createScreenshot = trpc.screenshots.create.useMutation();

  const handlePickImage = async () => {
    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: false,
        aspect: [1, 1],
        quality: 0.8,
      });

      if (!result.canceled) {
        setSelectedImage(result.assets[0].uri);
      }
    } catch (error) {
      Alert.alert("Error", "Failed to pick image");
    }
  };

  const handleTakePhoto = async () => {
    try {
      const result = await ImagePicker.launchCameraAsync({
        allowsEditing: false,
        aspect: [1, 1],
        quality: 0.8,
      });

      if (!result.canceled) {
        setSelectedImage(result.assets[0].uri);
      }
    } catch (error) {
      Alert.alert("Error", "Failed to take photo");
    }
  };

  const handleSave = async () => {
    if (!selectedImage || !selectedCategory) {
      Alert.alert("Error", "Please select an image and category");
      return;
    }

    setIsLoading(true);
    try {
      const base64 = await FileSystem.readAsStringAsync(selectedImage, {
        encoding: FileSystem.EncodingType.Base64,
      });

      await createScreenshot.mutateAsync({
        imageBase64: base64,
        category: selectedCategory as any,
      });

      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      Alert.alert("Success", "Screenshot saved successfully");
      setSelectedImage(null);
      setSelectedCategory(null);
      router.back();
    } catch (error) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      Alert.alert("Error", "Failed to save screenshot");
    } finally {
      setIsLoading(false);
    }
  };

  const isCategorySelected = (category: string) => selectedCategory === category;

  return (
    <ScreenContainer className="bg-background">
      <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
        <View className="px-6 py-6 gap-6">
          {/* Header */}
          <View>
            <Text className="text-3xl font-bold text-foreground">Capture Screenshot</Text>
            <Text className="text-sm text-muted mt-1">Select an image and categorize it</Text>
          </View>

          {/* Image Preview */}
          {selectedImage ? (
            <View className="bg-surface rounded-2xl overflow-hidden border border-border">
              <Image source={{ uri: selectedImage }} style={{ width: "100%", height: 300 }} />
              <Pressable
                onPress={() => setSelectedImage(null)}
                className="p-3 bg-error/10 items-center"
              >
                <Text className="text-error font-semibold">Remove Image</Text>
              </Pressable>
            </View>
          ) : (
            <View className="bg-surface rounded-2xl border-2 border-dashed border-border p-8 items-center gap-4">
              <Text className="text-4xl">📸</Text>
              <Text className="text-base text-muted text-center">No image selected</Text>
            </View>
          )}

          {/* Action Buttons */}
          <View className="gap-3">
            <Pressable
              onPress={handlePickImage}
              style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1 }]}
              className="bg-primary rounded-lg p-3 items-center"
            >
              <Text className="text-white font-semibold">Pick from Gallery</Text>
            </Pressable>
            <Pressable
              onPress={handleTakePhoto}
              style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1 }]}
              className="bg-primary rounded-lg p-3 items-center"
            >
              <Text className="text-white font-semibold">Take Photo</Text>
            </Pressable>
          </View>

          {/* Category Selector */}
          <View className="gap-3">
            <Text className="text-lg font-semibold text-foreground">Select Category</Text>
            <View className="gap-2">
              {CATEGORIES.map((category) => {
                const isSelected = isCategorySelected(category);
                const borderClass = isSelected ? "border-primary" : "border-border";
                const bgColor = isSelected ? CATEGORY_COLORS[category] + "20" : "transparent";
                const textColor = isSelected ? CATEGORY_COLORS[category] : colors.foreground;

                return (
                  <Pressable
                    key={category}
                    onPress={() => {
                      setSelectedCategory(category);
                      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                    }}
                    style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1 }]}
                  >
                    <View
                      className={`rounded-lg p-4 border-2 ${borderClass}`}
                      style={{ backgroundColor: bgColor }}
                    >
                      <Text className="font-semibold text-foreground" style={{ color: textColor }}>
                        {category}
                      </Text>
                    </View>
                  </Pressable>
                );
              })}
            </View>
          </View>

          {/* Save Button */}
          <Pressable
            onPress={handleSave}
            disabled={isLoading || !selectedImage || !selectedCategory}
            style={({ pressed }) => [
              {
                opacity: pressed && !isLoading ? 0.8 : 1,
                transform: [{ scale: pressed && !isLoading ? 0.95 : 1 }],
              },
            ]}
            className="bg-primary rounded-lg p-4 items-center mt-4"
          >
            {isLoading ? (
              <ActivityIndicator color="white" />
            ) : (
              <Text className="text-white font-bold text-base">Save Screenshot</Text>
            )}
          </Pressable>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
