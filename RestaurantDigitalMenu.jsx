```jsx
import React, { useState } from 'react';
import './RestaurantDigitalMenu.css';

const RestaurantDigitalMenu = ({ menuData }) => {
  const [selectedCategory, setSelectedCategory] = useState('antipasti');
  const [searchTerm, setSearchTerm] = useState('');

  const categories = Object.keys(menuData.menu);

  const filteredItems = menuData.menu[selectedCategory].filter(item => 
    item.nome.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="restaurant-digital-menu">
      <header className="menu-header">
        <h1>{menuData.brand}</h1>
        <p>Orari: {menuData.orari.pranzo} | {menuData.orari.cena}</p>
      </header>

      <div className="menu-controls">
        <input 
          type="text" 
          placeholder="Cerca nel menu..." 
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />

        <div className="category-tabs">
          {categories.map(category => (
            <button 
              key={category}
              className={selectedCategory === category ? 'active' : ''}
              onClick={() => setSelectedCategory(category)}
            >
              {category.replace('_', ' ')}
            </button>
          ))}
        </div>
      </div>

      <div className="menu-items">
        {filteredItems.map((item, index) => (
          <div key={index} className="menu-item">
            <span className="item-name">{item.nome}</span>
            <span className="item-price">€{item.prezzo.toFixed(2)}</span>
          </div>
        ))}
      </div>

      <footer className="menu-footer">
        <p>Prenota al: {menuData.contatti.telefono}</p>
        <p>{menuData.contatti.indirizzo}</p>
      </footer>
    </div>
  );
};

export default RestaurantDigitalMenu;
```