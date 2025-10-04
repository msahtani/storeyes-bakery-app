# Store Documentation

## Report Slice

The report slice manages a list of inventory changes with the following structure:

### State Structure
```typescript
interface ReportState {
  items: ReportItem[];
  loading: boolean;
  error: string | null;
}

interface ReportItem {
  productId: number;  // Product ID (number)
  quantity: number;   // Quantity change (positive for additions, negative for reductions)
}
```

### Available Actions

#### `addReportItem(item: ReportItem)`
Adds a new item to the report. If an item with the same `productId` already exists, it adds the quantities together.

#### `removeReportItem(productId: number)`
Removes an item from the report by its product ID.

#### `updateReportItemQuantity({ productId: number, quantity: number })`
Updates the quantity of an existing report item.

#### `clearReport()`
Clears all items from the report.

#### `setReportItems(items: ReportItem[])`
Sets the entire report items list.

#### `setLoading(loading: boolean)`
Sets the loading state.

#### `setError(error: string | null)`
Sets the error state.

#### `clearError()`
Clears the error state.

### Available Selectors

- `selectReportItems` - Get all report items
- `selectReportLoading` - Get loading state
- `selectReportError` - Get error state
- `selectReportItemCount` - Get total number of items
- `selectReportTotalQuantity` - Get sum of all quantities

### Usage Example

```typescript
import { useReport } from '../hooks/useReport';

const MyComponent = () => {
  const {
    items,
    addItem,
    removeItem,
    updateItemQuantity,
    clearAll,
    getItemQuantity,
    hasItem
  } = useReport();

  // Add an item to the report
  const handleAddItem = () => {
    addItem({
      productId: 123,
      quantity: 5
    });
  };

  // Remove an item
  const handleRemoveItem = (productId: number) => {
    removeItem(productId);
  };

  // Update quantity
  const handleUpdateQuantity = (productId: number, newQuantity: number) => {
    updateItemQuantity(productId, newQuantity);
  };

  // Check if item exists
  const itemExists = hasItem(123);

  // Get item quantity
  const quantity = getItemQuantity(123);

  return (
    <View>
      <Text>Total items: {items.length}</Text>
      {/* Your UI components */}
    </View>
  );
};
```

### Integration with ReportScreen

The ReportScreen automatically adds items to the report when the save button is pressed. It calculates the quantity change by comparing the current count with the original product count.

### ReportSummary Component

A pre-built component that displays all report items with the ability to:
- View all items and their quantities
- Increase/decrease quantities
- Remove individual items
- Clear all items
- See summary statistics
