import AsyncStorage from '@react-native-async-storage/async-storage';
import { Role } from '../store/slices/userSlice';

const STORAGE_KEYS = {
  SELECTED_ROLE: 'selectedRole',
  IS_ROLE_SELECTED: 'isRoleSelected',
} as const;

export const storage = {
  // Save role selection
  async saveRoleSelection(role: Role): Promise<void> {
    try {
      await AsyncStorage.multiSet([
        [STORAGE_KEYS.SELECTED_ROLE, role],
        [STORAGE_KEYS.IS_ROLE_SELECTED, 'true'],
      ]);
    } catch (error) {
      console.error('Error saving role selection:', error);
    }
  },

  // Load role selection
  async loadRoleSelection(): Promise<{ selectedRole: Role | null; isRoleSelected: boolean }> {
    try {
      const [selectedRole, isRoleSelected] = await AsyncStorage.multiGet([
        STORAGE_KEYS.SELECTED_ROLE,
        STORAGE_KEYS.IS_ROLE_SELECTED,
      ]);

      return {
        selectedRole: selectedRole[1] as Role | null,
        isRoleSelected: isRoleSelected[1] === 'true',
      };
    } catch (error) {
      console.error('Error loading role selection:', error);
      return {
        selectedRole: null,
        isRoleSelected: false,
      };
    }
  },

  // Clear role selection
  async clearRoleSelection(): Promise<void> {
    try {
      await AsyncStorage.multiRemove([
        STORAGE_KEYS.SELECTED_ROLE,
        STORAGE_KEYS.IS_ROLE_SELECTED,
      ]);
    } catch (error) {
      console.error('Error clearing role selection:', error);
    }
  },
}; 