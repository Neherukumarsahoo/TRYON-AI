import React from 'react';
import { StyleSheet, View, Text, TouchableOpacity, Platform } from 'react-native';
import { useRouter } from 'expo-router';
import { Home, Shirt, Bookmark, User } from 'lucide-react-native';

interface BottomNavMenuProps {
  activeTab?: 'home' | 'tryon' | 'mylooks' | 'profile';
}

export const BottomNavMenu: React.FC<BottomNavMenuProps> = ({ activeTab = 'tryon' }) => {
  const router = useRouter();

  return (
    <View style={styles.container}>
      {/* Home */}
      <TouchableOpacity
        style={styles.tabItem}
        onPress={() => router.push('/(tabs)')}
        activeOpacity={0.7}
      >
        <Home size={22} color={activeTab === 'home' ? '#ff2d78' : '#a098b0'} />
        <Text style={[styles.tabLabel, activeTab === 'home' && styles.activeTabLabel]}>
          Home
        </Text>
      </TouchableOpacity>

      {/* Try On */}
      <TouchableOpacity
        style={styles.tabItem}
        onPress={() => router.push('/upload')}
        activeOpacity={0.7}
      >
        <Shirt size={22} color={activeTab === 'tryon' ? '#ff2d78' : '#a098b0'} />
        <Text style={[styles.tabLabel, activeTab === 'tryon' && styles.activeTabLabel]}>
          Try On
        </Text>
      </TouchableOpacity>

      {/* My Looks */}
      <TouchableOpacity
        style={styles.tabItem}
        onPress={() => router.push('/(tabs)/mylooks')}
        activeOpacity={0.7}
      >
        <Bookmark size={22} color={activeTab === 'mylooks' ? '#ff2d78' : '#a098b0'} />
        <Text style={[styles.tabLabel, activeTab === 'mylooks' && styles.activeTabLabel]}>
          My Looks
        </Text>
      </TouchableOpacity>

      {/* Profile */}
      <TouchableOpacity
        style={styles.tabItem}
        onPress={() => router.push('/(tabs)/profile')}
        activeOpacity={0.7}
      >
        <User size={22} color={activeTab === 'profile' ? '#ff2d78' : '#a098b0'} />
        <Text style={[styles.tabLabel, activeTab === 'profile' && styles.activeTabLabel]}>
          Profile
        </Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    backgroundColor: 'rgba(20, 20, 34, 0.95)',
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 45, 120, 0.25)',
    paddingTop: 10,
    paddingBottom: Platform.OS === 'ios' ? 24 : 10,
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    zIndex: 100,
  },
  tabItem: {
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
    width: 64,
  },
  tabLabel: {
    fontSize: 10,
    fontWeight: '700',
    color: '#a098b0',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  activeTabLabel: {
    color: '#ff2d78',
    fontWeight: '800',
  },
});
