import React, { useState, useEffect } from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Save, Settings } from 'lucide-react';
import pb from '@/lib/pocketbaseClient.js';

const SiteSettingsForm = () => {
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);
  const [isFetching, setIsFetching] = useState(true);
  const [configId, setConfigId] = useState(null);
  
  const [formData, setFormData] = useState({
    site_name: '',
    site_email: '',
    contact_form_recipient: '',
    auto_reply_message: ''
  });

  useEffect(() => {
    const fetchSettings = async () => {
      try {
        const records = await pb.collection('site_settings').getFullList({
          $autoCancel: false,
          sort: '-created',
        });
        
        if (records.length > 0) {
          const config = records[0];
          setConfigId(config.id);
          setFormData({
            site_name: config.site_name || '',
            site_email: config.site_email || '',
            contact_form_recipient: config.contact_form_recipient || '',
            auto_reply_message: config.auto_reply_message || ''
          });
        }
      } catch (error) {
        console.error('Error fetching site settings:', error);
      } finally {
        setIsFetching(false);
      }
    };

    fetchSettings();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      if (configId) {
        await pb.collection('site_settings').update(configId, formData, { $autoCancel: false });
      } else {
        const newRecord = await pb.collection('site_settings').create(formData, { $autoCancel: false });
        setConfigId(newRecord.id);
      }

      toast({
        title: "Paramètres sauvegardés",
        description: "Les paramètres du site ont été mis à jour avec succès.",
      });
    } catch (error) {
      console.error('Error saving site settings:', error);
      toast({
        variant: "destructive",
        title: "Erreur",
        description: "Impossible de sauvegarder les paramètres.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  if (isFetching) {
    return (
      <div className="flex justify-center py-12">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <Card className="border-border/50 shadow-sm">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Settings className="h-5 w-5 text-primary" />
          Paramètres Généraux
        </CardTitle>
        <CardDescription>
          Gérez les informations générales de votre site et les adresses de réception.
        </CardDescription>
      </CardHeader>
      <form onSubmit={handleSubmit}>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="site_name">Nom du site</Label>
              <Input
                id="site_name"
                name="site_name"
                placeholder="Centrale Taxi VTC Paris"
                value={formData.site_name}
                onChange={handleChange}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="site_email">Email principal du site</Label>
              <Input
                id="site_email"
                name="site_email"
                type="email"
                placeholder="contact@votredomaine.com"
                value={formData.site_email}
                onChange={handleChange}
              />
            </div>
            <div className="space-y-2 md:col-span-2">
              <Label htmlFor="contact_form_recipient">Email de réception des formulaires de contact</Label>
              <Input
                id="contact_form_recipient"
                name="contact_form_recipient"
                type="email"
                placeholder="reception@votredomaine.com"
                value={formData.contact_form_recipient}
                onChange={handleChange}
                className="max-w-md"
              />
              <p className="text-xs text-muted-foreground mt-1">
                C'est à cette adresse que seront envoyés les messages du formulaire de contact.
              </p>
            </div>
            <div className="space-y-2 md:col-span-2">
              <Label htmlFor="auto_reply_message">Message de réponse automatique (Optionnel)</Label>
              <Textarea
                id="auto_reply_message"
                name="auto_reply_message"
                placeholder="Merci pour votre message. Nous vous répondrons dans les plus brefs délais."
                value={formData.auto_reply_message}
                onChange={handleChange}
                rows={4}
                className="resize-none"
              />
            </div>
          </div>
        </CardContent>
        <CardFooter className="bg-muted/20 px-6 py-4 border-t flex justify-end">
          <Button type="submit" disabled={isLoading} className="gap-2">
            {isLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
            Enregistrer les paramètres
          </Button>
        </CardFooter>
      </form>
    </Card>
  );
};

export default SiteSettingsForm;