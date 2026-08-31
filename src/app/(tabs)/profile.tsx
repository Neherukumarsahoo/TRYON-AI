import React from 'react';
import {
  StyleSheet,
  View,
  Text,
  Image,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
  StatusBar,
  Platform,
  Alert,
} from 'react-native';
import { useRouter } from 'expo-router';
import {
  Menu,
  Settings,
  Edit2,
  User,
  Heart,
  Bell,
  Moon,
  Shield,
  History,
  LogOut,
  Trash2,
  ChevronRight,
} from 'lucide-react-native';

export default function ProfileScreen() {
  const router = useRouter();
  const routerAny = router as any;

  const handleAction = (title: string) => {
    const routes: Record<string, string> = { 'Edit Profile': '/edit-profile', Notifications: '/notifications', Appearance: '/settings', 'Privacy & Data': '/settings', 'Clear History': '/settings' };
    if (routes[title]) router.push(routes[title] as any); else Alert.alert(title, 'This account action is available in the connected account service.');
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#0a0a12" />

      {/* Top Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.headerBtn} activeOpacity={0.7} onPress={() => routerAny.push('/settings')}>
          <Menu size={22} color="#a098b0" />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>PROFILE</Text>

        <TouchableOpacity style={styles.headerBtn} activeOpacity={0.7}>
          <Settings size={20} color="#a098b0" />
        </TouchableOpacity>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Profile Info Header */}
        <View style={styles.profileHeader}>
          <View style={styles.avatarWrapper}>
            <Image
              source={{
                uri: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=500&auto=format&fit=crop&q=80',
              }}
              style={styles.avatarImage}
            />
            <TouchableOpacity style={styles.editFab} activeOpacity={0.8} onPress={() => routerAny.push('/edit-profile')}>
              <Edit2 size={12} color="#ff2d78" />
            </TouchableOpacity>
          </View>

          <Text style={styles.userName}>Raj</Text>
          <Text style={styles.userEmail}>raj@example.com</Text>
        </View>

        {/* Stats Bento Card */}
        <View style={styles.statsCard}>
          <View style={styles.statCol}>
            <Text style={styles.statNumberPink}>12</Text>
            <Text style={styles.statLabel}>CREATED</Text>
          </View>

          <View style={[styles.statCol, styles.statBorder]}>
            <Text style={styles.statNumberCyan}>8</Text>
            <Text style={styles.statLabel}>SAVED</Text>
          </View>

          <View style={styles.statCol}>
            <Text style={styles.statNumberWhite}>3</Text>
            <Text style={styles.statLabel}>THIS MONTH</Text>
          </View>
        </View>

        {/* Account Menu */}
        <View style={styles.menuSection}>
          <Text style={styles.menuSectionTitle}>ACCOUNT</Text>

          {/* Edit Profile */}
          <TouchableOpacity
            style={styles.menuItem}
            onPress={() => handleAction('Edit Profile')}
            activeOpacity={0.8}
          >
            <User size={20} color="#ff2d78" />
            <View style={styles.menuTextWrapper}>
              <Text style={styles.menuTitle}>Edit Profile</Text>
              <Text style={styles.menuSub}>Change personal info</Text>
            </View>
            <ChevronRight size={18} color="rgba(160, 152, 176, 0.5)" />
          </TouchableOpacity>

          {/* Saved Looks */}
          <TouchableOpacity
            style={styles.menuItem}
            onPress={() => router.push('/(tabs)/mylooks')}
            activeOpacity={0.8}
          >
            <Heart size={20} color="#00ffcc" />
            <View style={styles.menuTextWrapper}>
              <Text style={styles.menuTitle}>Saved Looks</Text>
              <Text style={styles.menuSub}>View favorites</Text>
            </View>
            <ChevronRight size={18} color="rgba(160, 152, 176, 0.5)" />
          </TouchableOpacity>

          {/* Notifications */}
          <TouchableOpacity
            style={styles.menuItem}
            onPress={() => handleAction('Notifications')}
            activeOpacity={0.8}
          >
            <Bell size={20} color="#ff2d78" />
            <View style={styles.menuTextWrapper}>
              <Text style={styles.menuTitle}>Notifications</Text>
              <Text style={styles.menuSub}>Manage alerts</Text>
            </View>
            <ChevronRight size={18} color="rgba(160, 152, 176, 0.5)" />
          </TouchableOpacity>

          {/* Appearance */}
          <TouchableOpacity
            style={styles.menuItem}
            onPress={() => handleAction('Appearance')}
            activeOpacity={0.8}
          >
            <Moon size={20} color="#00ffcc" />
            <View style={styles.menuTextWrapper}>
              <Text style={styles.menuTitle}>Appearance</Text>
              <Text style={[styles.menuSub, { color: '#00ffcc' }]}>Dark Mode Active</Text>
            </View>
            <ChevronRight size={18} color="rgba(160, 152, 176, 0.5)" />
          </TouchableOpacity>

          {/* Privacy & Data */}
          <TouchableOpacity
            style={styles.menuItem}
            onPress={() => handleAction('Privacy & Data')}
            activeOpacity={0.8}
          >
            <Shield size={20} color="#ff2d78" />
            <View style={styles.menuTextWrapper}>
              <Text style={styles.menuTitle}>Privacy & Data</Text>
              <Text style={styles.menuSub}>Manage data</Text>
            </View>
            <ChevronRight size={18} color="rgba(160, 152, 176, 0.5)" />
          </TouchableOpacity>

          {/* Clear History */}
          <TouchableOpacity
            style={styles.menuItem}
            onPress={() => handleAction('Clear History')}
            activeOpacity={0.8}
          >
            <History size={20} color="#ffe04a" />
            <View style={styles.menuTextWrapper}>
              <Text style={styles.menuTitle}>Clear Generation History</Text>
              <Text style={styles.menuSub}>Remove history</Text>
            </View>
            <ChevronRight size={18} color="rgba(160, 152, 176, 0.5)" />
          </TouchableOpacity>
        </View>

        {/* Action Buttons */}
        <View style={styles.actionsSection}>
          <TouchableOpacity
            style={styles.logoutBtn}
            onPress={() => handleAction('Log Out')}
            activeOpacity={0.8}
          >
            <LogOut size={16} color="#e8e0f0" />
            <Text style={styles.logoutText}>Log Out</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.deleteBtn}
            onPress={() => handleAction('Delete Account')}
            activeOpacity={0.8}
          >
            <Trash2 size={16} color="#ff4444" />
            <Text style={styles.deleteText}>Delete Account</Text>
          </TouchableOpacity>
        </View>

        {/* App Footer */}
        <View style={styles.footer}>
          <Text style={styles.footerTitle}>
            TRYON AI <Text style={styles.footerVersion}>v1.0.0</Text>
          </Text>
          <Text style={styles.footerSub}>Your AI-powered virtual dressing room.</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0a0a12',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: Platform.OS === 'android' ? (StatusBar.currentHeight || 30) + 12 : 24,
    paddingBottom: 14,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 45, 120, 0.3)',
    backgroundColor: 'rgba(10, 10, 18, 0.85)',
  },
  headerBtn: {
    padding: 4,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '900',
    color: '#ff2d78',
    letterSpacing: 2,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 110,
  },
  profileHeader: {
    alignItems: 'center',
    marginBottom: 24,
  },
  avatarWrapper: {
    width: 100,
    height: 100,
    borderRadius: 50,
    padding: 3,
    borderWidth: 2,
    borderColor: '#ff2d78',
    position: 'relative',
    marginBottom: 12,
  },
  avatarImage: {
    width: '100%',
    height: '100%',
    borderRadius: 46,
  },
  editFab: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#1e1e30',
    borderWidth: 1,
    borderColor: '#ff2d78',
    justifyContent: 'center',
    alignItems: 'center',
  },
  userName: {
    fontSize: 24,
    fontWeight: '800',
    color: '#e8e0f0',
    marginBottom: 2,
  },
  userEmail: {
    fontSize: 13,
    color: '#a098b0',
  },
  statsCard: {
    flexDirection: 'row',
    backgroundColor: '#141422',
    borderRadius: 20,
    paddingVertical: 16,
    borderWidth: 1,
    borderColor: '#302840',
    marginBottom: 24,
  },
  statCol: {
    flex: 1,
    alignItems: 'center',
  },
  statBorder: {
    borderLeftWidth: 1,
    borderRightWidth: 1,
    borderColor: 'rgba(48, 40, 64, 0.6)',
  },
  statNumberPink: {
    fontSize: 22,
    fontWeight: '900',
    color: '#ff2d78',
  },
  statNumberCyan: {
    fontSize: 22,
    fontWeight: '900',
    color: '#00ffcc',
  },
  statNumberWhite: {
    fontSize: 22,
    fontWeight: '900',
    color: '#e8e0f0',
  },
  statLabel: {
    fontSize: 10,
    fontWeight: '700',
    color: '#a098b0',
    marginTop: 4,
  },
  menuSection: {
    gap: 10,
    marginBottom: 24,
  },
  menuSectionTitle: {
    fontSize: 10,
    fontWeight: '800',
    color: '#a098b0',
    letterSpacing: 1.5,
    marginBottom: 4,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#141422',
    padding: 14,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#302840',
    gap: 14,
  },
  menuTextWrapper: {
    flex: 1,
  },
  menuTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#e8e0f0',
  },
  menuSub: {
    fontSize: 10,
    color: '#a098b0',
    marginTop: 2,
  },
  actionsSection: {
    gap: 12,
    marginBottom: 28,
  },
  logoutBtn: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#1e1e30',
    paddingVertical: 14,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#302840',
    gap: 8,
  },
  logoutText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#e8e0f0',
    letterSpacing: 1,
  },
  deleteBtn: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 68, 68, 0.08)',
    paddingVertical: 14,
    borderRadius: 16,
    gap: 8,
  },
  deleteText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#ff4444',
    letterSpacing: 1,
  },
  footer: {
    alignItems: 'center',
  },
  footerTitle: {
    fontSize: 14,
    fontWeight: '800',
    color: '#a098b0',
  },
  footerVersion: {
    fontSize: 11,
    fontWeight: '400',
    color: '#a098b0',
  },
  footerSub: {
    fontSize: 11,
    color: 'rgba(160, 152, 176, 0.5)',
    fontStyle: 'italic',
    marginTop: 2,
  },
});
