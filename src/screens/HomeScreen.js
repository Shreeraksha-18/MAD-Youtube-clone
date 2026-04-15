import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Image,
  TouchableOpacity,
  TextInput,
  SafeAreaView,
  ScrollView,
  StatusBar,
} from "react-native";

const videos = [
  {
    id: "1",
    title: "Figma Design Tutorial – Full Beginner to Pro",
    channel: "DesignMaster",
    views: "1.2M views",
    time: "3 days ago",
    duration: "12:34",
    thumbnail: "https://img.youtube.com/vi/jNQXAC9IVRw/maxresdefault.jpg",
  },
  {
    id: "2",
    title: "React Native Basics – Build Your First App",
    channel: "CodeWithMe",
    views: "890K views",
    time: "1 week ago",
    duration: "18:22",
    thumbnail: "https://img.youtube.com/vi/dGcsHMXbSOA/maxresdefault.jpg",
  },
];

const categories = ["All", "Music", "Mixes", "Podcasts", "Hip-hop", "Gaming", "News"];

const shorts = [
  { id: "s1", title: "Figma Tricks and hacks!!", thumbnail: "https://img.youtube.com/vi/jNQXAC9IVRw/mqdefault.jpg" },
  { id: "s2", title: "Hear me Out!! Figma new feature!!", thumbnail: "https://img.youtube.com/vi/dGcsHMXbSOA/mqdefault.jpg" },
  { id: "s3", title: "Sprite design and helpful template!!", thumbnail: "https://img.youtube.com/vi/pQN-pnXPaVg/mqdefault.jpg" },
];

export default function HomeScreen({ navigation }) {
  const [activeCategory, setActiveCategory] = useState("All");

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor="#0f0f0f" />

      {/* Header */}
      <View style={styles.header}>
        <View style={styles.logoContainer}>
          <Text style={styles.logoIcon}>▶</Text>
          <Text style={styles.logoText}>YouTube</Text>
        </View>
        <View style={styles.headerIcons}>
          <TouchableOpacity style={styles.iconBtn}>
            <Text style={styles.iconText}>🔔</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={styles.iconBtn}
            onPress={() => navigation.navigate("Search")}
          >
            <Text style={styles.iconText}>🔍</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.avatarCircle}
            onPress={() => navigation.navigate("Library")}
          >
            <Text style={styles.avatarText}>S</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Category Pills */}
      <View style={styles.categoryBarContainer}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoryContent}
        >
          {categories.map((cat) => (
            <TouchableOpacity
              key={cat}
              style={[styles.categoryPill, activeCategory === cat && styles.categoryPillActive]}
              onPress={() => setActiveCategory(cat)}
            >
              <Text style={[styles.categoryText, activeCategory === cat && styles.categoryTextActive]}>
                {cat}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Shorts Section */}
        <View style={styles.shortsSection}>
          <View style={styles.sectionHeader}>
            <Text style={styles.shortsIcon}>▶</Text>
            <Text style={styles.sectionTitle}>Shorts</Text>
          </View>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.shortsRow}>
            {shorts.map((s) => (
              <TouchableOpacity
                key={s.id}
                style={styles.shortCard}
                onPress={() => navigation.navigate("Player", { video: s })}
              >
                <Image source={{ uri: s.thumbnail }} style={styles.shortThumb} />
                <Text style={styles.shortTitle} numberOfLines={2}>{s.title}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Video Feed */}
        {videos.map((item) => (
          <TouchableOpacity
            key={item.id}
            style={styles.card}
            onPress={() => navigation.navigate("Player", { video: item })}
          >
            <View style={styles.thumbContainer}>
              <Image source={{ uri: item.thumbnail }} style={styles.thumbnail} />
              <View style={styles.durationBadge}>
                <Text style={styles.durationText}>{item.duration}</Text>
              </View>
            </View>
            <View style={styles.videoInfo}>
              <View style={styles.channelAvatar}>
                <Text style={styles.channelAvatarText}>{item.channel[0]}</Text>
              </View>
              <View style={styles.videoMeta}>
                <Text style={styles.videoTitle} numberOfLines={2}>{item.title}</Text>
                <Text style={styles.videoSub}>{item.channel} • {item.views} • {item.time}</Text>
              </View>
              <TouchableOpacity style={styles.moreBtn}>
                <Text style={styles.moreBtnText}>⋮</Text>
              </TouchableOpacity>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Bottom Nav */}
      <View style={styles.bottomNav}>
        <TouchableOpacity style={styles.navItem}>
          <Text style={styles.navIcon}>🏠</Text>
          <Text style={[styles.navLabel, styles.navLabelActive]}>Home</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
          <Text style={styles.navIcon}>▶</Text>
          <Text style={styles.navLabel}>Shorts</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
          <View style={styles.plusBtn}>
            <Text style={styles.plusIcon}>+</Text>
          </View>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
          <Text style={styles.navIcon}>📋</Text>
          <Text style={styles.navLabel}>Subscriptions</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem} onPress={() => navigation.navigate("Library")}>
          <Text style={styles.navIcon}>👤</Text>
          <Text style={styles.navLabel}>You</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: "#0f0f0f" },
  header: { 
    flexDirection: "row", 
    justifyContent: "space-between", 
    alignItems: "center", 
    paddingHorizontal: 16, 
    paddingVertical: 8,
    backgroundColor: "#0f0f0f"
  },
  logoContainer: { flexDirection: "row", alignItems: "center" },
  logoIcon: { color: "#ff0000", fontSize: 22, marginRight: 4 },
  logoText: { fontSize: 20, fontWeight: "bold", color: "#fff", letterSpacing: -1 },
  headerIcons: { flexDirection: "row", alignItems: "center", gap: 18 },
  iconBtn: { padding: 2 },
  iconText: { fontSize: 22 },
  avatarCircle: { 
    width: 28, 
    height: 28, 
    borderRadius: 14, 
    backgroundColor: "#3ea6ff", 
    alignItems: "center", 
    justifyContent: "center" 
  },
  avatarText: { color: "#fff", fontWeight: "bold", fontSize: 12 },
  
  categoryBarContainer: { 
    borderBottomWidth: 0.5, 
    borderBottomColor: "#333",
    paddingBottom: 8
  },
  categoryContent: { paddingHorizontal: 12, gap: 8, flexDirection: "row" },
  categoryPill: { 
    paddingHorizontal: 12, 
    paddingVertical: 6, 
    borderRadius: 8, 
    backgroundColor: "#272727" 
  },
  categoryPillActive: { backgroundColor: "#fff" },
  categoryText: { color: "#fff", fontSize: 14, fontWeight: "500" },
  categoryTextActive: { color: "#0f0f0f" },

  shortsSection: { paddingVertical: 12, borderBottomWidth: 4, borderBottomColor: "#272727" },
  sectionHeader: { flexDirection: "row", alignItems: "center", gap: 8, paddingHorizontal: 16, marginBottom: 12 },
  shortsIcon: { color: "#ff0000", fontSize: 18 },
  sectionTitle: { color: "#fff", fontSize: 18, fontWeight: "bold" },
  shortsRow: { paddingLeft: 16 },
  shortCard: { width: 150, marginRight: 12 },
  shortThumb: { width: 150, height: 250, borderRadius: 12, backgroundColor: "#333" },
  shortTitle: { color: "#fff", fontSize: 13, fontWeight: "500", marginTop: 8, lineHeight: 18 },

  card: { marginBottom: 24 },
  thumbContainer: { position: "relative" },
  thumbnail: { width: "100%", height: 220, backgroundColor: "#333" },
  durationBadge: { 
    position: "absolute", 
    bottom: 8, 
    right: 8, 
    backgroundColor: "rgba(0,0,0,0.8)", 
    borderRadius: 4, 
    paddingHorizontal: 6, 
    paddingVertical: 2 
  },
  durationText: { color: "#fff", fontSize: 12, fontWeight: "bold" },
  videoInfo: { flexDirection: "row", paddingHorizontal: 12, paddingTop: 12, gap: 12 },
  channelAvatar: { 
    width: 36, 
    height: 36, 
    borderRadius: 18, 
    backgroundColor: "#3ea6ff", 
    alignItems: "center", 
    justifyContent: "center" 
  },
  channelAvatarText: { color: "#fff", fontWeight: "bold" },
  videoMeta: { flex: 1 },
  videoTitle: { color: "#fff", fontSize: 16, fontWeight: "500", marginBottom: 4, lineHeight: 22 },
  videoSub: { color: "#aaa", fontSize: 12, lineHeight: 18 },
  moreBtn: { padding: 4 },
  moreBtnText: { color: "#fff", fontSize: 20 },

  bottomNav: { 
    flexDirection: "row", 
    backgroundColor: "#0f0f0f", 
    borderTopWidth: 0.5, 
    borderTopColor: "#333", 
    paddingVertical: 8,
    paddingBottom: 20
  },
  navItem: { flex: 1, alignItems: "center", justifyContent: "center" },
  navIcon: { fontSize: 22, marginBottom: 4 },
  navLabel: { color: "#aaa", fontSize: 10 },
  navLabelActive: { color: "#fff" },
  plusBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: "#fff",
    alignItems: "center",
    justifyContent: "center"
  },
  plusIcon: { color: "#fff", fontSize: 24, fontWeight: "300" }
});