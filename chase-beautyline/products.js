/* Catalogue data for Chase Beautyline & Cosmetics.
   Swap products here only. Each product: id, n (name), p (price UGX), c (category id), i (image file in images/p/ without .webp),
   t (needs tags: tone, dry, hairneed, scentneed, inside), s (size/extra line), d (description).
   Current content = the seller's real Jiji listings (names, sizes, prices) with sample stock photos. */
window.CHASE = (function () {
  var CATS = [
    { id: "face", name: "Face Care", img: "serum" },
    { id: "lotions", name: "Lotions & Oils", img: "eucerin" },
    { id: "bath", name: "Bath & Body", img: "shower-gel" },
    { id: "hair", name: "Hair", img: "hair-food" },
    { id: "scent", name: "Makeup & Fragrance", img: "lipstick" },
    { id: "within", name: "Beauty from Within", img: "vital" },
    { id: "salon", name: "Salon Equipment", img: "styling-chair" }
  ];

  var NEEDS = [
    { id: "tone", title: "Even, bright skin", text: "Serums, soaps and lotions for an even skin tone.", img: "serum" },
    { id: "dry", title: "Soft, moisturised skin", text: "Lotions, butters and oils for dry skin.", img: "cocoa" },
    { id: "hairneed", title: "Hair you love", text: "Treatments, shampoo and tools for healthy hair.", img: "hair-food" },
    { id: "scentneed", title: "Smell and look good", text: "Perfumes and a lipstick for every day.", img: "vs-fragrance" },
    { id: "inside", title: "Glow from within", text: "Collagen, biotin and skin gummies.", img: "neocell" }
  ];

  // Products come from the shop's own Jiji listings (names, sizes, prices). Photos are sample stock photos.
  var P = [
    { id: 1, n: "Dark Spot Correcting Glow Serum", p: 50000, c: "face", i: "serum", t: ["tone"], s: "",
      d: "A daily glow serum with 5% niacinamide and plant squalane. It helps fade dark spots, evens out your skin tone and keeps skin moisturised without irritation." },
    { id: 2, n: "Collagen Peptide Face Mask", p: 55000, c: "face", i: "face-mask", t: ["tone", "dry"], s: "Pack of 10 masks · Hoakali Professional Care",
      d: "Face masks with collagen peptides, niacinamide and hyaluronic acid. They hydrate and plump the skin, smooth the look of fine lines and help brighten your tone." },
    { id: 3, n: "L'Oréal Paris Revitalift Hydrating Cream SPF 30", p: 150000, c: "face", i: "revitalift", t: ["dry"], s: "",
      d: "An anti-wrinkle, extra-firming day cream with SPF 30. It hydrates and balances the skin, and many people see a difference within 7 days." },
    { id: 4, n: "Moroccan Argan Oil", p: 38500, c: "face", i: "argan", t: ["dry", "hairneed"], s: "",
      d: "Pure argan oil for the face and body. It hydrates the skin and softens dry patches. Use it daily on your face, or rub it into elbows and dry areas." },
    { id: 5, n: "Peau De Lune Face Cleanser Oil", p: 70000, c: "face", i: "cleanser-oil", t: ["tone"], s: "",
      d: "A strong cleansing oil that removes makeup, dirt and excess oil. Made for stubborn, acne-prone skin and for fading dark spots and blemishes." },
    { id: 6, n: "Neutrogena Acné Stress Control", p: 110000, c: "face", i: "acne", t: ["tone"], s: "",
      d: "Helps to control acne and breakouts." },

    { id: 7, n: "Vaseline Gluta-Hya Serum Burst Lotion", p: 55000, c: "lotions", i: "gluta-lotion", t: ["tone", "dry"], s: "",
      d: "A brightening and hydrating lotion with Gluta-Glow, hyaluronic acid and pro-retinol. It reduces dullness, evens up your tone and has UV filters for sun protection." },
    { id: 8, n: "Cosmo Glow Brightening Body Lotion", p: 38000, c: "lotions", i: "body-lotion", t: ["tone", "dry"], s: "",
      d: "A rich body lotion that reduces the look of dark spots and evens out skin tone. It hydrates deeply, leaves skin soft and smells lovely." },
    { id: 9, n: "Eucerin Intensive Repair Lotion", p: 140000, c: "lotions", i: "eucerin", t: ["dry"], s: "",
      d: "A moisturiser for dry, rough and itchy skin and small skin irritations. You can use it on the face, hands and body. Original product." },
    { id: 10, n: "Lubriderm Advanced Therapy Lotion", p: 120000, c: "lotions", i: "lubriderm", t: ["dry"], s: "",
      d: "A very good lotion for dry skin that you can use from head to toe. It does not contain ingredients that lighten the skin, so it simply keeps you soft and looking good." },
    { id: 11, n: "Palmer's Cocoa Butter Formula", p: 57500, c: "lotions", i: "cocoa", t: ["dry", "tone"], s: "With vitamin E",
      d: "Cocoa butter with vitamin E that helps improve the look of scars, stretch marks, dry skin and uneven tone. Dermatologist approved." },
    { id: 12, n: "Vaseline Intensive Care Body Oil", p: 50000, c: "lotions", i: "body-oil", t: ["dry"], s: "",
      d: "A body oil and moisturiser that locks in moisture for healthy, glowing skin." },
    { id: 13, n: "Topicrem Ultra-Hydrating Body Milk", p: 109000, c: "lotions", i: "body-milk", t: ["dry"], s: "",
      d: "A light, creamy body milk that melts into the skin. It protects and moisturises sensitive skin for the whole family, with a soft floral, musky scent." },
    { id: 14, n: "Organic Essence Olive Oil", p: 30000, c: "lotions", i: "olive-oil", t: ["dry", "hairneed"], s: "",
      d: "100% pure olive oil for skin and hair. It moisturises, stops dryness and itching, softens hair and is lovely for massage." },

    { id: 15, n: "Golden Glow Exfoliating Shower Gel", p: 53000, c: "bath", i: "shower-gel", t: ["tone"], s: "1000 ml",
      d: "A rich, creamy shower gel that exfoliates, hydrates and leaves skin fresh and glowing. Used daily, it helps even your tone and improve how firm your skin feels." },
    { id: 16, n: "Silky Cool Moroccan Bath Soap with Olive Oil", p: 80000, c: "bath", i: "bath-soap", t: ["tone"], s: "1 kg 500 g",
      d: "A gentle exfoliating soap with olive oil that removes dead skin and gives a fresh, bright look. Use it on wet face and body in the shower, morning and night." },
    { id: 17, n: "Xtreme White Molato Soap", p: 45000, c: "bath", i: "molato", t: ["tone"], s: "500 g",
      d: "An exfoliating soap that helps brighten and even out skin tone and clear dead skin cells and dark spots." },
    { id: 18, n: "Orbi 20 Face & Body Scrub", p: 62500, c: "bath", i: "scrub", t: ["tone"], s: "",
      d: "An exfoliating scrub that removes dead skin cells and opens up pores, so your skin feels fresh and renewed." },
    { id: 19, n: "Dissar Hair Removal Spray Foam", p: 23000, c: "bath", i: "removal", t: [], s: "150 ml",
      d: "A quick, painless hair removal foam for legs, arms and underarms. Spray from 10 to 15 cm, wait a few minutes, then wipe off with a damp towel. Do not leave it on too long." },
    { id: 20, n: "Miracle Teeth Whitener", p: 70000, c: "bath", i: "teeth", t: [], s: "20 g",
      d: "A natural powder with activated coconut charcoal and orange seed oil. It lifts stains from coffee and tea. Dip a wet toothbrush in the powder and brush for 2 to 5 minutes." },

    { id: 21, n: "T444 Z Hair Food", p: 138000, c: "hair", i: "hair-food", t: ["hairneed"], s: "",
      d: "A plant-based hair treatment with shea butter, rosemary, aloe vera, peppermint, papaya oil and carrot. It helps with dry hair, thinning and scalp problems for men, women and children." },
    { id: 22, n: "Shampooing Dop Egg Shampoo", p: 35000, c: "hair", i: "shampoo", t: ["hairneed"], s: "100 ml",
      d: "A well-known French shampoo with egg to nourish, strengthen and add shine. Gentle enough for every hair type and for daily use." },
    { id: 23, n: "Toppik Hair Building Fibers, Full Kit", p: 70000, c: "hair", i: "fibers", t: ["hairneed"], s: "Black",
      d: "Black hair building fibers that make thin spots look fuller in seconds." },
    { id: 24, n: "Fakang Professional Hair Dryer", p: 60000, c: "hair", i: "dryer", t: ["hairneed"], s: "",
      d: "A professional hair dryer for drying and styling your hair at home or in the salon." },

    { id: 25, n: "Millebaci Nouba Velvet Lipstick", p: 100000, c: "scent", i: "lipstick", t: ["scentneed"], s: "Shades 6, 69, 73, 75",
      d: "A creamy, long-lasting matte lipstick with a velvet feel, high colour and a soft shine. Tell us your shade when you order." },
    { id: 26, n: "Victoria's Secret Body Fragrance", p: 57500, c: "scent", i: "vs-fragrance", t: ["scentneed"], s: "Original · many scents",
      d: "The original fragrance mist in scents from floral and citrus to vanilla and woody. Long-lasting and hard to resist. Tell us the scent you want." },
    { id: 27, n: "Perfumer's Choice Fragrance", p: 50000, c: "scent", i: "perfumers", t: ["scentneed"], s: "",
      d: "An affordable collection of perfumes that brings a bit of luxury to everyone." },

    { id: 28, n: "Vital Proteins Collagen Peptides", p: 290000, c: "within", i: "vital", t: ["inside"], s: "567 g",
      d: "A collagen powder for skin, hair, nails, joints and bones. It dissolves easily in hot or cold drinks. Mix 1 to 2 scoops in a quarter litre of liquid, once a day." },
    { id: 29, n: "Neocell Super Collagen + Vitamin C & Biotin", p: 200000, c: "within", i: "neocell", t: ["inside"], s: "270 tablets",
      d: "Collagen with vitamin C and biotin for healthy skin, hair and nails, and for your joints. Take 3 tablets a day." },
    { id: 30, n: "Advanced Hair Growth Biotin 10000 mcg", p: 100000, c: "within", i: "biotin", t: ["inside", "hairneed"], s: "120 tablets",
      d: "Biotin, collagen and saw palmetto that feed the hair follicles and help reduce hair loss." },
    { id: 31, n: "T Gluta Collagen Sachets", p: 90000, c: "within", i: "gluta-sachets", t: ["inside"], s: "30 sachets",
      d: "A drink powder with glutathione, fish collagen and fruit antioxidants for skin hydration and a more even tone. Mix one sachet in 100 to 200 ml of water, once a day." },
    { id: 32, n: "Anti-Aging Gummies", p: 58500, c: "within", i: "aging-gummies", t: ["inside"], s: "60 vegan gummies",
      d: "Chewable gummies with collagen, vitamin C and E and plant extracts that support skin firmness and hydration. Take two a day." },
    { id: 33, n: "Vita Seel Skin Gummies", p: 120000, c: "within", i: "skin-gummies", t: ["inside"], s: "60 gummies",
      d: "Tasty daily gummies with hyaluronic acid, vitamin C and glutathione that help skin hold moisture and stay full and elastic." },
    { id: 34, n: "Chase Skin, Hair & Nails Support", p: 140000, c: "within", i: "chase-support", t: ["inside", "hairneed"], s: "",
      d: "Supports healthy skin, nails and hair, and your joints, from the inside out." },

    { id: 35, n: "Salon Sink Chair with Washing Basin", p: 140000, c: "salon", i: "sink-chair", t: [], s: "Basin and pipe included",
      d: "A strong, long-lasting hair washing chair with basin and pipe. Available in different colours, such as black, red and multi-colour." },
    { id: 36, n: "Manicure Styling Chair", p: 230000, c: "salon", i: "manicure-chair", t: [], s: "",
      d: "A brand new, durable manicure styling chair in different colours. Order online or visit our shop at Clock Tower Mall." },
    { id: 37, n: "Improved Salon Styling Chair", p: 120000, c: "salon", i: "styling-chair", t: [], s: "",
      d: "A brand new styling chair for ladies' salons, available in your choice of colour." }
  ];
  return { CATS: CATS, NEEDS: NEEDS, P: P };
})();
