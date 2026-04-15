import React, { useState, useRef } from "react";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  FlatList,
  Image,
  SafeAreaView,
  StatusBar,
  TouchableWithoutFeedback,
} from "react-native";

// ─── All mock video data ──────────────────────────────────────────────────────
const ALL_VIDEOS = [
  // America – 30 to 45 mins
  { id: "1",  title: "App Development with React Native – Full Course",   channel: "CodeWithChris",      country: "America", durationMin: 38, durationLabel: "38:12", views: "1.2M", thumbnail: "https://img.youtube.com/vi/jNQXAC9IVRw/mqdefault.jpg" },
  { id: "2",  title: "iOS App Development for Beginners 2024",            channel: "Hacking with Swift",  country: "America", durationMin: 42, durationLabel: "42:05", views: "890K", thumbnail: "https://img.youtube.com/vi/dGcsHMXbSOA/mqdefault.jpg" },
  { id: "3",  title: "Flutter App Dev Crash Course",                      channel: "Traversy Media",      country: "America", durationMin: 31, durationLabel: "31:44", views: "2.1M", thumbnail: "https://img.youtube.com/vi/pQN-pnXPaVg/mqdefault.jpg" },
  // America – other durations
  { id: "4",  title: "Build a Full Stack Mobile App in 18 Minutes",       channel: "Fireship",            country: "America", durationMin: 18, durationLabel: "18:20", views: "560K", thumbnail: "https://img.youtube.com/vi/jNQXAC9IVRw/mqdefault.jpg" },
  { id: "5",  title: "Android App Dev – Kotlin Basics Deep Dive",         channel: "Coding in Flow",      country: "America", durationMin: 55, durationLabel: "55:00", views: "430K", thumbnail: "https://img.youtube.com/vi/dGcsHMXbSOA/mqdefault.jpg" },
  { id: "16", title: "React Native Navigation – Complete Guide",           channel: "Traversy Media",      country: "America", durationMin: 10, durationLabel: "10:30", views: "760K", thumbnail: "https://img.youtube.com/vi/pQN-pnXPaVg/mqdefault.jpg" },
  // India – 30 to 45 mins
  { id: "6",  title: "App Development Full Tutorial in Hindi",             channel: "CodeWithHarry",       country: "India",   durationMin: 40, durationLabel: "40:30", views: "3.4M", thumbnail: "https://img.youtube.com/vi/pQN-pnXPaVg/mqdefault.jpg" },
  { id: "7",  title: "React Native App Dev – Hindi Explained",             channel: "Thapa Technical",     country: "India",   durationMin: 35, durationLabel: "35:15", views: "1.1M", thumbnail: "https://img.youtube.com/vi/jNQXAC9IVRw/mqdefault.jpg" },
  // India – other durations
  { id: "8",  title: "Build Your First App – Beginner Friendly",           channel: "Apna College",        country: "India",   durationMin: 22, durationLabel: "22:10", views: "980K", thumbnail: "https://img.youtube.com/vi/dGcsHMXbSOA/mqdefault.jpg" },
  { id: "9",  title: "Flutter + Firebase App – Hindi Tutorial",            channel: "WsCube Tech",         country: "India",   durationMin: 48, durationLabel: "48:00", views: "670K", thumbnail: "https://img.youtube.com/vi/pQN-pnXPaVg/mqdefault.jpg" },
  { id: "10", title: "App Dev Roadmap 2024 – Complete Guide",              channel: "CodeWithHarry",       country: "India",   durationMin: 12, durationLabel: "12:45", views: "2.2M", thumbnail: "https://img.youtube.com/vi/jNQXAC9IVRw/mqdefault.jpg" },
  // UK – 30 to 45 mins
  { id: "11", title: "App Development in 2024 – UK Perspective",           channel: "Tech with Tim",       country: "UK",      durationMin: 33, durationLabel: "33:20", views: "540K", thumbnail: "https://img.youtube.com/vi/dGcsHMXbSOA/mqdefault.jpg" },
  { id: "12", title: "Swift UI – Build Real Apps from Scratch",            channel: "Paul Hudson",         country: "UK",      durationMin: 44, durationLabel: "44:05", views: "760K", thumbnail: "https://img.youtube.com/vi/pQN-pnXPaVg/mqdefault.jpg" },
  // UK – other durations
  { id: "13", title: "Kotlin Multiplatform – Beginner to Pro",             channel: "Philipp Lackner",     country: "UK",      durationMin: 60, durationLabel: "1:00:10", views: "320K", thumbnail: "https://img.youtube.com/vi/jNQXAC9IVRw/mqdefault.jpg" },
  { id: "14", title: "React Native Expo – Full App Build",                 channel: "Simon Grimm",         country: "UK",      durationMin: 28, durationLabel: "28:55", views: "410K", thumbnail: "https://img.youtube.com/vi/dGcsHMXbSOA/mqdefault.jpg" },
  { id: "15", title: "Node.js + Mobile App Development Guide",             channel: "NetNinja",            country: "UK",      durationMin: 16, durationLabel: "16:30", views: "1.5M", thumbnail: "https://img.youtube.com/vi/pQN-pnXPaVg/mqdefault.jpg" },
];

// ─── Filter options ───────────────────────────────────────────────────────────
const DURATION_OPTIONS = [
  { label: "Any Duration",  min: 0,  max: Infinity },
  { label: "Under 15 mins", min: 0,  max: 14 },
  { label: "15 – 30 mins",  min: 15, max: 30 },
  { label: "30 – 45 mins",  min: 30, max: 45 },
  { label: "45 – 60 mins",  min: 45, max: 60 },
  { label: "Over 60 mins",  min: 60, max: Infinity },
];

const COUNTRY_OPTIONS = ["Any Country", "America", "India", "UK"];

// ─── Reusable Dropdown ────────────────────────────────────────────────────────
function Dropdown({ icon, options, selected, onSelect, isOpen, onToggle }) {
  const selectedLabel = typeof selected === "object" ? selected.label : selected;
  const isActive =
    selectedLabel !== "Any Duration" && selectedLabel !== "Any Country";

  return (
    <View style={{ position: "relative", zIndex: isOpen ? 999 : 1 }}>
      {/* Button */}
      <TouchableOpacity
        activeOpacity={0.8}
        style={[styles.dropBtn, isActive && styles.dropBtnActive]}
        onPress={onToggle}
      >
        <Text style={styles.dropIcon}>{icon}</Text>
        <Text
          style={[styles.dropLabel, isActive && styles.dropLabelActive]}
          numberOfLines={1}
        >
          {selectedLabel}
        </Text>
        <Text style={[styles.dropChevron, isActive && styles.dropLabelActive]}>
          {isOpen ? "▲" : "▼"}
        </Text>
      </TouchableOpacity>

      {/* Menu */}
      {isOpen && (
        <View style={styles.dropMenu}>
          {options.map((opt, i) => {
            const optLabel = typeof opt === "object" ? opt.label : opt;
            const isSel = optLabel === selectedLabel;
            return (
              <TouchableOpacity
                key={i}
                style={[
                  styles.dropItem,
                  i < options.length - 1 && styles.dropItemBorder,
                  isSel && styles.dropItemSel,
                ]}
                onPress={() => onSelect(opt)}
              >
                <Text style={[styles.dropItemText, isSel && styles.dropItemTextSel]}>
                  {optLabel}
                </Text>
                {isSel && <Text style={styles.checkMark}>✓</Text>}
              </TouchableOpacity>
            );
          })}
        </View>
      )}
    </View>
  );
}

// ─── Video Card ───────────────────────────────────────────────────────────────
function VideoCard({ item, onPress }) {
  return (
    <TouchableOpacity style={styles.card} onPress={() => onPress(item)} activeOpacity={0.85}>
      <View>
        <Image source={{ uri: item.thumbnail }} style={styles.cardThumb} />
        <View style={styles.durBadge}>
          <Text style={styles.durBadgeText}>{item.durationLabel}</Text>
        </View>
      </View>
      <View style={styles.cardBody}>
        <View style={styles.cardAvatar}>
          <Text style={styles.cardAvatarText}>{item.channel[0]}</Text>
        </View>
        <View style={styles.cardInfo}>
          <Text style={styles.cardTitle} numberOfLines={2}>{item.title}</Text>
          <Text style={styles.cardChannel}>{item.channel}</Text>
          <View style={styles.cardTagRow}>
            <View style={styles.countryTag}>
              <Text style={styles.countryTagText}>🌍 {item.country}</Text>
            </View>
            <Text style={styles.cardViews}>{item.views} views</Text>
          </View>
        </View>
        <Text style={styles.moreBtn}>⋮</Text>
      </View>
    </TouchableOpacity>
  );
}

// ─── SearchScreen ─────────────────────────────────────────────────────────────
export default function SearchScreen({ navigation }) {
  const [query, setQuery]             = useState("");
  const [results, setResults]         = useState([]);
  const [searched, setSearched]       = useState(false);
  const [selDuration, setSelDuration] = useState(DURATION_OPTIONS[0]);
  const [selCountry, setSelCountry]   = useState(COUNTRY_OPTIONS[0]);
  const [openDrop, setOpenDrop]       = useState(null); // "duration" | "country" | null
  const inputRef = useRef(null);

  const toggleDrop = (name) => setOpenDrop((p) => (p === name ? null : name));
  const closeAll   = () => setOpenDrop(null);

  const handleSearch = () => {
    closeAll();
    inputRef.current?.blur();
    if (!query.trim()) return;

    const q = query.toLowerCase();
    const filtered = ALL_VIDEOS.filter((v) => {
      const matchQ = v.title.toLowerCase().includes(q) || v.channel.toLowerCase().includes(q);
      const matchD = v.durationMin >= selDuration.min && v.durationMin <= selDuration.max;
      const matchC = selCountry === "Any Country" || v.country === selCountry;
      return matchQ && matchD && matchC;
    });

    setResults(filtered);
    setSearched(true);
  };

  const hasFilters =
    selDuration.label !== "Any Duration" || selCountry !== "Any Country";

  return (
    <TouchableWithoutFeedback onPress={closeAll}>
      <SafeAreaView style={styles.safe}>
        <StatusBar barStyle="light-content" backgroundColor="#0f0f0f" />

        {/* ── Search bar ── */}
        <View style={styles.topBar}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
            <Text style={styles.backText}>←</Text>
          </TouchableOpacity>

          <View style={styles.inputBox}>
            <Text style={styles.inputIcon}>🔍</Text>
            <TextInput
              ref={inputRef}
              style={styles.input}
              placeholder="Search YouTube"
              placeholderTextColor="#555"
              value={query}
              onChangeText={setQuery}
              onSubmitEditing={handleSearch}
              returnKeyType="search"
              autoFocus
            />
            {query.length > 0 && (
              <TouchableOpacity onPress={() => { setQuery(""); setResults([]); setSearched(false); }}>
                <Text style={styles.clearX}>✕</Text>
              </TouchableOpacity>
            )}
          </View>

          <TouchableOpacity style={styles.searchBtn} onPress={handleSearch}>
            <Text style={styles.searchBtnText}>Search</Text>
          </TouchableOpacity>
        </View>

        {/* ── Filter dropdowns ── */}
        <View style={styles.filterBar}>
          <Dropdown
            icon="⏱"
            options={DURATION_OPTIONS}
            selected={selDuration}
            onSelect={(opt) => { setSelDuration(opt); closeAll(); }}
            isOpen={openDrop === "duration"}
            onToggle={() => toggleDrop("duration")}
          />

          <Dropdown
            icon="🌍"
            options={COUNTRY_OPTIONS}
            selected={selCountry}
            onSelect={(opt) => { setSelCountry(opt); closeAll(); }}
            isOpen={openDrop === "country"}
            onToggle={() => toggleDrop("country")}
          />

          {hasFilters && (
            <TouchableOpacity
              style={styles.clearBtn}
              onPress={() => { setSelDuration(DURATION_OPTIONS[0]); setSelCountry(COUNTRY_OPTIONS[0]); closeAll(); }}
            >
              <Text style={styles.clearBtnText}>✕ Clear</Text>
            </TouchableOpacity>
          )}
        </View>

        {/* ── Active filter pills ── */}
        {hasFilters && (
          <View style={styles.pillRow}>
            {selDuration.label !== "Any Duration" && (
              <View style={styles.pill}><Text style={styles.pillText}>⏱ {selDuration.label}</Text></View>
            )}
            {selCountry !== "Any Country" && (
              <View style={styles.pill}><Text style={styles.pillText}>🌍 {selCountry}</Text></View>
            )}
          </View>
        )}

        {/* ── Result count ── */}
        {searched && (
          <Text style={styles.resultCount}>
            {results.length > 0
              ? `${results.length} video${results.length !== 1 ? "s" : ""} found`
              : "No videos match your search and filters"}
          </Text>
        )}

        {/* ── Video list ── */}
        <FlatList
          data={results}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <VideoCard item={item} onPress={(v) => navigation.navigate("Player", { video: v })} />
          )}
          ListEmptyComponent={
            <View style={styles.emptyWrap}>
              <Text style={styles.emptyEmoji}>{searched ? "😕" : "🎬"}</Text>
              <Text style={styles.emptyTitle}>
                {searched ? "No results found" : "Search for videos"}
              </Text>
              <Text style={styles.emptySub}>
                {searched
                  ? "Try different keywords or change your filters."
                  : "Use filters to narrow by duration and country."}
              </Text>
            </View>
          }
          contentContainerStyle={results.length === 0 ? styles.emptyFlex : { paddingBottom: 30 }}
          keyboardShouldPersistTaps="handled"
          onScrollBeginDrag={closeAll}
        />
      </SafeAreaView>
    </TouchableWithoutFeedback>
  );
}

// ─── Styles ───────────────────────────────────────────────────────────────────
const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#0f0f0f" },

  // Top bar
  topBar: {
    flexDirection: "row", alignItems: "center",
    paddingHorizontal: 10, paddingVertical: 10, gap: 8,
  },
  backBtn: { width: 36, height: 36, alignItems: "center", justifyContent: "center" },
  backText: { color: "#fff", fontSize: 24 },
  inputBox: {
    flex: 1, flexDirection: "row", alignItems: "center",
    backgroundColor: "#1c1c1c", borderRadius: 24,
    paddingHorizontal: 14, height: 44,
    borderWidth: 0.5, borderColor: "#3a3a3a",
  },
  inputIcon: { fontSize: 14, marginRight: 8 },
  input: { flex: 1, color: "#fff", fontSize: 15, paddingVertical: 0 },
  clearX: { color: "#666", fontSize: 14, paddingLeft: 8 },
  searchBtn: {
    backgroundColor: "#3ea6ff", borderRadius: 22,
    paddingHorizontal: 16, paddingVertical: 10,
  },
  searchBtnText: { color: "#0f0f0f", fontWeight: "bold", fontSize: 13 },

  // Filter bar
  filterBar: {
    flexDirection: "row", alignItems: "center",
    paddingHorizontal: 12, paddingBottom: 10, paddingTop: 4,
    gap: 10, borderBottomWidth: 0.5, borderBottomColor: "#1e1e1e",
    zIndex: 999,
  },

  // Dropdown button
  dropBtn: {
    flexDirection: "row", alignItems: "center", gap: 6,
    backgroundColor: "#1e1e1e", borderRadius: 22,
    paddingHorizontal: 13, paddingVertical: 9,
    borderWidth: 0.5, borderColor: "#3a3a3a",
  },
  dropBtnActive: { backgroundColor: "#ffffff", borderColor: "#ffffff" },
  dropIcon: { fontSize: 13 },
  dropLabel: { color: "#fff", fontSize: 13, maxWidth: 110 },
  dropLabelActive: { color: "#0f0f0f" },
  dropChevron: { color: "#888", fontSize: 9 },

  // Dropdown menu
  dropMenu: {
    position: "absolute", top: 50, left: 0,
    minWidth: 210, backgroundColor: "#1e1e1e",
    borderRadius: 14, borderWidth: 0.5, borderColor: "#333",
    overflow: "hidden", elevation: 30,
    shadowColor: "#000", shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.6, shadowRadius: 10,
  },
  dropItem: {
    flexDirection: "row", alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 18, paddingVertical: 15,
  },
  dropItemBorder: { borderBottomWidth: 0.5, borderBottomColor: "#2a2a2a" },
  dropItemSel: { backgroundColor: "#252525" },
  dropItemText: { color: "#bbb", fontSize: 14 },
  dropItemTextSel: { color: "#fff", fontWeight: "bold" },
  checkMark: { color: "#3ea6ff", fontSize: 16, fontWeight: "bold" },

  // Clear button
  clearBtn: {
    backgroundColor: "#3a0000", borderRadius: 22,
    paddingHorizontal: 13, paddingVertical: 9,
    borderWidth: 0.5, borderColor: "#ff000055",
  },
  clearBtnText: { color: "#ff5555", fontSize: 13 },

  // Pills
  pillRow: {
    flexDirection: "row", gap: 8,
    paddingHorizontal: 14, paddingVertical: 8,
    backgroundColor: "#111",
  },
  pill: {
    backgroundColor: "#0d2233", borderRadius: 20,
    paddingHorizontal: 12, paddingVertical: 5,
    borderWidth: 0.5, borderColor: "#3ea6ff55",
  },
  pillText: { color: "#3ea6ff", fontSize: 12 },

  // Result count
  resultCount: { color: "#777", fontSize: 13, paddingHorizontal: 14, paddingVertical: 8 },

  // Card
  card: { marginBottom: 20 },
  cardThumb: { width: "100%", height: 210, backgroundColor: "#1a1a1a" },
  durBadge: {
    position: "absolute", bottom: 8, right: 8,
    backgroundColor: "rgba(0,0,0,0.88)", borderRadius: 5,
    paddingHorizontal: 6, paddingVertical: 2,
  },
  durBadgeText: { color: "#fff", fontSize: 12, fontWeight: "bold" },
  cardBody: { flexDirection: "row", paddingHorizontal: 12, paddingTop: 10, gap: 10 },
  cardAvatar: {
    width: 36, height: 36, borderRadius: 18,
    backgroundColor: "#3ea6ff", alignItems: "center", justifyContent: "center",
  },
  cardAvatarText: { color: "#fff", fontWeight: "bold", fontSize: 15 },
  cardInfo: { flex: 1 },
  cardTitle: { color: "#fff", fontSize: 14, fontWeight: "500", marginBottom: 3 },
  cardChannel: { color: "#aaa", fontSize: 12, marginBottom: 5 },
  cardTagRow: { flexDirection: "row", alignItems: "center", gap: 10 },
  countryTag: {
    backgroundColor: "#0d2233", borderRadius: 5,
    paddingHorizontal: 8, paddingVertical: 3,
    borderWidth: 0.5, borderColor: "#3ea6ff55",
  },
  countryTagText: { color: "#3ea6ff", fontSize: 11 },
  cardViews: { color: "#666", fontSize: 11 },
  moreBtn: { color: "#555", fontSize: 20 },

  // Empty
  emptyFlex: { flex: 1 },
  emptyWrap: { flex: 1, alignItems: "center", justifyContent: "center", paddingTop: 80 },
  emptyEmoji: { fontSize: 52, marginBottom: 16 },
  emptyTitle: { color: "#fff", fontSize: 18, fontWeight: "bold", marginBottom: 8 },
  emptySub: { color: "#666", fontSize: 14, textAlign: "center", paddingHorizontal: 40, lineHeight: 22 },
});