```markdown
# RestaurantDigitalMenu Component

## Descrizione
Componente React per menu digitali interattivi con filtri e visualizzazione dinamica.

## Installazione
1. Copia i file `RestaurantDigitalMenu.jsx` e `RestaurantDigitalMenu.css`
2. Installa le dipendenze: `npm install react`

## Utilizzo
```jsx
import RestaurantDigitalMenu from './RestaurantDigitalMenu';

function App() {
  const menuData = {
    // Struttura dati del ristorante
    brand: "Trattoria da Nonna Rosa",
    // ... altri dettagli
  };

  return <RestaurantDigitalMenu menuData={menuData} />;
}
```

## Caratteristiche
- Filtro per categoria
- Ricerca nel menu
- Responsive design
- Visualizzazione prezzi
```

## Esempio di Utilizzo

Per utilizzare il componente, basterà passare un oggetto `menuData` con la struttura JSON del ristorante. Il componente gestirà automaticamente:
- Visualizzazione delle categorie
- Filtro per categoria
- Ricerca nel menu
- Responsive layout