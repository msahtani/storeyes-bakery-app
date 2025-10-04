// This is a demonstration file showing how the report slice works
// In a real project, you would use Jest or another testing framework

import { configureStore } from '@reduxjs/toolkit';
import reportReducer, { 
  addReportItem, 
  removeReportItem, 
  updateReportItemQuantity, 
  clearReport,
  ReportItem 
} from './reportSlice';

// Create a test store
const createTestStore = () => {
  return configureStore({
    reducer: {
      report: reportReducer,
    },
  });
};

// Example usage and testing
const demonstrateReportSlice = () => {
  console.log('🧪 Testing Report Slice Functionality...\n');

  const store = createTestStore();
  
  // Test 1: Add items to report
  console.log('1️⃣ Adding items to report...');
  store.dispatch(addReportItem({ productId: 1, quantity: 5 }));
  store.dispatch(addReportItem({ productId: 2, quantity: -3 }));
  store.dispatch(addReportItem({ productId: 3, quantity: 10 }));
  
  let state = store.getState().report;
  console.log('   Current state:', state.items);
  console.log('   Total items:', state.items.length);
  console.log('   Total quantity change:', state.items.reduce((sum, item) => sum + item.quantity, 0));
  
  // Test 2: Add item with existing productId (should merge quantities)
  console.log('\n2️⃣ Adding item with existing productId (should merge quantities)...');
  store.dispatch(addReportItem({ productId: 1, quantity: 2 }));
  
  state = store.getState().report;
  console.log('   Updated state:', state.items);
  console.log('   Product 1 quantity:', state.items.find(item => item.productId === 1)?.quantity);
  
  // Test 3: Update item quantity
  console.log('\n3️⃣ Updating item quantity...');
  store.dispatch(updateReportItemQuantity({ productId: 2, quantity: -5 }));
  
  state = store.getState().report;
  console.log('   Updated state:', state.items);
  console.log('   Product 2 quantity:', state.items.find(item => item.productId === 2)?.quantity);
  
  // Test 4: Remove item
  console.log('\n4️⃣ Removing item...');
  store.dispatch(removeReportItem(3));
  
  state = store.getState().report;
  console.log('   After removal:', state.items);
  console.log('   Total items:', state.items.length);
  
  // Test 5: Clear all items
  console.log('\n5️⃣ Clearing all items...');
  store.dispatch(clearReport());
  
  state = store.getState().report;
  console.log('   After clear:', state.items);
  console.log('   Total items:', state.items.length);
  
  console.log('\n✅ Report slice testing completed!');
};

// Export for potential use in other files
export { demonstrateReportSlice, createTestStore };

// Uncomment the line below to run the demonstration
// demonstrateReportSlice();
