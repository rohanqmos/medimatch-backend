import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Image,
  TouchableOpacity,
  TextInput,
  Dimensions,
  SafeAreaView,
  Platform,
  StatusBar,
  Alert
} from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { SPACING, FONT_SIZES, BORDER_RADIUS, SHADOWS } from '../../constants/theme';
import { DUMMY_PROFILES } from '../../data/dummyProfiles';

const { width } = Dimensions.get('window');

// Requested Theme Colors
const THEME = {
  primary: '#FF2D7A',
  background: '#FFF7FA',
  white: '#FFFFFF',
  textMain: '#333333',
  textSub: '#777777',
  lightPink: '#FFE5EE',
  verified: '#10B981',
};

export default function MatchScreen() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');
  const [likedProfiles, setLikedProfiles] = useState<{ [key: string]: boolean }>({});

  const handleLike = (id: string, name: string) => {
    setLikedProfiles(prev => {
      const isLiked = !prev[id];
      if (isLiked) {
        Alert.alert("Interest Sent", `Your interest request has been sent to ${name}.`);
      }
      return { ...prev, [id]: isLiked };
    });
  };

  const renderProfileCard = ({ item }: { item: typeof DUMMY_PROFILES[0] }) => {
    const isLiked = likedProfiles[item.id] || false;

    return (
      <View style={styles.cardContainer}>
        {/* Top Image Section */}
        <View style={styles.imageContainer}>
          <Image source={item.profileImage} style={styles.profileImage} />
          
          {/* Top Badges */}
          <View style={styles.topBadgesRow}>
            <View style={[styles.statusBadge, { backgroundColor: item.onlineStatus === 'Online now' ? THEME.verified : 'rgba(0,0,0,0.6)' }]}>
              <Text style={styles.statusText}>{item.onlineStatus}</Text>
            </View>
            {item.verified && (
              <View style={styles.verifiedBadge}>
                <Ionicons name="checkmark-circle" size={14} color={THEME.white} />
              </View>
            )}
          </View>
          
          {/* Match Percentage */}
          <View style={styles.matchBadge}>
            <Text style={styles.matchText}>{item.matchPercentage}% Match</Text>
          </View>

          {/* Center Floating Favorite Button */}
          <TouchableOpacity 
            style={styles.favoriteButton}
            onPress={() => handleLike(item.id, item.name)}
          >
            <Ionicons name={isLiked ? "heart" : "heart-outline"} size={20} color={THEME.primary} />
          </TouchableOpacity>
        </View>

        {/* Profile Info */}
        <View style={styles.infoContainer}>
          <Text style={styles.nameText} numberOfLines={1}>{item.name}</Text>
          <Text style={styles.subText}>{item.age} yrs • {item.height}</Text>
          <Text style={styles.subText} numberOfLines={1}>{item.education}</Text>
          <Text style={styles.profText} numberOfLines={1}>{item.profession}</Text>
          <View style={styles.locationRow}>
            <Ionicons name="location-outline" size={12} color={THEME.textSub} />
            <Text style={styles.locText} numberOfLines={1}>{item.location}</Text>
          </View>

          {/* Bottom Actions */}
          <View style={styles.actionsRow}>
            <TouchableOpacity 
              style={styles.viewProfileBtn}
              onPress={() => router.push({ pathname: '/profile-details', params: { id: item.id } })}
            >
              <Text style={styles.viewProfileText}>View Profile</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={styles.chatBtn}
              onPress={() => router.push('/chat')}
            >
              <Ionicons name="chatbubble-ellipses-outline" size={18} color={THEME.primary} />
            </TouchableOpacity>
          </View>
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor={THEME.background} />
      
       {/* 1. TOP HEADER */}
       <View style={styles.header}>
         <View style={styles.headerLeft}>
           <View style={styles.logoContainer}>
             {/* Try to load the MediMatch logo, fallback to icon if not found */}
             <Image 
               source={require('../../../assets/images/icon.png')} 
               style={styles.logoImage}
               resizeMode="contain"
             />
           </View>
           <View style={styles.headerTextContainer}>
             <Text style={styles.appName}>MediMatch</Text>
             <Text style={styles.appSubtitle}>Your perfect match awaits</Text>
           </View>
         </View>
         <View style={styles.headerRight}>
           <TouchableOpacity style={styles.iconBtn} onPress={() => router.push('/chat')}>
             <Ionicons name="chatbubbles-outline" size={24} color={THEME.textMain} />
           </TouchableOpacity>
           <TouchableOpacity style={styles.iconBtn}>
             <Ionicons name="person-circle-outline" size={26} color={THEME.textMain} />
           </TouchableOpacity>
         </View>
       </View>

      {/* 2. SEARCH SECTION */}
      <View style={styles.searchSection}>
        <View style={styles.searchInputContainer}>
          <Ionicons name="search" size={20} color={THEME.textSub} style={styles.searchIcon} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search by name, location, specialization..."
            placeholderTextColor={THEME.textSub}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>
        <TouchableOpacity style={styles.searchBtn}>
          <Ionicons name="search" size={20} color={THEME.white} />
        </TouchableOpacity>
        <TouchableOpacity style={styles.filterBtn}>
          <Ionicons name="options-outline" size={20} color={THEME.primary} />
        </TouchableOpacity>
      </View>

      {/* 3. TOP INFO BAR */}
      <View style={styles.infoBar}>
        <View>
          <Text style={styles.infoTitle}>{DUMMY_PROFILES.length} Matches Found</Text>
          <Text style={styles.infoSub}>All profiles verified</Text>
        </View>
        <View style={styles.infoRight}>
          <Ionicons name="star" size={14} color="#F59E0B" />
          <Text style={styles.infoRightText}>Premium matches shown first</Text>
        </View>
      </View>

      {/* 4. MATCH PROFILE GRID */}
      <FlatList
        data={DUMMY_PROFILES}
        keyExtractor={(item) => item.id}
        numColumns={2}
        contentContainerStyle={styles.listContent}
        columnWrapperStyle={styles.columnWrapper}
        renderItem={renderProfileCard}
        showsVerticalScrollIndicator={false}
      />

      {/* 5. BOTTOM TAB BAR */}
      <View style={styles.bottomTabBar}>
        <TouchableOpacity style={styles.tabItem}>
          <Ionicons name="home-outline" size={24} color={THEME.textSub} />
          <Text style={styles.tabText}>Home</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.tabItem}>
          <Ionicons name="heart" size={24} color={THEME.primary} />
          <Text style={[styles.tabText, { color: THEME.primary, fontWeight: '700' }]}>Matches</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.tabItem} onPress={() => router.push('/chat')}>
          <Ionicons name="chatbubbles-outline" size={24} color={THEME.textSub} />
          <Text style={styles.tabText}>Chat</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.tabItem}>
          <Ionicons name="person-outline" size={24} color={THEME.textSub} />
          <Text style={styles.tabText}>Profile</Text>
        </TouchableOpacity>
      </View>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: THEME.background,
    paddingTop: Platform.OS === 'android' ? 25 : 0,
  },
   
  // Header
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: SPACING.LG,
    paddingVertical: SPACING.MD,
    backgroundColor: THEME.background,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  logoContainer: {
    marginRight: SPACING.SM,
  },
  logoImage: {
    width: 48,
    height: 48,
    borderRadius: 24, // Makes it circular
    backgroundColor: THEME.primary, // Fallback background if image fails to load
  },
  headerTextContainer: {
    // Space for text beside logo
  },
  appName: {
    fontSize: FONT_SIZES.LG,
    fontWeight: '800',
    color: THEME.textMain,
  },
  appSubtitle: {
    fontSize: FONT_SIZES.XS,
    color: THEME.primary,
    fontWeight: '600',
  },
  headerRight: {
    flexDirection: 'row',
  },
  iconBtn: {
    marginLeft: SPACING.SM,
    padding: SPACING.XS,
  },

  // Search
  searchSection: {
    flexDirection: 'row',
    paddingHorizontal: SPACING.LG,
    paddingBottom: SPACING.MD,
    alignItems: 'center',
  },
  searchInputContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: THEME.white,
    borderRadius: BORDER_RADIUS.LG,
    paddingHorizontal: SPACING.SM,
    height: 46,
    ...SHADOWS.SM,
  },
  searchIcon: {
    marginRight: SPACING.XS,
  },
  searchInput: {
    flex: 1,
    fontSize: FONT_SIZES.SM,
    color: THEME.textMain,
  },
  searchBtn: {
    backgroundColor: THEME.primary,
    width: 46,
    height: 46,
    borderRadius: BORDER_RADIUS.LG,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: SPACING.SM,
    ...SHADOWS.SM,
  },
  filterBtn: {
    backgroundColor: THEME.white,
    width: 46,
    height: 46,
    borderRadius: BORDER_RADIUS.LG,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: SPACING.SM,
    borderWidth: 1,
    borderColor: THEME.lightPink,
    ...SHADOWS.SM,
  },

  // Info Bar
  infoBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: THEME.lightPink,
    paddingHorizontal: SPACING.LG,
    paddingVertical: SPACING.SM,
    marginHorizontal: SPACING.LG,
    borderRadius: BORDER_RADIUS.MD,
    marginBottom: SPACING.MD,
  },
  infoTitle: {
    fontSize: FONT_SIZES.SM,
    fontWeight: '700',
    color: THEME.textMain,
  },
  infoSub: {
    fontSize: FONT_SIZES.XS,
    color: THEME.textSub,
    marginTop: 2,
  },
  infoRight: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: THEME.white,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: BORDER_RADIUS.SM,
  },
  infoRightText: {
    fontSize: 10,
    color: THEME.textMain,
    fontWeight: '600',
    marginLeft: 4,
  },

  // Grid
  listContent: {
    paddingHorizontal: SPACING.MD,
    paddingBottom: 100, // Space for bottom tab bar
  },
  columnWrapper: {
    justifyContent: 'space-between',
    marginBottom: SPACING.LG,
  },

  // Card
  cardContainer: {
    width: (width - SPACING.MD * 2 - SPACING.LG) / 2,
    backgroundColor: THEME.white,
    borderRadius: 18,
    overflow: 'hidden',
    ...SHADOWS.MD,
  },
  imageContainer: {
    width: '100%',
    height: 200,
    position: 'relative',
  },
  profileImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  topBadgesRow: {
    position: 'absolute',
    top: 8,
    left: 8,
    right: 8,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  statusBadge: {
    paddingHorizontal: 6,
    paddingVertical: 3,
    borderRadius: 4,
  },
  statusText: {
    color: THEME.white,
    fontSize: 9,
    fontWeight: '700',
  },
  verifiedBadge: {
    backgroundColor: 'rgba(0,0,0,0.3)',
    borderRadius: 10,
    padding: 2,
  },
  matchBadge: {
    position: 'absolute',
    bottom: 8,
    left: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  matchText: {
    fontSize: 10,
    fontWeight: '800',
    color: THEME.primary,
  },
  favoriteButton: {
    position: 'absolute',
    bottom: -15,
    right: 12,
    width: 32,
    height: 32,
    backgroundColor: THEME.white,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    ...SHADOWS.SM,
    zIndex: 10,
  },

  // Profile Info
  infoContainer: {
    padding: SPACING.SM,
    paddingTop: SPACING.MD,
  },
  nameText: {
    fontSize: FONT_SIZES.BASE,
    fontWeight: '800',
    color: THEME.textMain,
    marginBottom: 2,
  },
  subText: {
    fontSize: 11,
    color: THEME.textSub,
    marginBottom: 2,
  },
  profText: {
    fontSize: 11,
    color: THEME.textMain,
    fontWeight: '600',
    marginBottom: 4,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.SM,
  },
  locText: {
    fontSize: 10,
    color: THEME.textSub,
    marginLeft: 2,
  },

  // Card Actions
  actionsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 4,
  },
  viewProfileBtn: {
    flex: 1,
    backgroundColor: THEME.primary,
    paddingVertical: 8,
    borderRadius: BORDER_RADIUS.MD,
    alignItems: 'center',
    marginRight: SPACING.XS,
  },
  viewProfileText: {
    color: THEME.white,
    fontSize: 11,
    fontWeight: '700',
  },
  chatBtn: {
    width: 34,
    height: 34,
    borderWidth: 1,
    borderColor: THEME.primary,
    borderRadius: BORDER_RADIUS.MD,
    justifyContent: 'center',
    alignItems: 'center',
  },

  // Bottom Tab Bar
  bottomTabBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 65,
    backgroundColor: THEME.white,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: '#F0F0F0',
    paddingBottom: Platform.OS === 'ios' ? 15 : 0,
  },
  tabItem: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
  },
  tabText: {
    fontSize: 10,
    color: THEME.textSub,
    marginTop: 4,
  },
});
