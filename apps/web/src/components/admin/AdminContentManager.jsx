import React, { useState, useEffect } from 'react';
import pb from '@/lib/pocketbaseClient';
import { logEdit } from '@/lib/auditLogger';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { useToast } from '@/hooks/use-toast';
import { Pencil, Trash2, Plus, Image as ImageIcon } from 'lucide-react';

const AdminContentManager = () => {
  const [contents, setContents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingContent, setEditingContent] = useState(null);
  const { toast } = useToast();

  const [formData, setFormData] = useState({
    section_name: '',
    title: '',
    description: '',
    order: 0,
    image: null
  });

  const fetchContents = async () => {
    try {
      const records = await pb.collection('site_content').getFullList({
        sort: 'order',
        $autoCancel: false
      });
      setContents(records);
    } catch (error) {
      toast({ title: 'Error fetching content', description: error.message, variant: 'destructive' });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchContents();
  }, []);

  const handleOpenDialog = (content = null) => {
    if (content) {
      setEditingContent(content);
      setFormData({
        section_name: content.section_name,
        title: content.title,
        description: content.description || '',
        order: content.order || 0,
        image: null
      });
    } else {
      setEditingContent(null);
      setFormData({
        section_name: '',
        title: '',
        description: '',
        order: contents.length + 1,
        image: null
      });
    }
    setIsDialogOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const data = new FormData();
      data.append('section_name', formData.section_name);
      data.append('title', formData.title);
      data.append('description', formData.description);
      data.append('order', formData.order);
      if (formData.image) {
        data.append('image', formData.image);
      }

      if (editingContent) {
        await pb.collection('site_content').update(editingContent.id, data, { $autoCancel: false });
        await logEdit('site_content', editingContent.id, 'multiple', '...', '...');
        toast({ title: 'Content updated successfully' });
      } else {
        const record = await pb.collection('site_content').create(data, { $autoCancel: false });
        await logEdit('site_content', record.id, 'created', '', 'new record');
        toast({ title: 'Content created successfully' });
      }
      setIsDialogOpen(false);
      fetchContents();
    } catch (error) {
      toast({ title: 'Error saving content', description: error.message, variant: 'destructive' });
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this section?')) {
      try {
        await pb.collection('site_content').delete(id, { $autoCancel: false });
        await logEdit('site_content', id, 'deleted', 'record', '');
        toast({ title: 'Content deleted successfully' });
        fetchContents();
      } catch (error) {
        toast({ title: 'Error deleting content', description: error.message, variant: 'destructive' });
      }
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold tracking-tight">Site Content</h2>
        <Button onClick={() => handleOpenDialog()}>
          <Plus className="mr-2 h-4 w-4" /> Add Section
        </Button>
      </div>

      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Order</TableHead>
                <TableHead>Section</TableHead>
                <TableHead>Title</TableHead>
                <TableHead>Image</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {loading ? (
                <TableRow><TableCell colSpan={5} className="text-center py-8">Loading...</TableCell></TableRow>
              ) : contents.length === 0 ? (
                <TableRow><TableCell colSpan={5} className="text-center py-8 text-muted-foreground">No content sections found.</TableCell></TableRow>
              ) : (
                contents.map((item) => (
                  <TableRow key={item.id}>
                    <TableCell>{item.order}</TableCell>
                    <TableCell className="font-medium">{item.section_name}</TableCell>
                    <TableCell>{item.title}</TableCell>
                    <TableCell>
                      {item.image ? (
                        <img src={pb.files.getUrl(item, item.image)} alt={item.title} className="h-10 w-16 object-cover rounded" />
                      ) : (
                        <ImageIcon className="h-5 w-5 text-muted-foreground" />
                      )}
                    </TableCell>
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
        <DialogContent className="sm:max-w-[600px]">
          <DialogHeader>
            <DialogTitle>{editingContent ? 'Edit Section' : 'Add Section'}</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Section Name</label>
                <Input 
                  required 
                  value={formData.section_name} 
                  onChange={(e) => setFormData({...formData, section_name: e.target.value})}
                  placeholder="e.g., Hero, About"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Order</label>
                <Input 
                  type="number" 
                  required 
                  value={formData.order} 
                  onChange={(e) => setFormData({...formData, order: parseInt(e.target.value)})}
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Title</label>
              <Input 
                required 
                value={formData.title} 
                onChange={(e) => setFormData({...formData, title: e.target.value})}
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Description</label>
              <Textarea 
                rows={4}
                value={formData.description} 
                onChange={(e) => setFormData({...formData, description: e.target.value})}
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Image</label>
              <Input 
                type="file" 
                accept="image/*"
                onChange={(e) => setFormData({...formData, image: e.target.files[0]})}
              />
              {editingContent?.image && !formData.image && (
                <p className="text-xs text-muted-foreground mt-1">Current image will be kept if no new file is selected.</p>
              )}
            </div>
            <div className="flex justify-end pt-4">
              <Button type="submit">Save Changes</Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default AdminContentManager;