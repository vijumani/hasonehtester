const profiles = [
  {
    "top": "Apple, cinnamon, lavender, bergamot",
    "heart": "Orange blossom, lily of the valley",
    "base": "Vanilla, tonka bean, amber, patchouli",
    "trail": "Strong",
    "copy": "Crisp apple takes on the warmth of cinnamon. Lavender gives the fruit a cooler edge before vanilla and tonka soften the finish.",
    "url": "https://www.fragrantica.com/perfume/Afnan/9pm-65414.html"
  },
  {
    "top": "Lychee, rhubarb, bergamot, nutmeg",
    "heart": "Turkish rose, peony, musk, petalia",
    "base": "Vanilla, cashmeran, incense, cedar, vetiver",
    "trail": "Soft, according to the brand",
    "copy": "Tart rhubarb cuts through juicy lychee. A full rose and peony heart gives way to vanilla, with a trace of incense behind the sweetness.",
    "url": "https://amazingcreationperfumes.com/products/ameerat-dubai-edp-for-women-100ml"
  },
  {
    "top": "Mint, ice accord, thyme",
    "heart": "Mint tea, blue sage, rosemary, blackcurrant",
    "base": "Patchouli, ambroxan, vervain",
    "trail": "Insufficient wearer reports",
    "copy": "The cooling effect of mint carries into a herbal tea accord. Rosemary and sage bring out its green side, while patchouli gives the finish a dry edge.",
    "url": "https://amazingcreationperfumes.com/products/ice-blaze-perfume-for-men-edp-100ml"
  },
  {
    "top": "Orange, bergamot, grapefruit, peach",
    "heart": "Rose, jasmine, geranium, lychee",
    "base": "Patchouli, musk, vanilla, vetiver",
    "trail": "Moderate to strong",
    "copy": "Grapefruit sharpens the sweetness of peach and lychee. Rose comes forward as the citrus fades, framed by earthy patchouli.",
    "url": "https://www.fragrantica.com/perfume/Armaf/Club-de-Nuit-27655.html"
  },
  {
    "top": "Bergamot, pink pepper, orange blossom, jasmine",
    "heart": "Lavender, elemi, geranium, vetiver, saffron, marigold",
    "base": "Ambroxan, amber, cedar, patchouli, labdanum",
    "trail": "Strong",
    "copy": "Pink pepper lends a sparkle to bergamot. The floral opening turns drier as lavender, vetiver and cedar emerge.",
    "url": "https://www.fragrantica.com/perfume/Armaf/Club-De-Nuit-Urban-Elixir-77860.html"
  },
  {
    "top": "Citrus, bergamot",
    "heart": "White musk, aloe vera",
    "base": "Jasmine, musk, woods, oud",
    "trail": "Moderate",
    "copy": "A bright citrus opening settles into cool aloe and white musk. Jasmine gives the woody finish a soft floral sweetness.",
    "url": "https://www.fragrantica.com/perfume/Asdaaf/Ameerat-Al-Arab-81376.html"
  },
  {
    "top": "Black pepper, bay leaf, bergamot",
    "heart": "Rum, woods, cinnamon, clary sage, geranium",
    "base": "Incense, leather, benzoin, cedar, patchouli",
    "trail": "Strong",
    "copy": "A dark rum accord runs through pepper and cinnamon. The sweetness recedes as leather and smoky incense come through.",
    "url": "https://www.fragrantica.com/perfume/Bentley/Bentley-for-Men-Intense-17666.html"
  },
  {
    "top": "Bergamot, pepper",
    "heart": "Sichuan pepper, lavender, pink pepper, vetiver, patchouli, geranium, elemi",
    "base": "Ambroxan, cedar, labdanum",
    "trail": "Moderate to strong",
    "copy": "A sharp twist of bergamot meets a lively pepper accord. Lavender cools the opening before the woody, mineral character of ambroxan settles in.",
    "url": "https://www.fragrantica.com/perfume/Dior/Sauvage-2015-31861.html"
  },
  {
    "top": "Bergamot, mandarin",
    "heart": "Jasmine, Grasse rose, peach, cassis",
    "base": "White musk, sandalwood, cedar, patchouli, benzoin",
    "trail": "Soft to moderate",
    "copy": "Mandarin and peach brighten a bouquet of rose and jasmine. White musk smooths the flowers into a creamy sandalwood finish.",
    "url": "https://www.fragrantica.com/perfume/Dior/Joy-by-Dior-51285.html"
  },
  {
    "top": "Mango, lemon, ginger, rhubarb",
    "heart": "Pink pepper, jasmine, violet, praline",
    "base": "Tonka bean, cedar, ambergris, moss",
    "trail": "Moderate to strong",
    "copy": "Ripe mango is the first impression, with ginger and rhubarb keeping it tart. Praline sweetens the heart before cedar and moss take over.",
    "url": "https://www.fragrantica.com/perfume/French-Avenue/Vulcan-Feu-105520.html"
  },
  {
    "top": "Lavender, mandarin, bergamot",
    "heart": "Tahitian vanilla, Madagascar vanilla, iris, jasmine sambac, rose",
    "base": "Coumarin, patchouli, liquorice, benzoin, sandalwood, white musk",
    "trail": "Moderate to strong",
    "copy": "Cool lavender sets off two varieties of vanilla. Powdery iris and a hint of liquorice give the sweetness a darker edge.",
    "url": "https://www.fragrantica.com/perfume/Guerlain/Mon-Guerlain-Eau-de-Parfum-Intense-55997.html"
  },
  {
    "top": "Black pepper, tobacco, pineapple",
    "heart": "Patchouli, coffee, iris",
    "base": "Vanilla, amber, dry woods, benzoin, labdanum",
    "trail": "Strong",
    "copy": "Black pepper and tobacco surround a brief flash of pineapple. Coffee deepens the middle, then vanilla and warm resins round off the edges.",
    "url": "https://www.fragrantica.com/perfume/Lattafa-Perfumes/Asad-72821.html"
  },
  {
    "top": "Saffron, nutmeg, lavender",
    "heart": "Oud, patchouli",
    "base": "Oud, patchouli, musk",
    "trail": "Strong",
    "copy": "Saffron and nutmeg introduce a dense oud accord. Earthy patchouli stays present as the spices fade and musk softens the woods.",
    "url": "https://www.fragrantica.com/perfume/Lattafa-Perfumes/Bade-e-Al-Oud-Oud-for-Glory-64948.html"
  },
  {
    "top": "Cinnamon, nutmeg, bergamot",
    "heart": "Dates, praline, tuberose, mahonial",
    "base": "Vanilla, tonka bean, amberwood, myrrh, benzoin, akigalawood",
    "trail": "Varies from subtle to strong",
    "copy": "Cinnamon and nutmeg give the opening a baked warmth. Dates and praline make the heart rich and sweet, with myrrh and vanilla lingering underneath.",
    "url": "https://www.fragrantica.com/perfume/Lattafa-Perfumes/Khamrah-75805.html"
  },
  {
    "top": "Cinnamon, cardamom, ginger",
    "heart": "Praline, candied fruit, white flowers",
    "base": "Vanilla, coffee, tonka bean, benzoin, musk",
    "trail": "Strong",
    "copy": "Cardamom and ginger lead into candied fruit and praline. A roasted coffee note emerges later, balancing the vanilla with a touch of bitterness.",
    "url": "https://www.fragrantica.com/perfume/Lattafa-Perfumes/Khamrah-Qahwa-88175.html"
  },
  {
    "top": "Orchid, heliotrope, tangerine",
    "heart": "Gourmand accord, tropical fruit",
    "base": "Vanilla, musk, sandalwood",
    "trail": "Moderate",
    "copy": "Tangerine brightens the powdery softness of heliotrope. Tropical fruit blends into a creamy vanilla and sandalwood finish.",
    "url": "https://www.fragrantica.com/perfume/Lattafa-Perfumes/Yara-76880.html"
  },
  {
    "top": "Bergamot, pink pepper, clary sage",
    "heart": "Vetiver, leather",
    "base": "Ambroxan, akigalawood, patchouli, cacao",
    "trail": "Moderate",
    "copy": "Bergamot and clary sage give the opening a brisk, green feel. Dry vetiver meets leather, with a faint cocoa note in the woods.",
    "url": "https://www.fragrantica.com/perfume/Montblanc/Explorer-52002.html"
  },
  {
    "top": "Pineapple, bergamot, pink pepper",
    "heart": "Lime, orange blossom, jasmine",
    "base": "Vetiver, patchouli, cedar",
    "trail": "Soft to moderate",
    "copy": "Pineapple and lime give this scent a tart, juicy opening. Orange blossom bridges the fruit and the dry grain of cedar and vetiver.",
    "url": "https://www.fragrantica.com/perfume/Nishane/Hacivat-X-80462.html"
  },
  {
    "top": "Cardamom, elemi, Sichuan pepper, bergamot, lemon",
    "heart": "Patchouli, cumin, coriander, anise, saffron, wormwood, orange blossom, geranium, rose",
    "base": "Frankincense, vanilla, amber, benzoin, opoponax, oud, labdanum, birch, musk, ambergris, maltol",
    "trail": "Strong",
    "copy": "Citrus peel and cardamom lead into a complex mix of spice and rose. A thread of frankincense runs through the sweeter amber base.",
    "url": "https://www.fragrantica.com/perfume/Rayhaan/Terra-118549.html"
  },
  {
    "top": "Bourbon vanilla, amber",
    "heart": "Jasmine",
    "base": "Benzoin",
    "trail": "Moderate",
    "copy": "Vanilla appears from the first spray, warmed by amber. Jasmine brings a luminous floral contrast before the resinous sweetness of benzoin settles in.",
    "url": "https://www.fragrantica.com/perfume/Valentino/Valentino-Donna-Born-In-Roma-Intense-78739.html"
  },
  {
    "top": "Black pepper, pimento, grapefruit",
    "heart": "Lavender, saffron, cinnamon, cumin",
    "base": "Tobacco, bourbon vanilla, labdanum, woody amber",
    "trail": "Moderate in some wearer reports",
    "copy": "Pepper and cinnamon give the opening a dry heat. Lavender cuts through it, followed by tobacco softened with bourbon vanilla.",
    "url": "https://www.fragrantica.com/perfume/Viktor-Rolf/Spicebomb-Extreme-30499.html"
  },
  {
    "top": "Lavender, bergamot, lemon",
    "heart": "Honey, cinnamon, cashmeran, jasmine sambac",
    "base": "Tobacco leaf, vanilla, tonka bean",
    "trail": "Strong",
    "copy": "Lavender and lemon lift a rich honey accord. As the citrus fades, cinnamon draws the sweetness into tobacco leaf and tonka.",
    "url": "https://www.fragrantica.com/perfume/Xerjoff/XJ-1861-Naxos-30529.html"
  }
];
