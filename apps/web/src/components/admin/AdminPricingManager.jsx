import React, { useState, useEffect } from 'react';
import pb from '@/lib/pocketbaseClient';
import { logEdit } from '@/lib/auditLogger';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { Pencil, Trash2, Plus, Download, Upload } from 'lucide-react';

const AdminPricingManager = () => {
  const [pricing, setPricing] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingPricing, setEditingPricing] = useState(null);
  const { toast } = useToast();

  const [formData, setFormData] = useState({
    service_type: 'airport',
    origin: '',
    destination: '',
    price: 0,
    distance: 0
  });

  const fetchPricing = async () => {
    try {
      const records = await pb.collection('pricing').getFullList({
        sort: 'service_type,origin',
        $autoCancel: false
      });
      setPricing(records);
    } catch (error) {
      toast({ title: 'Error fetching pricing', description: error.message, variant: 'destructive' });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPricing();
  }, []);

  const handleOpenDialog = (item = null) => {
    if (item) {
      setEditingPricing(item);
      setFormData({
        service_type: item.service_type,
        origin: item.origin,
        destination: item.destination,
        price: item.price,
        distance: item.distance || 0
      });
    } else {
      setEditingPricing(null);
      setFormData({
        service_type: 'airport',
        origin: '',
        destination: '',
        price: 0,
        distance: 0
      });
    }
    setIsDialogOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingPricing) {
        await pb.collection('pricing').update(editingPricing.id, formData, { $autoCancel: false });
        await logEdit('pricing', editingPricing.id, 'multiple', '...', '...');
        toast({ title: 'Pricing updated successfully' });
      } else {
        const record = await pb.collection('pricing').create(formData, { $autoCancel: false });
        await logEdit('pricing', record.id, 'created', '', 'new record');
        toast({ title: 'Pricing created successfully' });
      }
      setIsDialogOpen(false);
      fetchPricing();
    } catch (error) {
      toast({ title: 'Error saving pricing', description: error.message, variant: 'destructive' });
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this pricing rule?')) {
      try {
        await pb.collection('pricing').delete(id, { $autoCancel: false });
        await logEdit('pricing', id, 'deleted', 'record', '');
        toast({ title: 'Pricing deleted successfully' });
        fetchPricing();
      } catch (error) {
        toast({ title: 'Error deleting pricing', description: error.message, variant: 'destructive' });
      }
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold tracking-tight">Pricing Rules</h2>
        <div className="flex gap-2">
          <Button variant="outline">
            <Upload className="mr-2 h-4 w-4" /> Import CSV
          </Button>
          <Button variant="outline">
            <Download className="mr-2 h-4 w-4" /> Export
          </Button>
          <Button onClick={() => handleOpenDialog()}>
            <Plus className="mr-2 h-4 w-4" /> Add Rule
          </Button>
        </div>
      </div>

      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Type</TableHead>
                <TableHead>Origin</TableHead>
                <TableHead>Destination</TableHead>
                <TableHead>Distance (km)</TableHead>
                <TableHead>Price (€)</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {loading ? (
                <TableRow><TableCell colSpan={6} className="text-center py-8">Loading...</TableCell></TableRow>
              ) : pricing.length === 0 ? (
                <TableRow><TableCell colSpan={6} className="text-center py-8 text-muted-foreground">No pricing rules found.</TableCell></TableRow>
              ) : (
                pricing.map((item) => (
                  <TableRow key={item.id}>
                    <TableCell className="capitalize">{item.service_type}</TableCell>
                    <TableCell>{item.origin}</TableCell>
                    <TableCell>{item.destination}</TableCell>
                    <TableCell>{item.distance || '-'}</TableCell>
                    <TableCell className="font-semibold">€{item.price}</TableCell>
                    <TableCell className="text-right">
                      <Button variant="ghost" size="icon" onClick={() => handleOpenDialog(item)}>
                        <Pencil className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="icon" className="text-destructive" onClick={() => handleDelete(item.id)}>
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>{editingPricing ? 'Edit Pricing Rule' : 'Add Pricing Rule'}</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Service Type</label>
              <Select 
                value={formData.service_type} 
                onValueChange={(val) => setFormData({...formData, service_type: val})}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="airport">Airport Transfer</SelectItem>
                  <SelectItem value="station">Train Station</SelectItem>
                  <SelectItem value="city">City to City</SelectItem>
                  <SelectItem value="hourly">Hourly Rate</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Origin</label>
                <Input 
                  required 
                  value={formData.origin} 
                  onChange={(e) => setFormData({...formData, origin: e.target.value})}
                  placeholder="e.g., Paris Center"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Destination</label>
                <Input 
                  required 
                  value={formData.destination} 
                  onChange={(e) => setFormData({...formData, destination: e.target.value})}
                  placeholder="e.g., CDG Airport"
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Distance (km)</label>
                <Input 
                  type="number" 
                  step="0.1"
                  value={formData.distance} 
                  onChange={(e) => setFormData({...formData, distance: parseFloat(e.target.value)})}
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Price (€)</label>
                <Input 
                  type="number" 
                  required 
                  step="0.01"
                  value={formData.price} 
                  onChange={(e) => setFormData({...formData, price: parseFloat(e.target.value)})}
                />
              </div>
            </div>
            <div className="flex justify-end pt-4">
              <Button type="submit">Save Rule</Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default AdminPricingManager;