import { dummyApiCall } from '@/app/api/services/dummyApiCall';
import { updateAvatar } from '@/app/api/services/userService';
import HelpModal from '@/app/components/HelpModal';
import { Help } from '@/app/components/Icons';
import LoadingButton from '@/app/components/PrimaryButton';
import { useAlert } from '@/app/context/AlertContext';
import { useAuthStore } from '@/app/store/useAuthStore';
import images, { FEMALE_AVATARS, MALE_AVATARS } from '@/assets/images/images';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { router } from 'expo-router';
import React, { useState } from 'react';
import {
  Dimensions,
  FlatList,
  Image,
  Pressable,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native';

const { width } = Dimensions.get('window');

// Correctly typed image sources
const avatarMale = images.avatar;
const avatarFemale = images.avatarF;

// Arrays of avatar sources



type GenderTabProps = {
  title: string;
  isActive: boolean;
  onPress: () => void;
};

const GenderTab: React.FC<GenderTabProps> = ({ title, isActive, onPress }) => (
  <TouchableOpacity
    style={[styles.tab, isActive && styles.activeTab]}
    onPress={onPress}
    accessibilityRole="tab"
    accessibilityState={{ selected: isActive }}
  >
    <Text style={[styles.tabText, isActive && styles.activeTabText]}>{title}</Text>
  </TouchableOpacity>
);

const ProgressBar: React.FC = () => (
  <View style={styles.progressRow}>
    <View style={styles.progressDot}>
      <Image 
        source={images.caretLeft}
        style={{width: 16, height: 16}}
      />
    </View>
    <View style={styles.progressLines}>
      {[...Array(4)].map((_, i) => (
        <View key={i} style={styles.greenLine} />
      ))}
      <View style={styles.greenLineShort} />
    </View>
    <View style={styles.progressDot}>
    <Help />
    <HelpModal />
    </View>
  </View>
);

const SetAvatar: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'male' | 'female'>('male');
  const [selectedAvatar, setSelectedAvatar] = useState<{ gender: 'male' | 'female'; index: number } | null>(null);
  const [loading, setLoading] = useState(false)

  const avatarData = activeTab === 'male' ? MALE_AVATARS : FEMALE_AVATARS;
  const { showAlert } = useAlert();
  const setIsUserOnboarded = useAuthStore((state) => state.setIsUserOnboarded)


  //DUMMY API
  async function handleBasicApiCall() {
     
    const response = await dummyApiCall(
      setLoading,
      showAlert,
      {
        delay: 3000,
        successMessage: 'Your avatar has been set successfully',
        successTitle: 'Avatar Set Successfully',
        errorTitle: 'Avatar not set',
        errorMessage: 'There was a problem setting your avatar',
        onSuccess: () => {
          router.push({
             pathname: "/screens/(Onboarding)/OnboardingSuccessful",
          });
        }
      }
    );
    
    if (response.success) {
      console.log('API call succeeded:', response.data);
    }
  }

  //LIVE API 
  
      const handleSetAvatar = async () => {
        const dataToSend = {
         avatarUrl: selectedAvatarUri
        }
          try {
            setLoading(true);
            console.log(dataToSend)
             await updateAvatar(dataToSend);
             await AsyncStorage.setItem("isUserOnboarded", 'true')
             router.push("/screens/(Onboarding)/OnboardingSuccessful")
          } catch (error: any) {
            showAlert('error', error.message || 'An unexpected error occurred', 'Username not Set');
          } finally {
            setLoading(false);
          }
      };

  const handleSelectAvatar = (index: number) => {
    setSelectedAvatar({ gender: activeTab, index });
  };

const selectedAvatarUri =
  selectedAvatar?.gender === activeTab ? avatarData[selectedAvatar.index]?.uri : null;
 


  const renderHeader = () => (
    <>
    
      <View style={styles.headingWrapper}>
        <Text style={styles.title}>Finally, set a display image</Text>
        <Text style={styles.subtitle}>Choose an avatar for your Bramp account.</Text>
      </View>

      <View style={styles.tabsContainer}>
        <View style={styles.tabsWrapper}>
          <GenderTab
            title="Male"
            isActive={activeTab === 'male'}
            onPress={() => setActiveTab('male')}
          />
          <GenderTab
            title="Female"
            isActive={activeTab === 'female'}
            onPress={() => setActiveTab('female')}
          />
        </View>
        <View style={styles.tabIndicatorContainer}>
          <View
            style={[
              styles.tabIndicator,
              { transform: [{ translateX: activeTab === 'male' ? 0 : width / 2 - 40 }] },
            ]}
          />
        </View>
      </View>
    </>
  );

  return (
    <View style={styles.container}>
          <ProgressBar />
      <View style={{flex: 1}}>
        <FlatList
  data={avatarData}
  numColumns={Math.floor(width / 80)}
  keyExtractor={(_, index) => `${activeTab}-${index}`}
  columnWrapperStyle={styles.avatarRow}
  contentContainerStyle={styles.content}
  showsVerticalScrollIndicator={false}
  ListHeaderComponent={renderHeader}
  
  renderItem={({ item, index }) => {
    const isSelected =
      selectedAvatar?.gender === activeTab && selectedAvatar.index === index;

    return (
      <Pressable
        style={({ pressed }) => [
          styles.avatarContainer,
          pressed && styles.avatarPressed,
          isSelected && styles.selectedAvatarContainer,
        ]}
        onPress={() => handleSelectAvatar(index)}
        accessibilityRole="button"
        accessibilityLabel={`Avatar option ${index + 1}`}
      >
        <Image
          source={item}
          style={styles.avatarImage}
          accessibilityIgnoresInvertColors
        />
        {isSelected && <View style={styles.selectedIndicator} />}
      </Pressable>
    );
  }}
/>
      </View>
  
      {/* Fixed CTA button at bottom */}
      <View style={styles.CTAbuttonWrapper}>
        {/* <TouchableOpacity style={styles.CTAbutton}
        onPress={() => router.push("/screens/(Onboarding)/OnboardingSuccessful")}
        >
          <Text style={styles.text}>Finish</Text>
        </TouchableOpacity> */}

        <LoadingButton 
      title='Finish'
      isEnabled={selectedAvatarUri}
      loading={loading}
      onPress={handleSetAvatar}
      />
      </View>
      
    </View>
  );
};

export default SetAvatar;

type Style = {
  [key: string]: any
};

const styles = StyleSheet.create<Style>({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  CTAbuttonWrapper: {
    padding: 20,
    backgroundColor: '#ffffff',
  },
  CTAbutton: {
    height: 48, // h-12 = 48px
    padding: 12, // p-3 = 12px
    backgroundColor: '#007337',
    borderRadius: 8, // rounded-lg = 8px
    flexDirection: 'row', // inline-flex
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8, // gap-2 = 8px (not native-supported, handled manually if multiple items)
  },
  text: {
    color: '#ffffff',
    fontSize: 16, // text-base
    fontWeight: '400', // font-normal
    fontFamily: 'Geist', // Only if you've added 'Geist' to your project
    lineHeight: 21, // approximate for leading-tight
    textAlign: 'left',
  },
  content: {
    paddingHorizontal: 20,
    paddingTop: 55,

  },
  progressRow: {
    flexDirection: 'row',
    alignItems: 'center',

    marginHorizontal:20,
    marginTop: 40,

  },
  progressDot: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderColor: '#04080b',
    borderWidth: 0.5,
    alignItems: 'center',
    justifyContent: 'center',
  },

  progressLines: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 10,
  },
  greenLine: {
    flex: 1,
    height: 4,
    borderRadius: 80,
    backgroundColor: '#00aa55',
    marginHorizontal: 2,
  },
  greenLineShort: {
    width: 80,
    height: 4,
    borderRadius: 80,
    backgroundColor: '#00aa55',
    marginLeft: 4,
  },
  headingWrapper: {
    marginBottom: 24,
    
  },
  title: {
    fontSize: 24,
    fontWeight: '600',
    color: '#04080b',
    marginBottom: 6,
  },
  subtitle: {
    fontSize: 16,
    color: '#04080b',
  },
  tabsContainer: {
    marginBottom: 24,
  },
  tabsWrapper: {
    flexDirection: 'row',
    height: 48,
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabText: {
    fontSize: 16,
    color: '#04080b',
  },
  activeTabText: {
    color: '#00aa55',
    fontWeight: '600',
  },
  tabIndicatorContainer: {
    height: 2,
    width: '93%',
    backgroundColor: '#cfd1d3',
    position: 'relative',
  },
  tabIndicator: {
    width: '54%',
    height: 2,
    backgroundColor: '#00aa55',
    position: 'absolute',
    bottom: 0,
    left: 0,
  },
  avatarRow: {
    justifyContent: 'flex-start',
    alignContent:'center',
    gap: 16,
    marginBottom: 16,
  },
  avatarContainer: {
    width: 64,
    height: 64,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 12,
  },
  avatarPressed: {
    opacity: 0.8,
  },
  selectedAvatarContainer: {
    backgroundColor: 'rgba(0, 170, 85, 0.1)',
  },
  avatarImage: {
    width: 56,
    height: 56,
    borderRadius: 12,
  },
  selectedIndicator: {
    position: 'absolute',
    right: 0,
    top: 0,
    width: 20,
    height: 20,
    borderRadius: 12,
    backgroundColor: '#00aa55',
    borderWidth: 2,
    borderColor: '#fff',
  },

 
});
