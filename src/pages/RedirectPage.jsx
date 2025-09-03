import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Card, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { useShortenedLinks } from '../hooks/useLocalStorage';
import { ExternalLink, ArrowLeft, AlertCircle, Loader2 } from 'lucide-react';

const RedirectPage = () => {
  const { shortCode } = useParams();
  const navigate = useNavigate();
  const { links, incrementClickCount } = useShortenedLinks();
  const [redirecting, setRedirecting] = useState(true);
  const [targetLink, setTargetLink] = useState(null);
  const [countdown, setCountdown] = useState(3);

  useEffect(() => {
    // Find the link by short code
    const foundLink = links.find(
      link => link.shortCode === shortCode
    );

    if (foundLink) {
      setTargetLink(foundLink);
      
      // Start countdown
      const countdownInterval = setInterval(() => {
        setCountdown(prev => {
          if (prev <= 1) {
            clearInterval(countdownInterval);
            incrementClickCount(foundLink.id);
            window.location.href = foundLink.originalUrl;
            return 0;
          }
          return prev - 1;
        });
      }, 1000);

      return () => clearInterval(countdownInterval);
    } else {
      setRedirecting(false);
    }
  }, [shortCode, links, incrementClickCount]);

  const handleDirectRedirect = () => {
    if (targetLink) {
      incrementClickCount(targetLink.id);
      window.location.href = targetLink.originalUrl;
    }
  };

  const handleBackHome = () => {
    navigate('/');
  };

  if (!targetLink && !redirecting) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 to-blue-50 p-4">
        <Card className="w-full max-w-md">
          <CardContent className="text-center py-12">
            <AlertCircle className="h-16 w-16 text-red-500 mx-auto mb-4" />
            <h1 className="text-2xl font-bold mb-2">Link não encontrado</h1>
            <p className="text-muted-foreground mb-6">
              O link curto "{shortCode}" não foi encontrado no seu histórico.
            </p>
            <Button onClick={handleBackHome} className="w-full">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Voltar ao início
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 to-blue-50 p-4">
      <Card className="w-full max-w-md">
        <CardContent className="text-center py-12">
          <Loader2 className="h-16 w-16 text-blue-600 mx-auto mb-4 animate-spin" />
          <h1 className="text-2xl font-bold mb-2">Redirecionando...</h1>
          <p className="text-muted-foreground mb-4">
            Você será redirecionado em {countdown} segundo{countdown !== 1 ? 's' : ''}
          </p>
          
          {targetLink && (
            <div className="space-y-4">
              <div className="bg-muted p-3 rounded-lg">
                <p className="text-xs text-muted-foreground mb-1">Destino:</p>
                <p className="text-sm font-mono break-all">
                  {targetLink.originalUrl}
                </p>
              </div>
              
              <div className="flex gap-2">
                <Button 
                  variant="outline" 
                  onClick={handleBackHome}
                  className="flex-1"
                >
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Cancelar
                </Button>
                <Button 
                  onClick={handleDirectRedirect}
                  className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
                >
                  <ExternalLink className="h-4 w-4 mr-2" />
                  Ir agora
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default RedirectPage;