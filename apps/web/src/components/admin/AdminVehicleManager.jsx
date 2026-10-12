import React, { useState, useEffect } from 'react';
import pb from '@/lib/pocketbaseClient';
import { logEdit } from '@/lib/auditLogger';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { useToast } from '@/hooks/use-toast';
import { Pencil, Trash2, Plus, Users } from 'lucide-react';

const AdminVehicleManager = () => {
  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingVehicle, setEditingVehicle] = useState(null);
  const { toast } = useToast();

  const [formData, setFormData] = useState({
    name: '',
    capacity: 4,
    description: '',
    price: 0,
    image: null
  });

  const fetchVehicles = async () => {
    try {
      const records = await pb.collection('vehicles').getFullList({
        sort: '-created',
        $autoCancel: false
      });
      setVehicles(records);
    } catch (error) {
      toast({ title: 'Error fetching vehicles', description: error.message, variant: 'destructive' });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchVehicles();
  }, []);

  const handleOpenDialog = (vehicle = null) => {
    if (vehicle) {
      setEditingVehicle(vehicle);
      setFormData({
        name: vehicle.name,
        capacity: vehicle.capacity,
        description: vehicle.description || '',
        price: vehicle.price || 0,
        image: null
      });
    } else {
      setEditingVehicle(null);
      setFormData({
        name: '',
        capacity: 4,
        description: '',
        price: 0,
        image: null
      });
    }
    setIsDialogOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const data = new FormData();
      data.append('name', formData.name);
      data.append('capacity', formData.capacity);
      data.append('description', formData.description);
      data.append('price', formData.price);
      if (formData.image) {
        data.append('image', formData.image);
      }

      if (editingVehicle) {
        await pb.collection('vehicles').update(editingVehicle.id, data, { $autoCancel: false });
        await logEdit('vehicles', editingVehicle.id, 'multiple', '...', '...');
        toast({ title: 'Vehicle updated successfully' });
      } else {
        const record = await pb.collection('vehicles').create(data, { $autoCancel: false });
        await logEdit('vehicles', record.id, 'created', '', 'new record');
        toast({ title: 'Vehicle created successfully' });
      }
      setIsDialogOpen(false);
      fetchVehicles();
    } catch (error) {
      toast({ title: 'Error saving vehicle', description: error.message, variant: 'destructive' });
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this vehicle?')) {
      try {
        await pb.collection('vehicles').delete(id, { $autoCancel: false });
        await logEdit('vehicles', id, 'deleted', 'record', '');
        toast({ title: 'Vehicle deleted successfully' });
        fetchVehicles();
      } catch (error) {
        toast({ title: 'Error deleting vehicle', description: error.message, variant: 'destructive' });
      }
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold tracking-tight">Fleet Management</h2>
        <Button onClick={() => handleOpenDialog()}>
          <Plus className="mr-2 h-4 w-4" /> Add Vehicle
        </Button>
      </div>

      {loading ? (
        <div className="text-center py-12">Loading vehicles...</div>
      ) : vehicles.length === 0 ? (
        <div className="text-center py-12 text-muted-foreground bg-card rounded-lg border">No vehicles found.</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {vehicles.map((vehicle) => (
            <Card key={vehicle.id} className="overflow-hidden flex flex-col">
              <div className="aspect-video bg-muted relative">
                {vehicle.image ? (
                  <img 
                    src={pb.files.getUrl(vehicle, vehicle.image)} 
                    alt={vehicle.name} 
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-muted-foreground">No Image</div>
                )}
              </div>
              <CardContent className="p-4 flex-grow flex flex-col">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-bold text-lg">{vehicle.name}</h3>
                  <div className="flex items-center text-sm bg-secondary/20 text-secondary px-2 py-1 rounded">
                    <Users className="w-4 h-4 mr-1" /> {vehicle.capacity}
                  </div>
                </div>
                <p className="text-sm text-muted-foreground line-clamp-2 mb-4 flex-grow">
                  {vehicle.description}
                </p>
                <div className="flex justify-between items-center mt-auto pt-4 border-t">
                  <span className="font-semibold">From €{vehicle.price}</span>
                  <div className="flex gap-2">
                    <Button variant="outline" size="icon" onClick={() => handleOpenDialog(vehicle)}>
                      <Pencil className="h-4 w-4" />
                    </Button>
                    <Button variant="outline" size="icon" className="text-destructive hover:text-destructive" onClick={() => handleDelete(vehicle.id)}>
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="sm:max-w-[600px]">
          <DialogHeader>
            <DialogTitle>{editingVehicle ? 'Edit Vehicle' : 'Add Vehicle'}</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Vehicle Name</label>
                <Input 
                  required 
                  value={formData.name} 
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  placeholder="e.g., Mercedes E-Class"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Capacity (Passengers)</label>
                <Input 
                  type="number" 
                  required 
                  min="1"
                  value={formData.capacity} 
                  onChange={(e) => setFormData({...formData, capacity: parseInt(e.target.value)})}
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Description</label>
              <Textarea 
                rows={3}
                value={formData.description} 
                onChange={(e) => setFormData({...formData, description: e.target.value})}
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Base Price (€)</label>
                <Input 
                  type="number" 
                  required 
                  min="0"
                  step="0.01"
                  value={formData.price} 
                  onChange={(e) => setFormData({...formData, price: parseFloat(e.target.value)})}
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Image</label>
                <Input 
                  type="file" 
                  accept="image/*"
                  onChange={(e) => setFormData({...formData, image: e.target.files[0]})}
                />
              </div>
            </div>
            <div className="flex justify-end pt-4">
              <Button type="submit">Save Vehicle</Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default AdminVehicleManager;