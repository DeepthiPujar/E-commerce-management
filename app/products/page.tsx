'use client'

import { useState } from 'react'
import DashboardLayout from '@/components/layout/dashboard-layout'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Search, Plus, Edit2, Trash2 } from 'lucide-react'
import ProductModal, { ProductFormData } from '@/components/products/product-modal'
import { useNotifications } from '@/context/notifications-context'

interface Product extends ProductFormData {
  id: number
  status: string
}

const initialProducts: Product[] = [
  { id: 1, name: 'Wireless Headphones', category: 'Electronics', price: '129.99', stock: '45', description: 'High-quality wireless headphones', status: 'In Stock' },
  { id: 2, name: 'Coffee Maker Pro', category: 'Appliances', price: '89.99', stock: '32', description: 'Professional coffee maker', status: 'In Stock' },
  { id: 3, name: 'Yoga Mat', category: 'Sports', price: '34.99', stock: '12', description: 'Premium yoga mat', status: 'Low Stock' },
  { id: 4, name: 'Desk Lamp', category: 'Furniture', price: '49.99', stock: '0', description: 'LED desk lamp', status: 'Out of Stock' },
  { id: 5, name: 'Phone Case', category: 'Accessories', price: '19.99', stock: '156', description: 'Protective phone case', status: 'In Stock' },
  { id: 6, name: 'Bluetooth Speaker', category: 'Electronics', price: '79.99', stock: '28', description: 'Portable Bluetooth speaker', status: 'In Stock' },
]

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>(initialProducts)
  const [searchTerm, setSearchTerm] = useState('')
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingProduct, setEditingProduct] = useState<Product | null>(null)
  const { addNotification } = useNotifications()

  const getStatus = (stock: number) => {
    if (stock === 0) return 'Out of Stock'
    if (stock < 20) return 'Low Stock'
    return 'In Stock'
  }

  const filteredProducts = products.filter(p =>
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.category.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const getStatusBadge = (status: string) => {
    if (status === 'In Stock') return <Badge className="bg-green-500/20 text-green-700">In Stock</Badge>
    if (status === 'Low Stock') return <Badge className="bg-yellow-500/20 text-yellow-700">Low Stock</Badge>
    return <Badge className="bg-red-500/20 text-red-700">Out of Stock</Badge>
  }

  const handleAddProduct = () => {
    setEditingProduct(null)
    setIsModalOpen(true)
  }

  const handleEditProduct = (product: Product) => {
    setEditingProduct(product)
    setIsModalOpen(true)
  }

  const handleSaveProduct = (data: ProductFormData) => {
    if (editingProduct) {
      setProducts(prev =>
        prev.map(p =>
          p.id === editingProduct.id
            ? {
                ...p,
                ...data,
                status: getStatus(parseInt(data.stock)),
              }
            : p
        )
      )
      addNotification({
        title: 'Product Updated',
        message: `${data.name} has been updated successfully`,
        type: 'success',
      })
    } else {
      const newProduct: Product = {
        id: Date.now(),
        ...data,
        status: getStatus(parseInt(data.stock)),
      }
      setProducts(prev => [newProduct, ...prev])
      addNotification({
        title: 'Product Added',
        message: `${data.name} has been added to inventory`,
        type: 'success',
      })
    }
    setIsModalOpen(false)
  }

  const handleDeleteProduct = (id: number, name: string) => {
    if (confirm(`Are you sure you want to delete ${name}?`)) {
      setProducts(prev => prev.filter(p => p.id !== id))
      addNotification({
        title: 'Product Deleted',
        message: `${name} has been removed from inventory`,
        type: 'warning',
      })
    }
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Products</h1>
            <p className="text-muted-foreground mt-2">Manage your product inventory and catalog</p>
          </div>
          <Button className="gap-2" onClick={handleAddProduct}>
            <Plus className="w-4 h-4" />
            Add Product
          </Button>
        </div>

        {/* Search Bar */}
        <div className="relative">
          <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search products..."
            className="pl-10"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-card rounded-lg border border-border p-4">
            <p className="text-muted-foreground text-sm">Total Products</p>
            <p className="text-2xl font-bold mt-1">{products.length}</p>
          </div>
          <div className="bg-card rounded-lg border border-border p-4">
            <p className="text-muted-foreground text-sm">Low Stock Items</p>
            <p className="text-2xl font-bold mt-1">{products.filter(p => p.status === 'Low Stock').length}</p>
          </div>
          <div className="bg-card rounded-lg border border-border p-4">
            <p className="text-muted-foreground text-sm">Out of Stock</p>
            <p className="text-2xl font-bold mt-1">{products.filter(p => p.status === 'Out of Stock').length}</p>
          </div>
        </div>

        {/* Products Table */}
        <div className="bg-card rounded-lg border border-border overflow-hidden">
          <table className="w-full">
            <thead className="border-b border-border bg-muted/50">
              <tr>
                <th className="text-left px-6 py-3 font-semibold">Product Name</th>
                <th className="text-left px-6 py-3 font-semibold">Category</th>
                <th className="text-left px-6 py-3 font-semibold">Price</th>
                <th className="text-left px-6 py-3 font-semibold">Stock</th>
                <th className="text-left px-6 py-3 font-semibold">Status</th>
                <th className="text-center px-6 py-3 font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredProducts.map((product) => (
                <tr key={product.id} className="border-b border-border hover:bg-muted/30 transition-colors">
                  <td className="px-6 py-4 font-medium">{product.name}</td>
                  <td className="px-6 py-4 text-muted-foreground">{product.category}</td>
                  <td className="px-6 py-4 font-semibold">${product.price}</td>
                  <td className="px-6 py-4">{product.stock} units</td>
                  <td className="px-6 py-4">{getStatusBadge(product.status)}</td>
                  <td className="px-6 py-4 flex items-center justify-center gap-2">
                    <button
                      onClick={() => handleEditProduct(product)}
                      className="p-2 hover:bg-muted rounded-lg transition-colors"
                    >
                      <Edit2 className="w-4 h-4 text-muted-foreground" />
                    </button>
                    <button
                      onClick={() => handleDeleteProduct(product.id, product.name)}
                      className="p-2 hover:bg-muted rounded-lg transition-colors"
                    >
                      <Trash2 className="w-4 h-4 text-red-500" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <ProductModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSaveProduct}
        initialData={editingProduct || undefined}
        title={editingProduct ? 'Edit Product' : 'Add New Product'}
      />
    </DashboardLayout>
  )
}
