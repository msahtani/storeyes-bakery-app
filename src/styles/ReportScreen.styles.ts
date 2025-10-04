import { StyleSheet, Dimensions } from 'react-native';

const { width: screenWidth } = Dimensions.get('window');

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
    padding: 5,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#2c3e50',
    textAlign: 'center',
    marginBottom: 5,
    marginTop: 5,
  },
  dateText: {
    fontSize: 16,
    color: '#6c757d',
    textAlign: 'center',
    marginBottom: 15,
    fontStyle: 'italic',
  },
  listsContainer: {
    flexDirection: 'column',
    flex: 1,
    marginBottom: 10,
  },
  listContainer: {
    width: '100%',
    backgroundColor: '#ffffff',
    borderRadius: 15,
    padding: 4,
    marginBottom: 6,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },

  listContent: {
    justifyContent: 'space-around',
    alignItems: 'flex-start',
    minWidth: '100%',
  },

  selectedItem: {
    backgroundColor: '#28a745',
    borderColor: '#1e7e34',
    shadowColor: '#28a745',
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },

  selectedItemText: {
    color: '#ffffff',
    fontWeight: '700',
  },

  countContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 8,
    paddingHorizontal: 10,
  },
  countButton: {
    backgroundColor: '#007AFF',
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#007AFF',
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  countButtonText: {
    color: '#ffffff',
    fontSize: 26,
    fontWeight: 'bold',
  },
  countInput: {
    width: 90,
    height: 48,
    borderWidth: 2,
    borderColor: '#e9ecef',
    borderRadius: 12,
    textAlign: 'center',
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2c3e50',
    backgroundColor: '#ffffff',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  saveButton: {
    backgroundColor: '#28a745',
    width: '80%',
    height: 54,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 12,
    marginBottom: 10,
    alignSelf: 'center',
    shadowColor: '#28a745',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  saveButtonText: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: 'bold',
  },


  scrollableLevelContainer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 0,
    paddingHorizontal: 0
  },
  verticalLevelContainer: {
    flexDirection: 'column',
    alignItems: 'center',
    gap: 2,
    paddingVertical: 2
  },
  wrappedLevelContainer: {
    paddingVertical: 2,
    paddingHorizontal: 0,
    maxHeight: 210, // Reduced by 60px from 270
    flexGrow: 0 // Ensure the container doesn't grow beyond maxHeight
  },
  firstLevelGridContainer: {
    paddingVertical: 2,
    paddingHorizontal: 0
  },
  firstLevelGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-evenly',
    alignItems: 'flex-start',
    marginVertical: 1
  },
  secondLevelContainer: {
    paddingVertical: 2,
    paddingHorizontal: 0,
    maxHeight: 145, // Half of first level height (270 / 2) + 10px extra
    flexGrow: 0
  },
  secondLevelGridContainer: {
    paddingVertical: 2,
    paddingHorizontal: 0
  },
  secondLevelGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-evenly',
    alignItems: 'flex-start',
    marginVertical: 1
  },
  levelLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2c3e50',
    marginBottom: 4,
    marginTop: 2,
    paddingHorizontal: 8
  },
  categoryContainer: {
    marginBottom: 10,
    paddingHorizontal: 5,
  },
  categoryScrollContainer: {
    paddingHorizontal: 2,
    gap: 2,
  },
  categoryButton: {
    backgroundColor: '#f8f9fa',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: '#e9ecef',
    marginRight: 8,
    minWidth: 50,
    alignItems: 'center',
    justifyContent: 'center',
  },
  categoryButtonSelected: {
    backgroundColor: '#007AFF',
    borderColor: '#007AFF',
  },
  categoryButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#6c757d',
  },
  categoryButtonTextSelected: {
    color: '#ffffff',
    fontWeight: '700',
  },

  reportStatusContainer: {
    backgroundColor: '#e9ecef',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
    marginHorizontal: 20,
    marginBottom: 10,
    alignItems: 'center',
  },
  reportStatusText: {
    fontSize: 14,
    color: '#6c757d',
    fontWeight: '500',
  },

  reportPreviewContainer: {
    backgroundColor: '#ffffff',
    padding: 12,
    marginHorizontal: 20,
    marginBottom: 10,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#e9ecef',
  },
  reportPreviewTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#2c3e50',
    marginBottom: 8,
  },
  reportItemPreview: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 6,
    paddingHorizontal: 8,
    backgroundColor: '#f8f9fa',
    borderRadius: 6,
    marginBottom: 4,
  },
  reportItemName: {
    fontSize: 13,
    color: '#495057',
    flex: 1,
  },
  reportItemQuantity: {
    fontSize: 13,
    fontWeight: '600',
    marginLeft: 8,
  },
  positiveQuantity: {
    color: '#28a745',
  },
  negativeQuantity: {
    color: '#dc3545',
  },
  reportMoreItems: {
    fontSize: 12,
    color: '#6c757d',
    fontStyle: 'italic',
    textAlign: 'center',
    marginTop: 4,
  },

  sendReportButton: {
    backgroundColor: '#17a2b8',
    marginTop: 8,
  },

});
