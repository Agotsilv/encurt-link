import React from 'react';
import LinkShortener from '../components/LinkShortener';
import LinkHistory from '../components/LinkHistory';
import { useShortenedLinks } from '../hooks/useLocalStorage';

const HomePage = () => {
  const { links, addLink, incrementClickCount, deleteLink, clearHistory } = useShortenedLinks();

  const handleLinkShortened = (linkData) => {
    addLink(linkData);
  };

  return (
    <div className="container mx-auto px-4 py-8 space-y-8">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-blue-600 via-purple-600 to-teal-600 bg-clip-text text-transparent">
          Encurtador de Links
        </h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Simplifique seus links longos em URLs curtas e elegantes. 
          Todo o histórico fica salvo no seu navegador, sem necessidade de cadastro.
        </p>
      </div>

      <LinkShortener onLinkShortened={handleLinkShortened} />
      
      <LinkHistory 
        links={links}
        onDeleteLink={deleteLink}
        onClearHistory={clearHistory}
        onIncrementClick={incrementClickCount}
      />
    </div>
  );
};

export default HomePage;