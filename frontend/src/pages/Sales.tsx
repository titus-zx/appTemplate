import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api, Order, LineItem } from '../services/api';

export default function Sales() {
  const queryClient = useQueryClient();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingOrder, setEditingOrder] = useState<Order | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');

  const { data: orders = [], isLoading } = useQuery({
    queryKey: ['orders'],
    queryFn: () => api.getOrders(),
  });

  const createMutation = useMutation({
    mutationFn: (order: Partial<Order>) => api.createOrder(order),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['orders'] });
      queryClient.invalidateQueries({ queryKey: ['dashboard-stats'] });
      setIsModalOpen(false);
      setEditingOrder(null);
    },
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, order }: { id: string; order: Partial<Order> }) => api.updateOrder(id, order),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['orders'] });
      queryClient.invalidateQueries({ queryKey: ['dashboard-stats'] });
      setIsModalOpen(false);
      setEditingOrder(null);
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => api.deleteOrder(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['orders'] });
      queryClient.invalidateQueries({ queryKey: ['dashboard-stats'] });
    },
  });

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    
    const lineItems: LineItem[] = [];
    const lineItemCount = parseInt(formData.get('lineItemCount') as string) || 0;
    
    for (let i = 0; i < lineItemCount; i++) {
      const productName = formData.get(`lineItem_${i}_productName`) as string;
      const quantity = parseFloat(formData.get(`lineItem_${i}_quantity`) as string);
      const price = parseFloat(formData.get(`lineItem_${i}_price`) as string);
      
      if (productName && quantity && price) {
        lineItems.push({
          productId: '',
          productName,
          quantity,
          price,
          total: quantity * price,
        });
      }
    }

    const order: Partial<Order> = {
      customerName: formData.get('customerName') as string,
      orderDate: formData.get('orderDate') as string,
      status: formData.get('status') as string,
      notes: formData.get('notes') as string,
      lineItems,
      totalAmount: lineItems.reduce((sum, item) => sum + item.total, 0),
    };

    if (editingOrder) {
      updateMutation.mutate({ id: editingOrder.id, order });
    } else {
      createMutation.mutate(order);
    }
  };

  const handleEdit = (order: Order) => {
    setEditingOrder(order);
    setIsModalOpen(true);
  };

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this order?')) {
      deleteMutation.mutate(id);
    }
  };

  const filteredOrders = orders.filter(order => {
    const matchesSearch = order.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.orderId.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'All' || order.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const getStatusColor = (status: string) => {
    const colors: Record<string, string> = {
      Pending: '#f59e0b',
      Processing: '#3b82f6',
      Shipped: '#8b5cf6',
      Delivered: '#10b981',
      Cancelled: '#ef4444',
    };
    return colors[status] || '#6b7280';
  };

  return (
    <section className="sales-page">
      <div className="page-header">
        <div>
          <h1>Sales Orders</h1>
          <p className="subtitle">Manage sales orders and transactions</p>
        </div>
        <button className="btn btn-primary" onClick={() => { setEditingOrder(null); setIsModalOpen(true); }}>
          <i className="ph ph-plus"></i> New Order
        </button>
      </div>

      {/* Filters */}
      <div className="filters">
        <div className="search-box">
          <i className="ph ph-magnifying-glass"></i>
          <input
            type="text"
            placeholder="Search orders..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="filter-select">
          <option value="All">All Status</option>
          <option value="Pending">Pending</option>
          <option value="Processing">Processing</option>
          <option value="Shipped">Shipped</option>
          <option value="Delivered">Delivered</option>
          <option value="Cancelled">Cancelled</option>
        </select>
      </div>

      {/* Table */}
      {isLoading ? (
        <div className="loading">Loading orders...</div>
      ) : (
        <div className="table-container">
          <table className="data-table">
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Customer</th>
                <th>Date</th>
                <th>Total Amount</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredOrders.length > 0 ? (
                filteredOrders.map(order => (
                  <tr key={order.id}>
                    <td><strong>{order.orderId}</strong></td>
                    <td>{order.customerName}</td>
                    <td>{new Date(order.orderDate).toLocaleDateString()}</td>
                    <td>${order.totalAmount.toFixed(2)}</td>
                    <td>
                      <span className="status-badge" style={{ backgroundColor: getStatusColor(order.status) }}>
                        {order.status}
                      </span>
                    </td>
                    <td>
                      <div className="action-buttons">
                        <button className="btn-icon" onClick={() => handleEdit(order)} title="Edit">
                          <i className="ph ph-pencil"></i>
                        </button>
                        <button className="btn-icon btn-danger" onClick={() => handleDelete(order.id)} title="Delete">
                          <i className="ph ph-trash"></i>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={6} className="empty-state">No orders found</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}

      {/* Modal */}
      {isModalOpen && (
        <OrderModal
          order={editingOrder}
          onClose={() => { setIsModalOpen(false); setEditingOrder(null); }}
          onSubmit={handleSubmit}
        />
      )}
    </section>
  );
}

function OrderModal({ order, onClose, onSubmit }: { order: Order | null; onClose: () => void; onSubmit: (e: React.FormEvent<HTMLFormElement>) => void }) {
  const [lineItems, setLineItems] = useState<LineItem[]>(
    order?.lineItems || [{ productId: '', productName: '', quantity: 1, price: 0, total: 0 }]
  );

  const addLineItem = () => {
    setLineItems([...lineItems, { productId: '', productName: '', quantity: 1, price: 0, total: 0 }]);
  };

  const removeLineItem = (index: number) => {
    setLineItems(lineItems.filter((_, i) => i !== index));
  };

  const updateLineItem = (index: number, field: keyof LineItem, value: any) => {
    const updated = [...lineItems];
    updated[index] = { ...updated[index], [field]: value };
    if (field === 'quantity' || field === 'price') {
      updated[index].total = updated[index].quantity * updated[index].price;
    }
    setLineItems(updated);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>{order ? 'Edit Order' : 'New Order'}</h2>
          <button className="btn-close" onClick={onClose}>
            <i className="ph ph-x"></i>
          </button>
        </div>
        <form onSubmit={onSubmit}>
          <div className="modal-body">
            <div className="form-group">
              <label htmlFor="customerName">Customer Name *</label>
              <input
                type="text"
                id="customerName"
                name="customerName"
                defaultValue={order?.customerName}
                required
              />
            </div>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="orderDate">Order Date *</label>
                <input
                  type="date"
                  id="orderDate"
                  name="orderDate"
                  defaultValue={order?.orderDate || new Date().toISOString().split('T')[0]}
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="status">Status *</label>
                <select id="status" name="status" defaultValue={order?.status || 'Pending'} required>
                  <option value="Pending">Pending</option>
                  <option value="Processing">Processing</option>
                  <option value="Shipped">Shipped</option>
                  <option value="Delivered">Delivered</option>
                  <option value="Cancelled">Cancelled</option>
                </select>
              </div>
            </div>

            <div className="form-section">
              <div className="section-header">
                <h3>Line Items</h3>
                <button type="button" className="btn btn-sm" onClick={addLineItem}>
                  <i className="ph ph-plus"></i> Add Item
                </button>
              </div>
              {lineItems.map((item, index) => (
                <div key={index} className="line-item">
                  <input type="hidden" name={`lineItem_${index}_productName`} value={item.productName} />
                  <input type="hidden" name={`lineItem_${index}_quantity`} value={item.quantity} />
                  <input type="hidden" name={`lineItem_${index}_price`} value={item.price} />
                  
                  <div className="line-item-fields">
                    <input
                      type="text"
                      placeholder="Product Name"
                      value={item.productName}
                      onChange={(e) => updateLineItem(index, 'productName', e.target.value)}
                      required
                    />
                    <input
                      type="number"
                      placeholder="Qty"
                      value={item.quantity}
                      onChange={(e) => updateLineItem(index, 'quantity', parseFloat(e.target.value) || 0)}
                      min="1"
                      required
                    />
                    <input
                      type="number"
                      placeholder="Price"
                      value={item.price}
                      onChange={(e) => updateLineItem(index, 'price', parseFloat(e.target.value) || 0)}
                      min="0"
                      step="0.01"
                      required
                    />
                    <span className="line-item-total">${item.total.toFixed(2)}</span>
                    <button
                      type="button"
                      className="btn-icon btn-danger"
                      onClick={() => removeLineItem(index)}
                      disabled={lineItems.length === 1}
                    >
                      <i className="ph ph-trash"></i>
                    </button>
                  </div>
                </div>
              ))}
              <input type="hidden" name="lineItemCount" value={lineItems.length} />
            </div>

            <div className="form-group">
              <label htmlFor="notes">Notes</label>
              <textarea id="notes" name="notes" rows={3} defaultValue={order?.notes}></textarea>
            </div>
          </div>
          <div className="modal-footer">
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              {order ? 'Update' : 'Create'} Order
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
