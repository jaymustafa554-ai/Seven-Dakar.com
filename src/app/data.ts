import { copy } from './components'

export const images = {
  meat: 'https://images.unsplash.com/photo-1558030006-450675393462?auto=format&fit=crop&w=1200&q=85',
  wagyu: 'https://images.unsplash.com/photo-1603048297172-c92544798d5a?auto=format&fit=crop&w=1200&q=85',
  cocktail: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=1200&q=85',
  chef: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=1200&q=85',
  room: 'https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=1400&q=85',
  bar: 'https://images.unsplash.com/photo-1572116469696-31de0f17cc34?auto=format&fit=crop&w=1200&q=85',
  terrace: 'https://images.unsplash.com/photo-1566737236500-c8ac43014a67?auto=format&fit=crop&w=1400&q=85',
  dinner: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1400&q=85',
  birthday: 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=1200&q=85',
  business: 'https://images.unsplash.com/photo-1507501336603-6e31db2be093?auto=format&fit=crop&w=1200&q=85',
  launch: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1200&q=85',
}

export const menuCategories = [
  {
    id: 'meats',
    label: copy('Viandes', 'Meats'),
    items: [
      ['Tomahawk', copy('Découpé en live à table, jus corsé au thym.', 'Carved live at your table, thyme jus.'), 'Signature · Live', images.meat],
      ['Wagyu persillé', copy('Une pièce rare, fondante, simplement grillée.', 'A rare, richly marbled cut, simply grilled.'), 'Premium', images.wagyu],
      ['Côte de bœuf maturée', copy('Maturée sur os, à partager selon arrivage.', 'Dry-aged on the bone, made for sharing.'), 'Premium', images.meat],
      ['Entrecôte au feu', copy('Grillée sur braises, beurre fumé maison.', 'Ember-grilled with house smoked butter.'), '', images.meat],
      ['Burger wagyu', copy('Cheddar affiné, oignons confits, pain brioché.', 'Aged cheddar, onion confit, brioche bun.'), 'Signature', images.wagyu],
      ['Brochettes fusion', copy('Bœuf mariné, épices d’Afrique de l’Ouest.', 'Marinated beef, West African spices.'), 'Local', images.chef],
    ],
  },
  {
    id: 'starters',
    label: copy('Entrées', 'Starters'),
    items: [
      ['Carpaccio de bœuf', copy('Truffe, parmesan et huile d’olive.', 'Truffle, parmesan and olive oil.'), 'Premium', images.wagyu],
      ['Tartare au couteau', copy('Préparé minute à votre table.', 'Prepared tableside to order.'), 'Live', images.meat],
      ['Burrata crémeuse', copy('Tomates confites, basilic et huile fumée.', 'Confit tomatoes, basil and smoked oil.'), '', images.dinner],
      ['Gambas grillées', copy('Flambées, beurre de gingembre et citron vert.', 'Flambéed, ginger butter and lime.'), 'Signature', images.chef],
    ],
  },
  {
    id: 'sides',
    label: copy('Accompagnements', 'Sides'),
    items: [
      ['Frites maison', copy('Double cuisson et sel fumé.', 'Double-cooked with smoked salt.'), '', images.dinner],
      ['Purée truffée', copy('Onctueuse, beurre noisette.', 'Silky with brown butter.'), 'Signature', images.dinner],
      ['Légumes grillés', copy('Du marché, cuits sur les braises.', 'Market vegetables cooked over embers.'), 'Local', images.chef],
      ['Mac & cheese', copy('Crémeux, gratiné minute.', 'Creamy, gratinated to order.'), '', images.dinner],
    ],
  },
  {
    id: 'cocktails',
    label: copy('Cocktails', 'Cocktails'),
    items: [
      ['Seven Signature', copy('Whisky, bissap, agrumes et fumée.', 'Whisky, hibiscus, citrus and smoke.'), 'Signature', images.cocktail],
      ['Bissap Spritz', copy('Bissap infusé, bulles et orange amère.', 'Infused hibiscus, bubbles and bitter orange.'), 'Local', images.cocktail],
      ['Gingembre Mule', copy('Vodka, gingembre frais, citron vert.', 'Vodka, fresh ginger and lime.'), '', images.bar],
      ['Mocktails', copy('Créations sans alcool selon votre humeur.', 'Alcohol-free creations to match your mood.'), '', images.cocktail],
    ],
  },
  {
    id: 'desserts',
    label: copy('Desserts', 'Desserts'),
    items: [
      ['Fondant chocolat', copy('Cœur coulant, glace vanille fumée.', 'Molten centre, smoked vanilla ice cream.'), 'Signature', images.dinner],
      ['Tiramisu', copy('Café du Sénégal et mascarpone léger.', 'Senegalese coffee and light mascarpone.'), 'Local', images.dinner],
      ['Fruits frais', copy('Assiette de saison, sirop de menthe.', 'Seasonal selection, mint syrup.'), '', images.dinner],
    ],
  },
]
