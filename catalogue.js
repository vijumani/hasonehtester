const perfumes = [
  {
    "id": 13,
    "brand": "Lattafa",
    "name": "Khamrah",
    "gender": "Unisex",
    "family": [
      "Gourmand",
      "Spicy",
      "Amber"
    ],
    "notes": "Cinnamon, Dates, Praline, Vanilla",
    "ml": 100,
    "type": "Eau de Parfum",
    "price": 93.15
  },
  {
    "id": 7,
    "brand": "Dior",
    "name": "Sauvage",
    "gender": "Men",
    "family": [
      "Fresh",
      "Woody"
    ],
    "notes": "Bergamot, Pepper, Ambroxan",
    "ml": 60,
    "type": "Eau de Toilette",
    "price": 500.0
  },
  {
    "id": 15,
    "brand": "Lattafa",
    "name": "Yara",
    "gender": "Women",
    "family": [
      "Gourmand",
      "Floral"
    ],
    "notes": "Orchid, Tangerine, Vanilla, Musk",
    "ml": 100,
    "type": "Eau de Parfum",
    "price": 87.5
  },
  {
    "id": 21,
    "brand": "Xerjoff",
    "name": "1861 Naxos",
    "gender": "Unisex",
    "family": [
      "Spicy",
      "Amber"
    ],
    "notes": "Bergamot, Honey, Cinnamon, Tobacco",
    "ml": 100,
    "type": "Eau de Parfum",
    "price": 581.25
  },
  {
    "id": 19,
    "brand": "Valentino",
    "name": "Donna Born in Roma Intense",
    "gender": "Women",
    "family": [
      "Floral",
      "Amber"
    ],
    "notes": "Vanilla, Amber, Jasmine, Benzoin",
    "ml": 100,
    "type": "Eau de Parfum Intense",
    "price": 457.0
  },
  {
    "id": 16,
    "brand": "Montblanc",
    "name": "Explorer",
    "gender": "Men",
    "family": [
      "Woody",
      "Fresh"
    ],
    "notes": "Bergamot, Pink pepper, Vetiver, Patchouli",
    "ml": 100,
    "type": "Eau de Parfum",
    "price": 203.55
  },
  {
    "id": 9,
    "brand": "French Avenue",
    "name": "Vulcan Feu",
    "gender": "Unisex",
    "family": [
      "Fresh"
    ],
    "notes": "Mango, Lemon, Ginger, Rhubarb",
    "ml": 100,
    "type": "Eau de Parfum",
    "price": 118.0
  },
  {
    "id": 12,
    "brand": "Lattafa",
    "name": "Bade’e Al Oud – Oud for Glory",
    "gender": "Unisex",
    "family": [
      "Woody",
      "Spicy"
    ],
    "notes": "Saffron, Lavender, Nutmeg, Oud",
    "ml": 100,
    "type": "Eau de Parfum",
    "price": 93.75
  },
  {
    "id": 8,
    "brand": "Dior",
    "name": "Joy",
    "gender": "Women",
    "family": [
      "Floral",
      "Fresh"
    ],
    "notes": "Mandarin, Bergamot, Rose, Jasmine",
    "ml": 90,
    "type": "Eau de Parfum",
    "price": 768.0
  },
  {
    "id": 0,
    "brand": "Afnan",
    "name": "9 PM",
    "gender": "Men",
    "family": [
      "Amber",
      "Gourmand"
    ],
    "notes": "Apple, Cinnamon, Vanilla, Tonka bean",
    "ml": 100,
    "type": "Eau de Parfum",
    "price": 86.49
  },
  {
    "id": 1,
    "brand": "Amazing Creation",
    "name": "Ameerat Dubai",
    "gender": "Women",
    "family": [
      "Floral"
    ],
    "notes": "Lychee, Rose, Peony, Musk",
    "ml": 100,
    "type": "Eau de Parfum",
    "price": 120.0
  },
  {
    "id": 17,
    "brand": "Nishane",
    "name": "Hacivat X",
    "gender": "Unisex",
    "family": [
      "Fresh",
      "Woody"
    ],
    "notes": "Pineapple, Bergamot, Lime, Cedarwood",
    "ml": 100,
    "type": "Extrait de Parfum",
    "price": 788.0
  },
  {
    "id": 14,
    "brand": "Lattafa",
    "name": "Khamrah Qahwa",
    "gender": "Unisex",
    "family": [
      "Gourmand",
      "Spicy"
    ],
    "notes": "Cardamom, Praline, Coffee, Vanilla",
    "ml": 100,
    "type": "Eau de Parfum",
    "price": 112.5
  },
  {
    "id": 3,
    "brand": "Armaf",
    "name": "Club de Nuit",
    "gender": "Women",
    "family": [
      "Floral",
      "Fresh"
    ],
    "notes": "Grapefruit, Peach, Rose, Jasmine",
    "ml": 105,
    "type": "Eau de Parfum",
    "price": 91.0
  },
  {
    "id": 20,
    "brand": "Viktor & Rolf",
    "name": "Spicebomb Extreme",
    "gender": "Men",
    "family": [
      "Spicy",
      "Amber"
    ],
    "notes": "Lavender, Black pepper, Tobacco, Vanilla",
    "ml": 90,
    "type": "Eau de Parfum",
    "price": 209.0
  },
  {
    "id": 2,
    "brand": "Amazing Creation",
    "name": "Ice Blaze",
    "gender": "Men",
    "family": [
      "Fresh"
    ],
    "notes": "Mint, Blue sage, Patchouli, Ambroxan",
    "ml": 100,
    "type": "Eau de Parfum",
    "price": 75.0
  },
  {
    "id": 10,
    "brand": "Guerlain",
    "name": "Mon Guerlain Intense",
    "gender": "Women",
    "family": [
      "Amber",
      "Floral"
    ],
    "notes": "Lavender, Vanilla, Iris, Sandalwood",
    "ml": 100,
    "type": "Eau de Parfum Intense",
    "price": 463.0
  },
  {
    "id": 11,
    "brand": "Lattafa",
    "name": "Asad",
    "gender": "Unisex",
    "family": [
      "Spicy",
      "Amber"
    ],
    "notes": "Black pepper, Pineapple, Tobacco, Coffee",
    "ml": 100,
    "type": "Eau de Parfum",
    "price": 87.5
  },
  {
    "id": 4,
    "brand": "Armaf",
    "name": "Club de Nuit Urban Elixir",
    "gender": "Men",
    "family": [
      "Fresh",
      "Woody"
    ],
    "notes": "Bergamot, Pink pepper, Lavender, Vetiver",
    "ml": 105,
    "type": "Eau de Parfum",
    "price": 116.0
  },
  {
    "id": 5,
    "brand": "Asdaaf",
    "name": "Ameerat Al Arab",
    "gender": "Women",
    "family": [
      "Floral",
      "Woody"
    ],
    "notes": "Jasmine, Woods, Musk, Oud",
    "ml": 100,
    "type": "Eau de Parfum",
    "price": 48.5
  },
  {
    "id": 6,
    "brand": "Bentley",
    "name": "For Men Intense",
    "gender": "Men",
    "family": [
      "Spicy",
      "Woody"
    ],
    "notes": "Black pepper, Cinnamon, Leather, Cedar",
    "ml": 100,
    "type": "Eau de Parfum",
    "price": 98.0
  },
  {
    "id": 18,
    "brand": "Rayhaan",
    "name": "Terra",
    "gender": "Unisex",
    "family": [
      "Amber",
      "Spicy"
    ],
    "notes": "Citrus, Spices, Woods, Amber",
    "ml": 100,
    "type": "Eau de Parfum",
    "price": 119.0
  }
];
