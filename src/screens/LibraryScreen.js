import React from "react";
import {
  View, Text, StyleSheet, ScrollView,
  Image, TouchableOpacity, SafeAreaView, StatusBar,
} from "react-native";

const history = [
  { id: "h1", title: "Trying new features....", channel: "Edutrack", duration: "3:11:46", thumbnail: "https://img.youtube.com/vi/jNQXAC9IVRw/default.jpg" },
  { id: "h2", title: "Basic Figma Tutorial...", channel: "ComputerTechie", duration: "20:14", thumbnail: "https://img.youtube.com/vi/dGcsHMXbSOA/default.jpg" },
  { id: "h3", title: "Full Stack web deve...", channel: "Techman", duration: "1:23:00", thumbnail: "https://img.youtube.com/vi/pQN-pnXPaVg/default.jpg" },
];

const playlists = [
  { id: "p1", title: "Liked videos", count: "5,000", privacy: "Private", thumbnail: "https://img.youtube.com/vi/jNQXAC9IVRw/default.jpg" },
  { id: "p2", title: "Watch Later", count: "135", privacy: "Private", thumbnail: "https://img.youtube.com/vi/dGcsHMXbSOA/default.jpg" },
  { id: "p3", title: "Calm Music", count: "47", privacy: "Private", thumbnail: "https://img.youtube.com/vi/pQN-pnXPaVg/default.jpg" },
];

const menuItems = [
  { icon: "▶", label: "Your videos" },
  { icon: "⬇", label: "Downloads" },
  { icon: "🎬", label: "Films" },
];

export default function LibraryScreen({ navigation }) {
  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor="#0f0f0f" />

      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>You</Text>
        <View style={styles.headerIcons}>
          <TouchableOpacity style={styles.iconBtn}><Text style={styles.iconText}>🔔</Text></TouchableOpacity>
          <TouchableOpacity style={styles.iconBtn}><Text style={styles.iconText}>🔍</Text></TouchableOpacity>
          <TouchableOpacity style={styles.iconBtn}><Text style={styles.iconText}>⚙️</Text></TouchableOpacity>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>

        {/* Profile */}
        <View style={styles.profileRow}>
          <View style={styles.avatarCircle}>
            <Text style={styles.avatarText}>S</Text>
          </View>
          <View>
            <Text style={styles.profileName}>Your Name</Text>
            <Text style={styles.profileHandle}>@YourName2344  •  <Text style={styles.viewChannel}>View Channel &gt;</Text></Text>
          </View>
        </View>

        {/* History */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>History</Text>
          <TouchableOpacity><Text style={styles.viewAll}>View all</Text></TouchableOpacity>
        </View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.historyRow}>
          {history.map((v) => (
            <TouchableOpacity key={v.id} style={styles.historyCard}
              onPress={() => navigation.navigate("Player", { video: v })}>
              <View style={styles.historyThumbWrap}>
                <Image source={{ uri: v.thumbnail }} style={styles.historyThumb} />
                <View style={styles.durationBadge}>
                  <Text style={styles.durationText}>{v.duration}</Text>
                </View>
              </View>
              <Text style={styles.historyTitle} numberOfLines={2}>{v.title}</Text>
              <Text style={styles.historyChannel}>{v.channel}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Playlists */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Playlists</Text>
          <View style={styles.playlistActions}>
            <TouchableOpacity style={styles.addBtn}><Text style={styles.addBtnText}>＋</Text></TouchableOpacity>
            <TouchableOpacity><Text style={styles.viewAll}>View all</Text></TouchableOpacity>
          </View>
        </View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.playlistRow}>
          {playlists.map((pl) => (
            <TouchableOpacity key={pl.id} style={styles.playlistCard}>
              <View style={styles.playlistThumbWrap}>
                <Image source={{ uri: pl.thumbnail }} style={styles.playlistThumb} />
                <View style={styles.playlistOverlay}>
                  <Text style={styles.playlistCount}>{pl.count}</Text>
                </View>
              </View>
              <Text style={styles.playlistTitle}>{pl.title}</Text>
              <Text style={styles.playlistPrivacy}>{pl.privacy}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Menu Items */}
        <View style={styles.menuSection}>
          {menuItems.map((item) => (
            <TouchableOpacity key={item.label} style={styles.menuItem}>
              <View style={styles.menuIcon}>
                <Text style={styles.menuIconText}>{item.icon}</Text>
              </View>
              <Text style={styles.menuLabel}>{item.label}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>

      {/* Bottom Nav */}
      <View style={styles.bottomNav}>
        <TouchableOpacity style={styles.navItem} onPress={() => navigation.navigate("Home")}>
          <Text style={styles.navIcon}>🏠</Text>
          <Text style={styles.navLabel}>Home</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
          <Text style={styles.navIcon}>▶</Text>
          <Text style={styles.navLabel}>Shorts</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
          <Text style={styles.navIcon}>＋</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
          <Text style={styles.navIcon}>📋</Text>
          <Text style={styles.navLabel}>Subscriptions</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
          <Text style={[styles.navIcon]}>👤</Text>
          <Text style={[styles.navLabel, styles.navLabelActive]}>You</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: "#0f0f0f" },
  header: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", paddingHorizontal: 16, paddingVertical: 10 },
  headerTitle: { fontSize: 22, fontWeight: "bold", color: "#fff" },
  headerIcons: { flexDirection: "row", gap: 12 },
  iconBtn: { padding: 4 },
  iconText: { fontSize: 20 },
  profileRow: { flexDirection: "row", alignItems: "center", gap: 16, paddingHorizontal: 16, paddingVertical: 16 },
  avatarCircle: { width: 64, height: 64, borderRadius: 32, backgroundColor: "#3ea6ff", alignItems: "center", justifyContent: "center" },
  avatarText: { color: "#fff", fontWeight: "bold", fontSize: 26 },
  profileName: { color: "#fff", fontSize: 20, fontWeight: "bold" },
  profileHandle: { color: "#aaa", fontSize: 13, marginTop: 2 },
  viewChannel: { color: "#3ea6ff" },
  sectionHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", paddingHorizontal: 16, paddingTop: 16, paddingBottom: 8 },
  sectionTitle: { color: "#fff", fontSize: 18, fontWeight: "bold" },
  viewAll: { color: "#aaa", fontSize: 13, borderWidth: 0.5, borderColor: "#555", borderRadius: 20, paddingHorizontal: 12, paddingVertical: 5 },
  historyRow: { paddingLeft: 16, marginBottom: 8 },
  historyCard: { width: 160, marginRight: 12 },
  historyThumbWrap: { position: "relative" },
  historyThumb: { width: 160, height: 90, borderRadius: 8, backgroundColor: "#333" },
  durationBadge: { position: "absolute", bottom: 6, right: 6, backgroundColor: "rgba(0,0,0,0.85)", borderRadius: 4, paddingHorizontal: 4, paddingVertical: 1 },
  durationText: { color: "#fff", fontSize: 11, fontWeight: "bold" },
  historyTitle: { color: "#fff", fontSize: 13, marginTop: 6 },
  historyChannel: { color: "#aaa", fontSize: 12, marginTop: 2 },
  playlistActions: { flexDirection: "row", alignItems: "center", gap: 10 },
  addBtn: { width: 30, height: 30, borderRadius: 15, backgroundColor: "#272727", alignItems: "center", justifyContent: "center" },
  addBtnText: { color: "#fff", fontSize: 18, lineHeight: 20 },
  playlistRow: { paddingLeft: 16, marginBottom: 8 },
  playlistCard: { width: 140, marginRight: 12 },
  playlistThumbWrap: { position: "relative" },
  playlistThumb: { width: 140, height: 90, borderRadius: 8, backgroundColor: "#333" },
  playlistOverlay: { position: "absolute", bottom: 0, right: 0, width: 44, height: "100%", backgroundColor: "rgba(0,0,0,0.7)", borderTopRightRadius: 8, borderBottomRightRadius: 8, alignItems: "center", justifyContent: "center" },
  playlistCount: { color: "#fff", fontSize: 13, fontWeight: "bold" },
  playlistTitle: { color: "#fff", fontSize: 13, marginTop: 6 },
  playlistPrivacy: { color: "#aaa", fontSize: 12, marginTop: 2 },
  menuSection: { paddingHorizontal: 16, paddingTop: 8, paddingBottom: 20 },
  menuItem: { flexDirection: "row", alignItems: "center", gap: 20, paddingVertical: 14, borderBottomWidth: 0.5, borderBottomColor: "#222" },
  menuIcon: { width: 36, height: 36, borderRadius: 18, backgroundColor: "#272727", alignItems: "center", justifyContent: "center" },
  menuIconText: { fontSize: 18 },
  menuLabel: { color: "#fff", fontSize: 16 },
  bottomNav: { flexDirection: "row", backgroundColor: "#0f0f0f", borderTopWidth: 0.5, borderTopColor: "#333", paddingVertical: 8 },
  navItem: { flex: 1, alignItems: "center", gap: 2 },
  navIcon: { fontSize: 20 },
  navLabel: { color: "#aaa", fontSize: 10 },
  navLabelActive: { color: "#fff" },
});