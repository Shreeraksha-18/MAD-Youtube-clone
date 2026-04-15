import React, { useState } from "react";
import {
  View, Text, StyleSheet, Image, ScrollView,
  TouchableOpacity, SafeAreaView, StatusBar,
} from "react-native";

const suggestedVideos = [
  { id: "r1", title: "Advanced Figma Techniques", channel: "DesignPro", views: "320K views", time: "2 days ago", duration: "14:20", thumbnail: "https://img.youtube.com/vi/jNQXAC9IVRw/default.jpg" },
  { id: "r2", title: "React Native Navigation Guide", channel: "CodeWithMe", views: "560K views", time: "5 days ago", duration: "21:05", thumbnail: "https://img.youtube.com/vi/dGcsHMXbSOA/default.jpg" },
  { id: "r3", title: "CSS Grid & Flexbox Masterclass", channel: "WebDev101", views: "1.1M views", time: "3 weeks ago", duration: "33:44", thumbnail: "https://img.youtube.com/vi/pQN-pnXPaVg/default.jpg" },
];

export default function VideoPlayerScreen({ navigation, route }) {
  const video = route?.params?.video || {
    title: "Figma Design Tutorial – Full Beginner to Pro",
    channel: "DesignMaster",
    views: "1.2M views",
    time: "3 days ago",
    thumbnail: "https://img.youtube.com/vi/jNQXAC9IVRw/0.jpg",
  };

  const [liked, setLiked] = useState(false);
  const [subscribed, setSubscribed] = useState(false);
  const [descExpanded, setDescExpanded] = useState(false);

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor="#0f0f0f" />

      {/* Player Area */}
      <View style={styles.playerArea}>
        <Image
          source={{ uri: video.thumbnail }}
          style={styles.playerImage}
          resizeMode="cover"
        />
        {/* Play overlay */}
        <View style={styles.playOverlay}>
          <TouchableOpacity style={styles.playBtn}>
            <Text style={styles.playBtnText}>▶</Text>
          </TouchableOpacity>
        </View>
        {/* Progress bar */}
        <View style={styles.progressBar}>
          <View style={styles.progressFill} />
          <View style={styles.progressDot} />
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} style={styles.content}>
        {/* Title & Info */}
        <View style={styles.videoHeader}>
          <Text style={styles.videoTitle}>{video.title}</Text>
          <View style={styles.videoMeta}>
            <Text style={styles.metaText}>{video.views || "1.2M views"}  •  {video.time || "3 days ago"}</Text>
            <TouchableOpacity>
              <Text style={styles.metaText}>⋮</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Action Buttons */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.actionsRow} contentContainerStyle={styles.actionsContent}>
          <TouchableOpacity style={[styles.actionBtn, liked && styles.actionBtnActive]} onPress={() => setLiked(!liked)}>
            <Text style={styles.actionIcon}>👍</Text>
            <Text style={styles.actionLabel}>{liked ? "Liked" : "12K"}</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionBtn}>
            <Text style={styles.actionIcon}>👎</Text>
            <Text style={styles.actionLabel}>Dislike</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionBtn}>
            <Text style={styles.actionIcon}>↗</Text>
            <Text style={styles.actionLabel}>Share</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionBtn}>
            <Text style={styles.actionIcon}>⬇</Text>
            <Text style={styles.actionLabel}>Download</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionBtn}>
            <Text style={styles.actionIcon}>✂️</Text>
            <Text style={styles.actionLabel}>Clip</Text>
          </TouchableOpacity>
        </ScrollView>

        {/* Channel Row */}
        <View style={styles.channelRow}>
          <View style={styles.channelAvatar}>
            <Text style={styles.channelAvatarText}>{(video.channel || "D")[0]}</Text>
          </View>
          <View style={styles.channelInfo}>
            <Text style={styles.channelName}>{video.channel || "DesignMaster"}</Text>
            <Text style={styles.channelSubs}>1.4M subscribers</Text>
          </View>
          <TouchableOpacity
            style={[styles.subBtn, subscribed && styles.subBtnActive]}
            onPress={() => setSubscribed(!subscribed)}
          >
            <Text style={[styles.subBtnText, subscribed && styles.subBtnTextActive]}>
              {subscribed ? "Subscribed" : "Subscribe"}
            </Text>
          </TouchableOpacity>
        </View>

        {/* Description */}
        <TouchableOpacity style={styles.descBox} onPress={() => setDescExpanded(!descExpanded)}>
          <Text style={styles.descText} numberOfLines={descExpanded ? undefined : 2}>
            Learn everything about Figma in this comprehensive tutorial. From basic shapes to complex components and auto layout, this video covers all you need to start designing like a pro.
          </Text>
          <Text style={styles.descToggle}>{descExpanded ? "Show less" : "...more"}</Text>
        </TouchableOpacity>

        {/* Suggested Videos */}
        <Text style={styles.suggestedTitle}>Up next</Text>
        {suggestedVideos.map((v) => (
          <TouchableOpacity
            key={v.id}
            style={styles.suggestedCard}
            onPress={() => navigation.push("Player", { video: v })}
          >
            <View style={styles.suggestedThumbWrap}>
              <Image source={{ uri: v.thumbnail }} style={styles.suggestedThumb} />
              <View style={styles.durationBadge}>
                <Text style={styles.durationText}>{v.duration}</Text>
              </View>
            </View>
            <View style={styles.suggestedInfo}>
              <Text style={styles.suggestedVideoTitle} numberOfLines={2}>{v.title}</Text>
              <Text style={styles.suggestedVideoSub}>{v.channel}</Text>
              <Text style={styles.suggestedVideoSub}>{v.views} • {v.time}</Text>
            </View>
            <TouchableOpacity>
              <Text style={styles.moreText}>⋮</Text>
            </TouchableOpacity>
          </TouchableOpacity>
        ))}
        <View style={{ height: 24 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: "#0f0f0f" },
  playerArea: { width: "100%", aspectRatio: 16 / 9, backgroundColor: "#000", position: "relative", justifyContent: "center", alignItems: "center" },
  playerImage: { width: "100%", height: "100%" },
  playOverlay: { position: "absolute", alignItems: "center", justifyContent: "center" },
  playBtn: { width: 56, height: 56, borderRadius: 28, backgroundColor: "rgba(0,0,0,0.6)", alignItems: "center", justifyContent: "center" },
  playBtnText: { color: "#fff", fontSize: 22, marginLeft: 4 },
  progressBar: { position: "absolute", bottom: 0, left: 0, right: 0, height: 3, backgroundColor: "#555", flexDirection: "row", alignItems: "center" },
  progressFill: { width: "35%", height: 3, backgroundColor: "#ff0000" },
  progressDot: { width: 12, height: 12, borderRadius: 6, backgroundColor: "#ff0000", marginLeft: -6, marginTop: 0 },
  content: { flex: 1 },
  videoHeader: { paddingHorizontal: 14, paddingTop: 12 },
  videoTitle: { color: "#fff", fontSize: 16, fontWeight: "500", lineHeight: 22 },
  videoMeta: { flexDirection: "row", justifyContent: "space-between", marginTop: 6 },
  metaText: { color: "#aaa", fontSize: 13 },
  actionsRow: { marginVertical: 12 },
  actionsContent: { paddingHorizontal: 12, gap: 8 },
  actionBtn: { alignItems: "center", backgroundColor: "#272727", borderRadius: 20, paddingHorizontal: 16, paddingVertical: 8, flexDirection: "row", gap: 6 },
  actionBtnActive: { backgroundColor: "#333" },
  actionIcon: { fontSize: 16 },
  actionLabel: { color: "#fff", fontSize: 13 },
  channelRow: { flexDirection: "row", alignItems: "center", paddingHorizontal: 14, paddingVertical: 10, gap: 12, borderTopWidth: 0.5, borderTopColor: "#222" },
  channelAvatar: { width: 40, height: 40, borderRadius: 20, backgroundColor: "#3ea6ff", alignItems: "center", justifyContent: "center" },
  channelAvatarText: { color: "#fff", fontWeight: "bold", fontSize: 16 },
  channelInfo: { flex: 1 },
  channelName: { color: "#fff", fontWeight: "500", fontSize: 14 },
  channelSubs: { color: "#aaa", fontSize: 12, marginTop: 2 },
  subBtn: { backgroundColor: "#fff", borderRadius: 20, paddingHorizontal: 16, paddingVertical: 8 },
  subBtnActive: { backgroundColor: "#272727" },
  subBtnText: { color: "#0f0f0f", fontWeight: "bold", fontSize: 13 },
  subBtnTextActive: { color: "#fff" },
  descBox: { marginHorizontal: 14, marginVertical: 10, backgroundColor: "#1c1c1c", borderRadius: 10, padding: 12 },
  descText: { color: "#ccc", fontSize: 13, lineHeight: 20 },
  descToggle: { color: "#fff", fontWeight: "500", marginTop: 4, fontSize: 13 },
  suggestedTitle: { color: "#fff", fontSize: 16, fontWeight: "bold", paddingHorizontal: 14, marginBottom: 10, marginTop: 4 },
  suggestedCard: { flexDirection: "row", paddingHorizontal: 14, marginBottom: 14, gap: 10 },
  suggestedThumbWrap: { position: "relative" },
  suggestedThumb: { width: 160, height: 90, borderRadius: 8, backgroundColor: "#333" },
  durationBadge: { position: "absolute", bottom: 6, right: 6, backgroundColor: "rgba(0,0,0,0.85)", borderRadius: 4, paddingHorizontal: 4, paddingVertical: 1 },
  durationText: { color: "#fff", fontSize: 11, fontWeight: "bold" },
  suggestedInfo: { flex: 1 },
  suggestedVideoTitle: { color: "#fff", fontSize: 13, fontWeight: "500" },
  suggestedVideoSub: { color: "#aaa", fontSize: 12, marginTop: 3 },
  moreText: { color: "#aaa", fontSize: 18 },
});