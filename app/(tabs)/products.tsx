/**
 * Products Screen
 * 
 * Product catalog management.
 */

import React, { useState, useEffect, useCallback } from 'react';
import { View, StyleSheet, FlatList, TouchableOpacity, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import {
  Container,
  Text,
  Button,
  Card,
  Spacer,
  LoadingSpinner,
  EmptyState,
  Modal,
  Input,
  Badge,
  Switch,
} from '@/components/ui';
import { useAuth } from '@/hooks/useAuth';
import { supabase } from '@/lib/supabase';
import { colors, spacing, radius } from '@/constants';
import { Product } from '@/types';

export default function ProductsScreen() {
  const { user } = useAuth();

  // State
  const [loading, setLoading] = useState(true);
  const [products, setProducts] = useState<Product[]>([]);
  const [refreshing, setRefreshing] = useState(false);
  
  // Modal state
  const [modalVisible, setModalVisible] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [saving, setSaving] = useState(false);

  // Form state
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [sizeInfo, setSizeInfo] = useState('');
  const [shippingInfo, setShippingInfo] = useState('');
  const [inStock, setInStock] = useState(true);

  // Fetch products
  const fetchProducts = useCallback(async () => {
    if (!user) return;

    try {
      console.log('[Products] fetching...');
      const { data, error } = await supabase
        .from('products')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false });

      if (error) throw error;

      console.log('[Products] fetched', data?.length || 0, 'products');
      setProducts(data || []);
    } catch (error: any) {
      console.error('[Products] fetch error:', error.message);
      Alert.alert('Error', 'Failed to load products');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [user]);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  // Reset form
  const resetForm = () => {
    setName('');
    setDescription('');
    setPrice('');
    setSizeInfo('');
    setShippingInfo('');
    setInStock(true);
    setEditingProduct(null);
  };

  // Open modal for new product
  const handleAddProduct = () => {
    resetForm();
    setModalVisible(true);
  };

  // Open modal for editing
  const handleEditProduct = (product: Product) => {
    setEditingProduct(product);
    setName(product.name);
    setDescription(product.description || '');
    setPrice(product.price?.toString() || '');
    setSizeInfo(product.size_info || '');
    setShippingInfo(product.shipping_info || '');
    setInStock(product.in_stock);
    setModalVisible(true);
  };

  // Save product
  const handleSave = async () => {
    if (!name.trim()) {
      Alert.alert('Error', 'Product name is required');
      return;
    }

    setSaving(true);

    try {
      const productData = {
        user_id: user!.id,
        name: name.trim(),
        description: description.trim() || null,
        price: parseFloat(price) || 0,
        size_info: sizeInfo.trim() || null,
        shipping_info: shippingInfo.trim() || null,
        in_stock: inStock,
        updated_at: new Date().toISOString(),
      };

      if (editingProduct) {
        // Update
        console.log('[Products] updating product:', editingProduct.id);
        const { error } = await supabase
          .from('products')
          .update(productData)
          .eq('id', editingProduct.id)
          .eq('user_id', user!.id);

        if (error) throw error;
        console.log('[Products] product updated');
      } else {
        // Create
        console.log('[Products] creating product');
        const { error } = await supabase
          .from('products')
          .insert(productData);

        if (error) throw error;
        console.log('[Products] product created');
      }

      setModalVisible(false);
      resetForm();
      fetchProducts();
    } catch (error: any) {
      console.error('[Products] save error:', error.message);
      Alert.alert('Error', 'Failed to save product');
    } finally {
      setSaving(false);
    }
  };

  // Delete product
  const handleDelete = (product: Product) => {
    Alert.alert(
      'Delete Product',
      `Are you sure you want to delete "${product.name}"?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            try {
              console.log('[Products] deleting product:', product.id);
              const { error } = await supabase
                .from('products')
                .delete()
                .eq('id', product.id)
                .eq('user_id', user!.id);

              if (error) throw error;
              console.log('[Products] product deleted');
              fetchProducts();
            } catch (error: any) {
              console.error('[Products] delete error:', error.message);
              Alert.alert('Error', 'Failed to delete product');
            }
          },
        },
      ]
    );
  };

  // Render product item
  const renderProduct = ({ item }: { item: Product }) => (
    <Card
      style={styles.productCard}
      onPress={() => handleEditProduct(item)}
    >
      <View style={styles.productHeader}>
        <View style={styles.productIcon}>
          <Ionicons name="cube-outline" size={24} color={colors.primary} />
        </View>
        <View style={styles.productInfo}>
          <Text variant="bodyMedium" numberOfLines={1}>{item.name}</Text>
          {item.price > 0 && (
            <Text variant="bodySmall" color="textSecondary">
              ${item.price.toFixed(2)}
            </Text>
          )}
        </View>
        <Badge variant={item.in_stock ? 'success' : 'error'} size="sm">
          {item.in_stock ? 'In Stock' : 'Out'}
        </Badge>
      </View>
      {item.description && (
        <>
          <Spacer size="sm" />
          <Text variant="bodySmall" color="textMuted" numberOfLines={2}>
            {item.description}
          </Text>
        </>
      )}
      <Spacer size="sm" />
      <View style={styles.productActions}>
        <TouchableOpacity
          style={styles.actionButton}
          onPress={() => handleEditProduct(item)}
        >
          <Ionicons name="pencil-outline" size={18} color={colors.textSecondary} />
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.actionButton}
          onPress={() => handleDelete(item)}
        >
          <Ionicons name="trash-outline" size={18} color={colors.error} />
        </TouchableOpacity>
      </View>
    </Card>
  );

  // Loading state
  if (loading) {
    return (
      <Container>
        <LoadingSpinner message="Loading products..." />
      </Container>
    );
  }

  return (
    <Container noPaddingHorizontal>
      {/* Header */}
      <View style={styles.header}>
        <Text variant="h1">Products</Text>
        <Button
          variant="primary"
          icon="add-outline"
          size="sm"
          onPress={handleAddProduct}
        >
          Add
        </Button>
      </View>

      {/* Products List */}
      {products.length === 0 ? (
        <EmptyState
          icon="cube-outline"
          title="No products yet"
          description="Add your products so the AI can answer questions about them"
          actionLabel="Add Product"
          onAction={handleAddProduct}
        />
      ) : (
        <FlatList
          data={products}
          keyExtractor={(item) => item.id}
          renderItem={renderProduct}
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
          refreshing={refreshing}
          onRefresh={() => {
            setRefreshing(true);
            fetchProducts();
          }}
        />
      )}

      {/* Add/Edit Modal */}
      <Modal
        visible={modalVisible}
        onClose={() => {
          setModalVisible(false);
          resetForm();
        }}
        title={editingProduct ? 'Edit Product' : 'Add Product'}
      >
        <Input
          label="Product Name *"
          placeholder="e.g., Vintage Denim Jacket"
          value={name}
          onChangeText={setName}
        />
        <Input
          label="Description"
          placeholder="Describe your product..."
          value={description}
          onChangeText={setDescription}
          multiline
          numberOfLines={3}
        />
        <Input
          label="Price"
          placeholder="0.00"
          value={price}
          onChangeText={setPrice}
          keyboardType="decimal-pad"
          leftIcon="pricetag-outline"
        />
        <Input
          label="Size Information"
          placeholder="e.g., S, M, L, XL available"
          value={sizeInfo}
          onChangeText={setSizeInfo}
        />
        <Input
          label="Shipping Information"
          placeholder="e.g., Ships worldwide, 3-5 days"
          value={shippingInfo}
          onChangeText={setShippingInfo}
        />
        <Switch
          label="In Stock"
          description="Is this product available?"
          value={inStock}
          onValueChange={setInStock}
        />
        <Spacer size="lg" />
        <Button
          variant="primary"
          fullWidth
          onPress={handleSave}
          loading={saving}
        >
          {editingProduct ? 'Update Product' : 'Add Product'}
        </Button>
      </Modal>
    </Container>
  );
}

// =============================================================================
// STYLES
// =============================================================================

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.lg,
  },
  list: {
    padding: spacing.lg,
    gap: spacing.md,
  },
  productCard: {
    marginBottom: spacing.md,
  },
  productHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  productIcon: {
    width: 44,
    height: 44,
    borderRadius: radius.sm,
    backgroundColor: colors.primaryMuted,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.md,
  },
  productInfo: {
    flex: 1,
    gap: spacing.xxs,
  },
  productActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: spacing.md,
  },
  actionButton: {
    padding: spacing.xs,
  },
});
