import React from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { useToast } from '../hooks/use-toast';
import { 
  Copy, 
  ExternalLink, 
  Trash2, 
  Calendar, 
  BarChart3,
  History,
  AlertCircle
} from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import { ptBR } from 'date-fns/locale';

const LinkHistory = ({ links, onDeleteLink, onClearHistory, onIncrementClick }) => {
  const { toast } = useToast();

  const copyToClipboard = async (text) => {
    try {
      await navigator.clipboard.writeText(text);
      toast({
        title: "Copiado!",
        description: "Link copiado para a área de transferência.",
      });
    } catch (error) {
      toast({
        title: "Erro ao copiar",
        description: "Não foi possível copiar o link.",
        variant: "destructive",
      });
    }
  };

  const handleLinkClick = (link) => {
    onIncrementClick(link.id);
    window.open(link.originalUrl, '_blank');
  };

  const formatDate = (dateString) => {
    return formatDistanceToNow(new Date(dateString), {
      addSuffix: true,
      locale: ptBR
    });
  };

  if (links.length === 0) {
    return (
      <Card className="w-full max-w-2xl mx-auto">
        <CardContent className="text-center py-12">
          <History className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-semibold mb-2">Nenhum link ainda</h3>
          <p className="text-muted-foreground">
            Encurte seu primeiro link para ver o histórico aqui
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <History className="h-5 w-5" />
            Histórico de Links
          </CardTitle>
          <Button 
            variant="outline" 
            size="sm"
            onClick={onClearHistory}
            className="text-destructive hover:text-destructive"
          >
            <Trash2 className="h-4 w-4 mr-2" />
            Limpar Histórico
          </Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {links.map((link) => (
          <div 
            key={link.id} 
            className="border rounded-lg p-4 space-y-3 hover:bg-accent/50 transition-colors duration-200"
          >
            {/* URL Original */}
            <div className="space-y-1">
              <p className="text-xs text-muted-foreground">URL Original</p>
              <p className="text-sm font-mono bg-muted p-2 rounded break-all">
                {link.originalUrl}
              </p>
            </div>

            {/* URL Encurtada */}
            <div className="space-y-1">
              <p className="text-xs text-muted-foreground">Link Encurtado</p>
              <div className="flex items-center gap-2">
                <p className="text-sm font-mono bg-blue-50 text-blue-700 p-2 rounded flex-1 break-all">
                  {link.shortUrl}
                </p>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => copyToClipboard(link.shortUrl)}
                  className="flex-shrink-0"
                >
                  <Copy className="h-4 w-4" />
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => handleLinkClick(link)}
                  className="flex-shrink-0"
                >
                  <ExternalLink className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {/* Informações */}
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <div className="flex items-center gap-4">
                {link.customAlias && (
                  <Badge variant="secondary" className="text-xs">
                    Personalizado
                  </Badge>
                )}
                <div className="flex items-center gap-1">
                  <BarChart3 className="h-3 w-3" />
                  {link.clickCount} cliques
                </div>
                <div className="flex items-center gap-1">
                  <Calendar className="h-3 w-3" />
                  {formatDate(link.createdAt)}
                </div>
              </div>
              <Button
                size="sm"
                variant="ghost"
                onClick={() => onDeleteLink(link.id)}
                className="text-destructive hover:text-destructive p-1 h-auto"
              >
                <Trash2 className="h-3 w-3" />
              </Button>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
};

export default LinkHistory;