import React, { useState, useEffect } from 'react';
import pb from '@/lib/pocketbaseClient';
import { logEdit } from '@/lib/auditLogger';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Checkbox } from '@/components/ui/checkbox';
import { useToast } from '@/hooks/use-toast';
import { Pencil, Trash2, Plus, Star, CheckCircle2 } from 'lucide-react';

const AdminReviewManager = () => {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingReview, setEditingReview] = useState(null);
  const { toast } = useToast();

  const [formData, setFormData] = useState({
    author: '',
    rating: 5,
    text: '',
    verified: true,
    image: null
  });

  const fetchReviews = async () => {
    try {
      const records = await pb.collection('reviews').getFullList({
        sort: '-created',
        $autoCancel: false
      });
      setReviews(records);
    } catch (error) {
      toast({ title: 'Error fetching reviews', description: error.message, variant: 'destructive' });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReviews();
  }, []);

  const handleOpenDialog = (review = null) => {
    if (review) {
      setEditingReview(review);
      setFormData({
        author: review.author,
        rating: review.rating,
        text: review.text,
        verified: review.verified,
        image: null
      });
    } else {
      setEditingReview(null);
      setFormData({
        author: '',
        rating: 5,
        text: '',
        verified: true,
        image: null
      });
    }
    setIsDialogOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const data = new FormData();
      data.append('author', formData.author);
      data.append('rating', formData.rating);
      data.append('text', formData.text);
      data.append('verified', formData.verified);
      if (formData.image) {
        data.append('image', formData.image);
      }

      if (editingReview) {
        await pb.collection('reviews').update(editingReview.id, data, { $autoCancel: false });
        await logEdit('reviews', editingReview.id, 'multiple', '...', '...');
        toast({ title: 'Review updated successfully' });
      } else {
        const record = await pb.collection('reviews').create(data, { $autoCancel: false });
        await logEdit('reviews', record.id, 'created', '', 'new record');
        toast({ title: 'Review created successfully' });
      }
      setIsDialogOpen(false);
      fetchReviews();
    } catch (error) {
      toast({ title: 'Error saving review', description: error.message, variant: 'destructive' });
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this review?')) {
      try {
        await pb.collection('reviews').delete(id, { $autoCancel: false });
        await logEdit('reviews', id, 'deleted', 'record', '');
        toast({ title: 'Review deleted successfully' });
        fetchReviews();
      } catch (error) {
        toast({ title: 'Error deleting review', description: error.message, variant: 'destructive' });
      }
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold tracking-tight">Customer Reviews</h2>
        <Button onClick={() => handleOpenDialog()}>
          <Plus className="mr-2 h-4 w-4" /> Add Review
        </Button>
      </div>

      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Author</TableHead>
                <TableHead>Rating</TableHead>
                <TableHead>Review</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {loading ? (
                <TableRow><TableCell colSpan={5} className="text-center py-8">Loading...</TableCell></TableRow>
              ) : reviews.length === 0 ? (
                <TableRow><TableCell colSpan={5} className="text-center py-8 text-muted-foreground">No reviews found.</TableCell></TableRow>
              ) : (
                reviews.map((review) => (
                  <TableRow key={review.id}>
                    <TableCell className="font-medium">{review.author}</TableCell>
                    <TableCell>
                      <div className="flex text-yellow-500">
                        {[...Array(review.rating)].map((_, i) => (
                          <Star key={i} className="w-4 h-4 fill-current" />
                        ))}
                      </div>
                    </TableCell>
                    <TableCell className="max-w-[300px] truncate">{review.text}</TableCell>
                    <TableCell>
                      {review.verified ? (
                        <span className="inline-flex items-center text-xs text-green-600 bg-green-100 px-2 py-1 rounded-full">
                          <CheckCircle2 className="w-3 h-3 mr-1" /> Verified
                        </span>
                      ) : (
                        <span className="inline-flex items-center text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded-full">
                          Unverified
                        </span>
                      )}
                    </TableCell>
                    <TableCell className="text-right">
                      <Button variant="ghost" size="icon" onClick={() => handleOpenDialog(review)}>
                        <Pencil className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="icon" className="text-destructive" onClick={() => handleDelete(review.id)}>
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
            <DialogTitle>{editingReview ? 'Edit Review' : 'Add Review'}</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Author Name</label>
                <Input 
                  required 
                  value={formData.author} 
                  onChange={(e) => setFormData({...formData, author: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Rating (1-5)</label>
                <Input 
                  type="number" 
                  required 
                  min="1" max="5"
                  value={formData.rating} 
                  onChange={(e) => setFormData({...formData, rating: parseInt(e.target.value)})}
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Review Text</label>
              <Textarea 
                required
                rows={4}
                value={formData.text} 
                onChange={(e) => setFormData({...formData, text: e.target.value})}
              />
            </div>
            <div className="flex items-center space-x-2">
              <Checkbox 
                id="verified" 
                checked={formData.verified}
                onCheckedChange={(checked) => setFormData({...formData, verified: checked})}
              />
              <label htmlFor="verified" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                Verified Customer
              </label>
            </div>
            <div className="flex justify-end pt-4">
              <Button type="submit">Save Review</Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default AdminReviewManager;