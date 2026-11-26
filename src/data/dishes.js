export const REGIONS = ['All', 'North', 'South', 'West', 'East', 'Northeast'];

export const DISHES = [
  {
    id: 'masala-dosa',
    name: 'Masala Dosa',
    region: 'South',
    state: 'Karnataka & Tamil Nadu',
    dietary: 'Vegan',
    spice: 'Medium',
    prepTime: '35 mins',
    shortDesc: 'Crisp fermented rice-lentil crepe folded around spiced potato masala.',
    story:
      'Born in the temple kitchens of Udupi, Masala Dosa pairs gut-friendly fermented batter with mustard-tempered potatoes, curry leaves, and roasted chana dal.',
    ingredients: ['Rice & Urad Dal Batter', 'Potatoes', 'Mustard Seeds', 'Curry Leaves', 'Turmeric'],
    pairing: 'Fresh Coconut Chutney & Tangy Drumstick Sambar'
  },
  {
    id: 'pav-bhaji',
    name: 'Mumbai Pav Bhaji',
    region: 'West',
    state: 'Maharashtra',
    dietary: 'Vegetarian',
    spice: 'Medium-Hot',
    prepTime: '40 mins',
    shortDesc: 'Velvety spiced vegetable mash griddled in butter with toasted soft pav.',
    story:
      'Invented in 1850s Bombay as a quick, nourishing late-night meal for textile mill workers, Pav Bhaji became Mumbai’s unmistakable street-food signature.',
    ingredients: ['Potatoes & Peas', 'Cauliflower', 'Kashmiri Chilli', 'Pav Bhaji Masala', 'Butter'],
    pairing: 'Chopped Red Onions, Lime Wedge & Roasted Green Chilli'
  },
  {
    id: 'hyderabadi-biryani',
    name: 'Hyderabadi Dum Biryani',
    region: 'South',
    state: 'Telangana',
    dietary: 'Non-Vegetarian',
    spice: 'Medium-Hot',
    prepTime: '75 mins',
    shortDesc: 'Fragrant saffron basmati rice slow-sealed over spiced marinated meat.',
    story:
      'A royal fusion of Deccani spices and Mughlai dum-pukht slow-cooking in a dough-sealed handi, locking in caramelized onions, mint, and rose water.',
    ingredients: ['Aged Basmati Rice', 'Saffron Milk', 'Fried Onions (Birista)', 'Mint', 'Garam Masala'],
    pairing: 'Mirchi Ka Salan & Roasted Cumin Raita'
  },
  {
    id: 'dhokla',
    name: 'Khaman Dhokla',
    region: 'West',
    state: 'Gujarat',
    dietary: 'Vegan',
    spice: 'Mild',
    prepTime: '25 mins',
    shortDesc: 'Airy steamed chickpea-flour cakes tempered with mustard and green chillies.',
    story:
      'A staple across Gujarati households and festive mornings, Khaman balances light savory steam with a sweet-tangy tempering.',
    ingredients: ['Besan (Gram Flour)', 'Mustard Seeds', 'Sesame', 'Curry Leaves', 'Fresh Coriander'],
    pairing: 'Mint-Coriander Chutney & Sweet Tamarind Dip'
  },
  {
    id: 'dal-baati-churma',
    name: 'Dal Baati Churma',
    region: 'North',
    state: 'Rajasthan',
    dietary: 'Vegetarian',
    spice: 'Medium',
    prepTime: '70 mins',
    shortDesc: 'Fire-baked wheat dumplings served with five-lentil dal and sweet jaggery churma.',
    story:
      'Crafted for desert journeys in Mewar, dense baked baatis stay fresh without water while ghee-soaked churma balances the spiced panchmel dal.',
    ingredients: ['Coarse Whole Wheat', 'Panchmel Lentils', 'Ghee', 'Jaggery', 'Cardamom'],
    pairing: 'Roasted Garlic Chutney & Spiced Buttermilk (Chaas)'
  },
  {
    id: 'rosogolla',
    name: 'Banglar Rosogolla',
    region: 'East',
    state: 'West Bengal & Odisha',
    dietary: 'Vegetarian',
    spice: 'Mild',
    prepTime: '45 mins',
    shortDesc: 'Spongy chhena cheese spheres simmered in fragrant light sugar syrup.',
    story:
      'Celebrated across eastern India’s festivals and sweet shops, chhena kneaded to silk perfection absorbs cardamom-kissed syrup without losing bounce.',
    ingredients: ['Fresh Chhena (Cottage Cheese)', 'Cane Sugar', 'Green Cardamom', 'Rose Water'],
    pairing: 'Served Chilled or Warm After Festive Meals'
  },
  {
    id: 'litti-chokha',
    name: 'Litti Chokha',
    region: 'East',
    state: 'Bihar & Jharkhand',
    dietary: 'Vegan',
    spice: 'Medium',
    prepTime: '50 mins',
    shortDesc: 'Roasted sattu-stuffed wheat spheres paired with smoky mashed eggplant and potato.',
    story:
      'Once carried by travellers and warriors across Magadha, roasted sattu (Bengal gram) delivers high protein alongside mustard-oil chokha.',
    ingredients: ['Whole Wheat', 'Roasted Sattu', 'Ajwain & Kalonji', 'Roasted Brinjal', 'Mustard Oil'],
    pairing: 'Smoky Tomato-Garlic Chokha & Coriander Chutney'
  },
  {
    id: 'thukpa',
    name: 'Himalayan Veg Thukpa',
    region: 'Northeast',
    state: 'Sikkim & Arunachal Pradesh',
    dietary: 'Vegan',
    spice: 'Mild-Medium',
    prepTime: '30 mins',
    shortDesc: 'Hearty hand-pulled noodle soup simmered with ginger, garlic, and mountain greens.',
    story:
      'A comforting Himalayan staple across Sikkim, Ladakh, and Arunachal Pradesh, built to warm high-altitude evenings with fresh aromatics.',
    ingredients: ['Wheat Noodles', 'Ginger & Garlic', 'Bok Choy', 'Carrots', 'Sichuan Pepper'],
    pairing: 'Roasted Chilli-Tomato Ezay Dip'
  },
  {
    id: 'rogan-josh',
    name: 'Kashmiri Rogan Josh',
    region: 'North',
    state: 'Jammu & Kashmir',
    dietary: 'Non-Vegetarian',
    spice: 'Medium',
    prepTime: '65 mins',
    shortDesc: 'Slow-braised aromatic curry colored naturally with Kashmiri red chillies and fennel.',
    story:
      'A jewel of the Wazwan feast, Rogan Josh gets its signature crimson hue from mild Kashmiri chillies and alkanet root, layered with dry ginger and fennel.',
    ingredients: ['Kashmiri Red Chilli', 'Fennel Powder', 'Dry Ginger', 'Black Cardamom', 'Yogurt'],
    pairing: 'Steamed Basmati Rice or Flaky Kashmiri Naan'
  }
];
