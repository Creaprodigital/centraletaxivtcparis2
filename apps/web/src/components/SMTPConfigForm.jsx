import React, { useState, useEffect } from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { Server, Mail, Lock, Eye, EyeOff, Save, Activity, CheckCircle2, XCircle } from 'lucide-react';
import apiServerClient from '@/lib/apiServerClient.js';

const SMTPConfigForm = () => {
  const { toast } = useToast();
  const [showPassword, setShowPassword] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [isTesting, setIsTesting] = useState(false);
  const [status, setStatus] = useState('Not configured');

  const [formData, setFormData] = useState({
    host: '',
    port: '',
    username: '',
    password: '',
    fromEmail: '',
    destinationEmail: ''
  });

  // Load saved config from localStorage for UI persistence (backend uses in-memory)
  useEffect(() => {
    const savedConfig = localStorage.getItem('smtpConfig');
    if (savedConfig) {
      try {
        const parsed = JSON.parse(savedConfig);
        setFormData(parsed);
        setStatus('Configuration saved locally');
      } catch (e) {
        console.error('Failed to parse saved SMTP config');
      }
    }
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setIsSaving(true);

    try {
      const payload = {
        ...formData,
        port: parseInt(formData.port, 10)
      };

      const response = await apiServerClient.fetch('/smtp/config', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to save configuration');
      }

      // Save to localStorage for UI persistence across reloads
      localStorage.setItem('smtpConfig', JSON.stringify(formData));
      setStatus('Configuration saved and active');

      toast({
        title: "Configuration sauvegardée",
        description: "Les paramètres SMTP ont été mis à jour avec succès.",
      });
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Erreur de sauvegarde",
        description: error.message,
      });
    } finally {
      setIsSaving(false);
    }
  };

  const handleTest = async () => {
    setIsTesting(true);

    try {
      const payload = {
        ...formData,
        port: parseInt(formData.port, 10)
      };

      const response = await apiServerClient.fetch('/smtp/test', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Connection failed');
      }

      toast({
        title: "Test réussi",
        description: "La connexion au serveur SMTP a été établie avec succès.",
        className: "bg-green-50 border-green-200 text-green-900",
      });
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Échec du test",
        description: error.message || "Impossible de se connecter au serveur SMTP.",
      });
    } finally {
      setIsTesting(false);
    }
  };

  return (
    <Card className="border-slate-200 shadow-sm">
      <CardHeader className="border-b border-slate-100 bg-slate-50/50 pb-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Server className="w-5 h-5 text-blue-600" />
            <CardTitle className="text-xl">Configuration SMTP</CardTitle>
          </div>
          <div className="flex items-center gap-2 text-sm">
            {status.includes('saved') ? (
              <span className="flex items-center text-green-600 bg-green-50 px-2 py-1 rounded-md font-medium">
                <CheckCircle2 className="w-4 h-4 mr-1" /> Actif
              </span>
            ) : (
              <span className="flex items-center text-amber-600 bg-amber-50 px-2 py-1 rounded-md font-medium">
                <XCircle className="w-4 h-4 mr-1" /> Non configuré
              </span>
            )}
          </div>
        </div>
        <CardDescription>
          Configurez les paramètres du serveur d'envoi d'emails pour le formulaire de contact.
        </CardDescription>
      </CardHeader>
      
      <form onSubmit={handleSave}>
        <CardContent className="pt-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Server Settings */}
            <div className="space-y-4">
              <h3 className="text-sm font-semibold text-slate-900 uppercase tracking-wider">Serveur</h3>
              
              <div className="space-y-2">
                <Label htmlFor="host">Hôte SMTP</Label>
                <Input
                  id="host"
                  name="host"
                  placeholder="smtp.example.com"
                  value={formData.host}
                  onChange={handleChange}
                  required
                  className="bg-white text-slate-900"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="port">Port SMTP</Label>
                <Input
                  id="port"
                  name="port"
                  type="number"
                  placeholder="465"
                  value={formData.port}
                  onChange={handleChange}
                  required
                  className="bg-white text-slate-900"
                />
              </div>
            </div>

            {/* Authentication */}
            <div className="space-y-4">
              <h3 className="text-sm font-semibold text-slate-900 uppercase tracking-wider">Authentification</h3>
              
              <div className="space-y-2">
                <Label htmlFor="username">Nom d'utilisateur</Label>
                <Input
                  id="username"
                  name="username"
                  type="email"
                  placeholder="contact@example.com"
                  value={formData.username}
                  onChange={handleChange}
                  required
                  className="bg-white text-slate-900"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="password">Mot de passe</Label>
                <div className="relative">
                  <Input
                    id="password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="••••••••"
                    value={formData.password}
                    onChange={handleChange}
                    required
                    className="bg-white text-slate-900 pr-10"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-2.5 text-slate-400 hover:text-slate-600"
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>
            </div>

            {/* Email Routing */}
            <div className="space-y-4 md:col-span-2 pt-4 border-t border-slate-100">
              <h3 className="text-sm font-semibold text-slate-900 uppercase tracking-wider">Routage</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="fromEmail">Email d'expédition (From)</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
                    <Input
                      id="fromEmail"
                      name="fromEmail"
                      type="email"
                      placeholder="noreply@example.com"
                      value={formData.fromEmail}
                      onChange={handleChange}
                      required
                      className="pl-10 bg-white text-slate-900"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="destinationEmail">Email de réception (To)</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
                    <Input
                      id="destinationEmail"
                      name="destinationEmail"
                      type="email"
                      placeholder="admin@example.com"
                      value={formData.destinationEmail}
                      onChange={handleChange}
                      required
                      className="pl-10 bg-white text-slate-900"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
        
        <CardFooter className="bg-slate-50/50 border-t border-slate-100 py-4 flex flex-col sm:flex-row gap-3 justify-between">
          <div className="text-sm text-slate-500">
            Statut: <span className="font-medium text-slate-700">{status}</span>
          </div>
          <div className="flex gap-3 w-full sm:w-auto">
            <Button 
              type="button" 
              variant="outline"
              onClick={handleTest}
              disabled={isTesting || !formData.host || !formData.port}
              className="w-full sm:w-auto"
            >
              <Activity className="w-4 h-4 mr-2" />
              {isTesting ? 'Test en cours...' : 'Tester la connexion'}
            </Button>
            <Button 
              type="submit" 
              className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white"
              disabled={isSaving}
            >
              <Save className="w-4 h-4 mr-2" />
              {isSaving ? 'Sauvegarde...' : 'Sauvegarder'}
            </Button>
          </div>
        </CardFooter>
      </form>
    </Card>
  );
};

export default SMTPConfigForm;