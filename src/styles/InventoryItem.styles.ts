import { StyleSheet, Dimensions } from 'react-native';

const { width: screenWidth } = Dimensions.get('window');

export const styles = StyleSheet.create({
  item: {
    backgroundColor: '#ffffff',
    padding: 8,
    marginVertical: 1,
    marginHorizontal: 0,
    borderRadius: 12,
    width: (screenWidth - 8) / 4, // (screenWidth - containerPadding) / 4
    minHeight: 60, // Minimum height instead of fixed height
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 0,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
    flexShrink: 0, // Prevent items from shrinking
    marginBottom: 2, // Reduced bottom margin for tighter row spacing
  },
  itemText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#495057',
    textAlign: 'center',
    flexWrap: 'wrap',
    flexShrink: 0,
  },
  countBadge: {
    position: 'absolute',
    top: 0,
    right: 0,
    backgroundColor: '#fd7e14',
    borderRadius: 12,
    minWidth: 20,
    height: 20,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 0,
    paddingHorizontal: 2,
  },
  countBadgeText: {
    color: '#333333',
    fontSize: 11,
    fontWeight: '800',
    textAlign: 'center',
    lineHeight: 20,
  },
  hiddenItem: {
    backgroundColor: 'transparent',
    borderColor: 'transparent',
    shadowOpacity: 0,
    elevation: 0,
  },
});
