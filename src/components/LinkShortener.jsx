import React, { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { useToast } from '../hooks/use-toast';
import { Link2, Sparkles } from 'lucide-react';
import { generateShortCode, isValidUrl } from '../mock';

const LinkShortener = ({ onLinkShortened }) => {
  const [originalUrl, setOriginalUrl] = useState('');
  const [customAlias, setCustomAlias] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!originalUrl.trim()) {
      toast({
        title: "Erro",
        description: "Por favor, insira uma URL válida.",
        variant: "destructive",
      });
      return;
    }

    if (!isValidUrl(originalUrl)) {
      toast({
        title: "URL Inválida",
        description: "Por favor, insira uma URL válida (ex: https://exemplo.com).",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);

    try {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1000));

      const shortCode = customAlias.trim() || generateShortCode();
      const shortUrl = `${window.location.origin}/s/${shortCode}`;

      const linkData = {
        originalUrl: originalUrl.trim(),
        shortCode,
        customAlias: customAlias.trim(),
        shortUrl,
      };

      onLinkShortened(linkData);

      toast({
        title: "Link encurtado com sucesso!",
        description: "Seu link foi adicionado ao histórico.",
      });

      // Reset form
      setOriginalUrl('');
      setCustomAlias('');
    } catch (error) {
      toast({
        title: "Erro",
        description: "Não foi possível encurtar o link. Tente novamente.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader className="text-center">
        <CardTitle className="flex items-center justify-center gap-2 text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
          <Link2 className="h-8 w-8 text-blue-600" />
          Encurtador de Links
        </CardTitle>
        <p className="text-muted-foreground">
          Transforme links longos em URLs curtas e organizadas
        </p>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="originalUrl">URL Original *</Label>
            <Input
              id="originalUrl"
              type="url"
              placeholder="https://exemplo.com/link-muito-longo"
              value={originalUrl}
              onChange={(e) => setOriginalUrl(e.target.value)}
              className="text-sm"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="customAlias" className="flex items-center gap-2">
              <Sparkles className="h-4 w-4" />
              Alias Personalizado (opcional)
            </Label>
            <Input
              id="customAlias"
              type="text"
              placeholder="meu-link-personalizado"
              value={customAlias}
              onChange={(e) => setCustomAlias(e.target.value)}
              className="text-sm"
            />
            <p className="text-xs text-muted-foreground">
              Se não informado, será gerado automaticamente
            </p>
          </div>

          <Button 
            type="submit" 
            className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 transition-all duration-300"
            disabled={isLoading}
          >
            {isLoading ? 'Encurtando...' : 'Encurtar Link'}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
};

export default LinkShortener;