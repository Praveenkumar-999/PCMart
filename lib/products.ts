export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: string;
  unit: string;
  description: string;
  nutritionalInfo?: {
    calories: number;
    totalFat: string;
    saturatedFat: string;
    sodium: string;
    totalCarb: string;
    fiber: string;
    protein: string;
  };
  reviews?: {
    author: string;
    time: string;
    rating: number;
    text: string;
  }[];
  sellerPhone?: string;
  sellerEmail?: string;
}

export const PRODUCTS: Product[] = [
  {
    id: "organic-hass-avocado",
    name: "Organic Hass Avocado",
    price: 12.45,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuC5LeqzSqssozuOvyQea6QSt1a134Y25F-ZBwe_nBrt3ORJcfQXi4cDkeq7EzSijpEyjAdWRbh54w-bK68wMUkJ7LOoQZZ_QqgChVd7-Js-I6ohJvSHLynVqBhgwPyUsv9a2qKKMTpMp99t_4gy3mMVdddbaj9BKAbQc3Xc2wDCol5GNQhEZ-oEdzrhcxYkxJEOJSlk8f-hiFpH2hnVCPFZ_O4eJciqyq0Pyz4bh_YkuHuOUBC5YtOTOpzuEebwwmQyrTysmqJWezk",
    category: "Organic • Produce",
    unit: "each",
    description: "The Hass Avocado is more than just a culinary delight; it's a nutrient-dense powerhouse. Rich in heart-healthy monounsaturated fats, it helps maintain healthy cholesterol levels. Each serving provides a significant amount of Vitamin K, Folate, and Vitamin C, supporting bone health and immune function.",
    nutritionalInfo: {
      calories: 80,
      totalFat: "8g (10% DV)",
      saturatedFat: "1g (5% DV)",
      sodium: "0mg (0% DV)",
      totalCarb: "4g (1% DV)",
      fiber: "3g (11% DV)",
      protein: "1g"
    },
    reviews: [
      {
        author: "Sarah M.",
        time: "2 days ago",
        rating: 5,
        text: "Perfectly ripe! I ordered three and they were all exactly ready for my morning toast. PCMart never fails with their organic produce."
      },
      {
        author: "David L.",
        time: "1 week ago",
        rating: 4,
        text: "Very creamy texture and much better size than what I usually find at other stores. Great value for organic."
      },
      {
        author: "Elena R.",
        time: "2 weeks ago",
        rating: 5,
        text: "The freshness guarantee really gives me peace of mind when ordering fruit online. These were large and buttery."
      }
    ]
  },
  {
    id: "organic-tuscan-kale",
    name: "Organic Tuscan Kale",
    price: 17.45,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDGG8g8iMMhpyCjn4X471mv2mM4u0xIbv6fOAFnQF1t0JpyKJ8CWbz4BYsFcIuIgN1lJVsv7vkIswNWfx3peSNHXOviWAMrieIGaqTYyBzwFUHbsBrm5M4-fzJYP6qaHUmQ9vDTuxKN7PH6ATWEFt8u9iWsHoYaLrBwp-vdKGUMBv7LemKF_QTCApzCkZF0OS5jF0TFc9S-ekMLmMrcFuuYpEeccCbQvgtsvxBID-bnGsZ4e2Y9mZZBHn4zIFSPNatVZzbYCnpFBkk",
    category: "Organic • Produce",
    unit: "Bundle (Approx 0.5 lbs)",
    description: "Crisp and earthy, our organic Tuscan kale is packed with iron, calcium, and vitamins A, C, and K. Perfect for salads, smoothies, or baking into crunchy kale chips."
  },
  {
    id: "grass-fed-ribeye-steak",
    name: "Grass-Fed Ribeye Steak",
    price: 124.95,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAQsawbLNzcFeM_I3QcHytgFQKMK2DNa2X1rmgOSL9pkfCB_tKb41z_idfz3wRzRX22Z_-nARvysWrrj8bP2MLrQSyv3M5bdHtTR_vacj4z9Y7cXYKJIgpoFDwHhmInMGMahMiBMmIl3SI4JSybrH2roJHW5XuyFC-EuxHZi36R_3pQ7yOsioczxuaxsblumBiQ4b5N-9-a-QluKUiG4d9D5GzQVFtzKyv_EZqUNUrEXMklOv9dhHgh-T7CFesXDU1dSbhEaPA2kdE",
    category: "Fresh • Meat",
    unit: "Family Pack (1.2 lbs)",
    description: "Premium grass-fed beef cut to perfection. Generous marbling ensures a juicy, flavorful steak ideal for grilling or pan-searing with butter, garlic, and fresh rosemary."
  },
  {
    id: "organic-strawberries",
    name: "Organic Strawberries",
    price: 17.50,
    originalPrice: 22.00,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAIxMMRMzJZtI5R6X-wbpo4pLZNX5CpOWGHSdJpiTRRsga9GaGRKU1fApEzOoDOKCdZuZaMoAXvrCArqAOr6LKPL1LF6h6FqBVprfXijddH9B3wAC03Ff2UeJzxXexsRuWZosavC1n1r478JvtWoQHh7ZZd7S3DZLTrba6BOY31VflBQiCr7LiCJaKGCP4whyViDY2ruVuWRCEebsoBoZx1AceTdQnUGxZXu7V0GgKtueRlHY7pNDT3lOjUbfUXU-8_GEM9URTTtAY",
    category: "Fresh • Berries",
    unit: "1 lb pack",
    description: "Sweet, juicy, and sun-ripened organic strawberries. Harvested at the peak of flavor, they are perfect for snacking, baking, or blending."
  },
  {
    id: "cold-brew-concentrate",
    name: "Cold Brew Concentrate",
    price: 64.95,
    originalPrice: 79.95,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAX64tMfa4GiAI0IJG02OBUyLS3k6rhubyrGUIzw88SvHzpm1I4KZwqg3lpGDp3b4PyReAgFn6Jbh-lTaeKDxW7wFXmZQGtP9zZwMccxne0roNIAT0LUXysODgOjnP6YIkv_UdR97i17iEpzENS0KhVaPOCm3FmUbhFAizuAESifdmhMWrcsJJGJbi4ITWDYyBBS1nplO6lgEXCxkrZaPZE1HpdmqkeLXwp4rZVz0FRU-vXQHnKK46Wk6MDiA8KKkpVoX8d4WgUZTY",
    category: "Beverage • Artisanal",
    unit: "32 fl oz bottle",
    description: "Premium smooth cold brew coffee concentrate, made from 100% Arabica beans. Simply mix with water or milk over ice for an instant energy boost."
  },
  {
    id: "sourdough-round",
    name: "Sourdough Round",
    price: 29.75,
    originalPrice: 34.75,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBL5px-anOTYgrAYp_8ssmLF0rCJrP_lLakLBQKK73-qCfJHROWytSEeRrTM-y-xL7R001bF8paiGtNm7aPbDQUFHFvyivFj6wXQXksnmkXDY4LMIsdrz2mfbzQCVv67NzslnHnWFqxOyepezfjCKl8Av_RkgutIezIA739SJ1yAswhoVcupA0yzXy7TEmCZjazAh-boPoVSbOwohhqmIBGzp-C65rawGs5Y89wynIiZKmxnwP43WHR_W-98QRocu0WuPT3FWK9aPg",
    category: "Bakery • Freshly Baked",
    unit: "1.5 lb loaf",
    description: "Baked daily at 4 AM, our sourdough has a thick, crunchy crust and a soft, tangy, airy interior. Made using a traditional wild yeast starter."
  },
  {
    id: "cherry-tomatoes",
    name: "Cherry Tomatoes",
    price: 17.45,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuD3hfahIIKXSuuO0qjnQjG0DC2PMOnAboeIUq9vNGOzeH9arov1rb5CBNA_26pr-hr5Fn9_w9tjYv1aoSVdux1qxMtLcLAfdmQHjMr-JqTGghMtdax0KZZqalQD4f7q33AxQbdwPm_O_JhoYCo8Q8clcYFVZUlgZx_uLmVj9e15os-AYyAQRUYrhXQTakeYA_J_uh2Daxqhpfx2rCoR78Fir0-wPSOliGNwEF6kF7CSGYMR3BWY1bLP4yReniZYD-3CZM27Jk23GP8",
    category: "Organic • Produce",
    unit: "250g Pack",
    description: "Vibrant, vine-ripened organic cherry tomatoes. Pop them in your mouth for a burst of sweet, summer flavor, or roast them to elevate your pasta."
  },
  {
    id: "granny-smith-apples",
    name: "Granny Smith Apples",
    price: 24.95,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuC_vRzDlc6bM5cJaZ7xudWe9P_W56uVK4RJ-z7Sy5rPYzKMYfeXcYLe-N_nfshGQldBsA8pgobTIUVWmedHdwbIsldI6bhZE78JNW-uIX1QxIJ2WyTZMlG6zcTGEYyayAOAJblmcapJVhyXZhWM_eVBodNy1iu4Aimd__7n31HCEfWOyBhY8UaPnmSYy6OO0rry4naMbjfHe3yXAiR9EVyRvR0QxrM9G-Pao3zJ77oKM0PNnkLLxf4ET82qQuzQB8A21OAL2v4Ct_c",
    category: "Local Orchard • Fruits",
    unit: "1kg bag",
    description: "Tart, crisp, and refreshing Granny Smith apples. Ideal for pies, baking, or sliced up as a healthy snack with peanut butter."
  },
  {
    id: "bunched-carrots",
    name: "Bunched Carrots",
    price: 9.95,
    originalPrice: 12.50,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuA2nKLKE5K1bx2m7av3djrZ4au-90K0z8bXXU01ZnIU0IQstNiy9QmXDC9PgbLKIP9SoIA-Cw1m_fTUp9CFl2iBuWnDKPy1kXiLuj7YManvYCcNrJ_hkRsRXphayUwQchcNlIiXMUP9G-qgh9KLFChO40FjoG4vbzaNOit4xnsn0M1-2ZER9Dr19d0V6pDPovEjZJGQBDrClDekt0rtDgxlGIWO4UNqJ70DiilOI-MeyjdDNbYs5v_uNAYB-JiaqXrBBBEp4f3NoRA",
    category: "Organic • Produce",
    unit: "Per Bunch",
    description: "Sweet and crunchy farm-fresh carrots harvested with their green tops intact. Perfect for roasting, dipping, or juicing."
  },
  {
    id: "purple-broccoli",
    name: "Purple Broccoli",
    price: 26.25,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAVidW13pzd0bxJZD1WvEvqXOxA-8Yv8FnZgKHPume61lySB0GyD41YJO5KcyS--7-3dXDWK8yyXR6xa5FmIBsTXzrKqEQLdSFmiFwx9DPOA0uN7bhusGp5LjxbAUmwSivr56z5ZYHhzh_Lsqw4xrFM8TRm8W-7NelNI7RV35SIG3Ei9s9SeRU8NZAfQMTCnKWJCWluV6Y2v19gHDhf_qCtF1pIq0A6LYYrJ6PBADvRGXyQTaFMEDtHkTYHVx7XikWlxK66kzF9_dE",
    category: "Organic • Produce",
    unit: "500g Bunch",
    description: "An heirloom variety of broccoli with deep purple florets. Tastes slightly sweeter than standard green broccoli and adds stunning color to any plate."
  },
  {
    id: "baby-spinach",
    name: "Baby Spinach",
    price: 14.95,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCI9FPQ_flshhn3trcid3aXbnH77o9RDx-OfhdnAyQ68iGDdqg7Z-_tXOhZULkRYs66zhrxAuYMEtmNhLMABgAQSIX9aQsJnGmoxJ44ln_a2nYD73EiUhuNHgBde1zD0KwBGkNy6mvoxcuNPKldxV-qt9jz0NWSOVaIc3qOMgPS3RJ_qaYC-4SUPpABJ2-nb-1GWAq84A0ZJsHW55BL1U4eWCA3StPmgKidWb5m6EYKkYFPcIpay-Ze0K8oodS3OozL9Nh_DyuC4XY",
    category: "Produce • Salad Greens",
    unit: "200g Box",
    description: "Tender, mild baby spinach leaves. Triple-washed and ready to use in fresh salads, healthy wraps, or sauteed into warm dishes."
  },
  {
    id: "honeyglow-pineapple",
    name: "Honeyglow Pineapple",
    price: 22.50,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAkxLnCzr5HvAOjhu2tUHmxGZuwjuToGxncrrPrbIWY88wyHrURzjH0QUML3QEDrSzAfMMTOKi-ZSrdGIJpah_aHFuvkhgMobUvMbs9KmjRj_GVBk2clxcgQuoUYANcqUSiH9E2_Bco4M_9ea9Q-j_oCBTT6MY4MV8mWThQw_zWg5DdTG9xSnvJNKq0B00mvMblA2fpTMYGEwUOdvproHMzSwuCH-P7krnaLpzoBKFb9q4qEM5368MlQcBJsLuu6Eq9Y6ECm7QNfL4",
    category: "Organic • Fruits",
    unit: "each",
    description: "Specially selected Honeyglow pineapple, guaranteed to be golden and sweet. High in Vitamin C and natural bromelain."
  },
  {
    id: "cold-pressed-olive-oil",
    name: "Cold-Pressed Olive Oil",
    price: 90.00,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCs3gnxOuCedfdXBebS3TFa9O-iFovJOkv1BsMg3tdSXUT91xiLytd6gM3BqheSZSqqNo7F76rO4n8b0Hjca3_Mz54OZ1iWrTGVn8mUlxQCSvf_fXBjFbbmLPDHhco6ydfirP9GrG42GxoL0U1uUJlpl8OPfgEmdsvOrg-Rxqosa_vTbnuJpbA05RVc_AQe__CUOgpD7-8Rd6IcS4oy8ONjSAD35TgL-3Sb0dwOTf943xkceYa18p6vBmAgt1P5I4F021BPkK5AOQY",
    category: "Pantry • Artisanal",
    unit: "500ml bottle",
    description: "Extra virgin cold-pressed olive oil. Features a light, peppery finish and clean botanical notes. Drizzle over fresh heirloom tomatoes."
  },
  {
    id: "artisan-sea-salt",
    name: "Artisan Sea Salt Flakes",
    price: 47.50,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDsgvajaScj3iwiT6WpbtR-1y0GzhJ_z3hEexkZKVnbraCuYQ8lOpRNaS72DzzLB7t7-_6-iDxODbCj3THRxKZiepmHwSZiT5pASJqlqen7D23h1w24dzUOduTW9pSv_VJABJxwZuUf6PpPJMJoWvBUa-R01DEo_MVYj_b5Mzr6vA4AJ9ZCb5caiSXGC8374CwOoGg34LcrEB4sO5Yw_irBl8WA_1Wiyflvg2jIhlMTqaBLLV8CFwt-ukBU2U1tlWcA63WWFCC1PcE",
    category: "Pantry • Spices",
    unit: "250g tub",
    description: "Delicate, flaky crystals harvested by hand from pristine ocean currents. Perfect as a finishing salt on meat, vegetables, or even chocolate."
  },
  {
    id: "honeycrisp-apples",
    name: "Honeycrisp Apples (6pk)",
    price: 39.95,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAgMy7Czy6YzGV5K_wn1wxRYn2fY-ZKKTbnttpB8WwcTEF_86V4lMtNpmPhMlsFpy-9yN_S1b_Q8SKcTrX-8z9XtVQcfuofV6LCX4X0EMutlPjIsF-8H3YAVsJ8mxkmeqeNhXV8BuUUr_Dkzxfk2sMnbWojEgS-kwauZHqnErIXWDdfQtrtC4heNmgTy483myzoX4Q4MfaAWxs6h__u9e879X7wHHxmSTb7CuJE1UEIolkpj3ZScqC2GtAaW3ePR5eGQcsOXcQH5-E",
    category: "Produce • Fruits",
    unit: "6 pack bag",
    description: "The ultimate balance of crunch, sweetness, and juice. Grown locally and picked at their peak freshness."
  },
  {
    id: "organic-mixed-nuts",
    name: "Raw Organic Mixed Nuts",
    price: 71.25,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCVN8LtUj6CE3Ubrd7o_RLrX-djeGJ9C6bueXPjPCvsBAddhz29SS3V1xT6_WUmKr_Co4AmHzb3y7lR-x2_I5z1eVocnMlunaDtdzTyxSwZgO1q_5K5gaY_Jum-PRQ4tCr-oqQ38l9RMOrOy0wYyoYZ3db1gSyzpOTJq0fLk6Vki0ZI-UaqX7E7HVHX9z2Dbovgu_spN_BMTbEIhvQQj7CrBZdsLdOy1Y7zUPuTDr7Co47UNt92R2OGgl4upNmCrhNQ-aa5VuoQhqM",
    category: "Pantry • Snacks",
    unit: "500g jar",
    description: "A premium blend of raw almonds, walnuts, cashews, and hazelnuts. Unsalted and rich in healthy plant proteins."
  },
  {
    id: "bunch-carrots-fresh",
    name: "Farm Fresh Bunch Carrots",
    price: 16.00,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBEq0e0p_QWOJbDWrXBBkIsEiXG01C4DGndWCsOgiBVgnhG8HpRvqUcfqpIi97H78YF0bO8eQbAF2i0cxVucuXIxls6Uzpl7Ii38XOjH02pxF3-uNGrUPIpui08qRBBBB_U6UZi4tbXLwFO_Aj1tt12KP9BdMqvFDUbOyCLMQQFuhKodpF2247ZKi-fwseKF4SMnBv1lhySBZf-a4ABbqNZJylVvAxrc2f-Gr7mCk0x3fgeNH6rWXZzF6bYNtiT8tTtvn4XcqlbvZg",
    category: "Organic • Produce",
    unit: "1 bunch",
    description: "Crisp, sweet, and locally harvested orange carrots. Rich in Beta-carotene and great for home-cooked recipes."
  },
  {
    id: "vine-ripened-tomatoes",
    name: "Vine-Ripened Tomatoes",
    price: 19.95,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuD05v3xKT7_-a8nK1SRdKJ5CmqENmiCOVDlaoWc4CFAP1y7AlwaNBzlIK4bKLGArksh6iyY29SGAqCE7YyWI50R80RMivH55wqiSt89DUQElRFYngFiup3gP96G_OBnltKF5hyt1OAYArHnB4Nhro0BmBqQF4pVV5d8Qcp-_vVUMlLqwKvrXlUVq75Rme6WZB9hyUycbU4zs-jbov5YdVE1RqML4UHYjiSXkNkev5OhYohs0CfS-mbKEezNZaxLY7QHYQTZZ18ZWbs",
    category: "Organic • Produce",
    unit: "1 lb bunch",
    description: "Deep red, plump, and glistening vine-ripened tomatoes. They taste like they are straight from the home garden."
  },
  {
    id: "red-onions",
    name: "Red Onions",
    price: 4.45,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuATtL_e-oymcvnRxndgF6hmrilUHMpPhsTayVscKIIA5n8ODsEpg6wQHjFsp6gKI5bMp6kp3EORkSnaOcA0X29fZXbXLT54MQ8Uf95gQMoMnookEWR4gmcSPWY08LhpQNWYzCorqzCp_Q_B7O0uCDr7S6iELekJQuIHw4GX6B8RSf980yEDJp0WJUvdumjLoFE2WPqCo4QiNROM9sj8H8jxWp2StjR0T3orV8yVbmRHg9huxovy9cYNecMOxnsARL8E8F3-mULj2sM",
    category: "Organic • Produce",
    unit: "Approx 0.5 lb",
    description: "Mild yet savory organic red onions. The perfect crisp slice to put on top of burgers, tacos, or chopped in salsas."
  },
  {
    id: "fresh-limes",
    name: "Fresh Limes",
    price: 6.25,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDPTaKoeWhDN2S7wnhY2aTFT5ZydvQGXRGwzTJ_ySV1Tj3ltvHqmNTibgMMKpI7-WrmQb8aofrz2w_6MV_XIIG0GMKsiBrtq6HD-SFLLZMOrXgdq1J9zdCrqbCHHhN7QNXCpW6zGZnArwBqDAUZeQhweA2tdhNbgM97ESgbsrJfD79Kb_pxjQ58XasTq0JkjtcVmwr4yUhlyRaZ0hoCYsU8pK24r21XhCPCKVQRNmu7ZriD8_3XdX2gTbshqVMTZwkA6q4oZoZczUA",
    category: "Produce • Citrus",
    unit: "2 per pack",
    description: "Zesty, waxy organic green limes. The perfect addition of freshness and acid to any recipe or refreshing drink."
  },
  {
    id: "fresh-cilantro",
    name: "Fresh Cilantro",
    price: 7.45,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBuuGNM0RJz9YOxfPKqOwQ685zsNnD0Gza0_ak_bfBfdSl_lLcq4RY1GhVC2JpNWiS1-loc7371kZ4YM7w-qyvXKPhymhH9KAYA4wg08Nx-LkA9G_nUdI4T7p6DhloAqkZclqZJR8EKMZvfHpVqDkWRyef0sCCpVHwtc0iTiGfMVP26qeywgqvfWfACrV07V4SMMAUMVvgskZ-8QXYKlrgkN-5Zx_5s5yEJYdf3iURlNeY3Tb-TeCKBUBmvO4mLAFApusf8CD9A9uE",
    category: "Produce • Herbs",
    unit: "One bunch",
    description: "Bright and aromatic cilantro leaves. Sourced fresh daily and vital for salsas, curries, and garnishes."
  },
  {
    id: "basmati-rice",
    name: "Basmati Rice (5kg)",
    price: 74.95,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBohgK9ibsM81kdzZFq9UvhUwQ2C9hms2vnNiGL0Qq9-zCEvb64zmquzVUUlNER7vkB5NrgX9CR9OV3Gmu86O3BpGhqSh0fBID7l3Zu7VZr2ssxz1lGo_96IJY_uTup4MOWAzgT9j8pPzo9LllfuGBkb54d58EPY5iql8eWhB3fwuUs6oS8ndOBTeNYWvnU2dC1CZiBGWAqAgKg2WYCIHCyjksdH-FC5xIW9JHZR17SBjpnrrdCg2aM33DAQmcUgSw0O6ppoeS1eUc",
    category: "Pantry • Grains",
    unit: "5kg bag",
    description: "Long-grain aromatic rice, aged to perfection for non-sticky, fluffy texture."
  },
  {
    id: "premium-atta",
    name: "Premium Atta (10kg)",
    price: 92.50,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuD4c_Oe9yXFfdcZyVm3ohsqlOm8346avmFDsWUq4M4q_cLZsEkqL-TfDHagXYUnPnjnBH3fyHDw3Z9ZsZr1NlkFmElQB8EeXqd_Hhuc068I4cJPlfgi_EFgLx7N-rYmxebo6oDuHxbe--s2UykL9TL3I6RX7pFdDwZ3RwvSwReU801ONPz13od2OfKAiJnFbIFTjkD6XxUusxfYXfp3lhCP4Bin2RACx7-UhP_vJKUGoQWK68upCgN-QiUWNEbbV__nGj4SUSMzqL4",
    category: "Pantry • Flour",
    unit: "10kg bag",
    description: "100% whole wheat flour, stone-ground to retain essential nutrients and fiber."
  },
  {
    id: "multi-grain-cereal",
    name: "Multi-Grain Cereal",
    price: 33.75,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCS0qDRDmNLOcx9XBHvoP1crIDdcX50wEYqo2KOI0MFqg7iKIfIk-ZQWqh2CszykwT1Z4pkHKT80UcvBrIVjiIawco0CkhwLldcX_EIiyyw8C_I4uzFm1mgJnj7R2yGHRz_K3JDFDkXANAEDWpdEomwjwaoG7B5gzdGPR63U6-sban20sey92ywcrTi4xyRiKFieY7pnRTTwYON9ikTOJJ80RJ0svJXOxs9pr9TKhTlhk7BLZ1GlinDmDCKeIHSltMwtL1M0aZ02kA",
    category: "Pantry • Cereals",
    unit: "400g box",
    description: "A blend of oats, honey, and nuts for a high-protein, delicious breakfast."
  },
  {
    id: "assorted-biscuits",
    name: "Assorted Biscuits",
    price: 21.00,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuD1C_VZ0PWM4-MC7yVV3jo3xisFwjXTE4DxsGlT9pdRYw8Hcd6ZOrwO_B9OoOA4NFkZssGdZDMl0_I-rCuhQSf897neTdFwlP0pohplVwmCg_vTKVB8tXxvRVHpTjQD0X_Qu2SYXMjB74pZ3G-uvm0jfvvVB0AqamAPftVsDWkH5J5aFKghv8Dy1EoJtFDstc2lLN3nlaVH31WLBdb5L4L8ucdwIN5ukbCg4u1ZSwkHscqL2LB--9SbXF2xILyrIa6k17v3aYXFXRQ",
    category: "Pantry • Snacks",
    unit: "300g pack",
    description: "Sweet and savory variety pack, perfect for tea time or school snacks."
  },
  {
    id: "potato-chips",
    name: "Classic Chips",
    price: 14.95,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAtv1EHy3EQAVArv4SjfQxXXGgGl6W05ZgTcVIlccVJ9kWOQMcCyjuaMCe-wNO5qZXJhUDAR0v9SQXsHjztJkWuWac6nkOHcEeu6UMZqmBoru0mZKv_7Oe4R5CYDiwC4T58RtFr-fHvJRmX6nBcr1hAy7ZHwfwwDSVOP0PWTp2LrB1-q68UHFEKqcMZtv4GPF9N66blkvobXPLAnjkdPJWNoyGzZN6Y0193W3jPsZXUF6o98afMV0h3kY4k4GuuDVUoy3wrpAuKNlk",
    category: "Pantry • Snacks",
    unit: "150g bag",
    description: "Thinly sliced, kettle-cooked potato chips with just the right amount of salt."
  },
  {
    id: "farm-fresh-whole-milk",
    name: "Farm Fresh Whole Milk",
    price: 22.50,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuC4IFU_YcQtYZfAgW6tQ_LbR8HFAD7OjPCQhRyt4yqmS5o5fP8Yf8XsNJFiREl9-Qzf5sRk2OJBaKrv6s2ugp7qxHdLZJs4NupDKhFIJwxjxfwPIFLSqw7UCN8ZJT62WUYEKyxU6-5fD0npPlzoE0649v2M1OBbLjF48unIw_Bjg-uH55o28VlA2R6lyVzbFhzKPQVg5hDAXE64R1J6g6kvnclulwj-f6MOqYMA89Hh9da_nxdohOUmPvy-CQbVcbbbOK9xcYFeF4E",
    category: "Organic • Dairy",
    unit: "1 Gallon",
    description: "Farm fresh organic whole milk from pasture-raised cows. Rich in calcium and vitamin D."
  },
  {
    id: "honey-nut-artisan-cereal",
    name: "Honey Nut Artisan Cereal",
    price: 31.00,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDLoWu2zMhR5JButgb3eeV6CEeHzm8zTDJXBlZYO3Z3_-9-njKstcvl7XwTtI5l1oKSKS-saIHGNTdZ3YnNu1F3UDxWTnwE4FdvxmEadtY7DBAvFuHeFoSEyVzl_piBSmsuOkrY6cy0PJrw5xqVHVnng1kSYf5xyZQq5Rd83SBWHzb4Oq3r-xb0ZnxTndzX_I1rJxVaGLNe8t0QL-RRne1OfzhmAFjIUDDEV2rW7YXhPIgpRS1zGuR2EOyYZo_eaZTeSw8PCy5eGV8",
    category: "Pantry • Cereals",
    unit: "450g box",
    description: "Gourmet toasted oat cereal with sweet honey glaze and real almond slices."
  },
  {
    id: "roasted-almond-snack-pack",
    name: "Roasted Almond Snack Pack",
    price: 19.75,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCBQO3nZlyN8SX6F5MwEBx_XRuD-0XXKjr2O7gSkdmH41m-IaY-ksqKbXuWR4q7eSQYIrB5wDaAUhRFhEFSGlrEjMsm_wFfoDghE4mabklQKvqv46GnpIkCiXlEPPrlPRM_K4Z8RD6OrQ_Oh8RV1es67UXS2Y6KRkhvrPnzco4hhmeMCnbL45bv8AlbgWq41FyC1yvg0QNL4ifVhl36Awvj0QbbCeiE7wd_uOuBWMfmRQyv74nvVxvFTOwM9NyM-a-FHai96ArLRTs",
    category: "Pantry • Snacks",
    unit: "150g pack",
    description: "Lightly salted, oven-roasted almonds. A satisfyingly crunchy source of clean energy."
  },
  {
    id: "premium-basmati-rice-5kg-promo",
    name: "Premium Basmati Rice 5kg",
    price: 60.00,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCSXSaHtlWlio_uIRc73Z1H7pRQCnzkolOLatas9UZDn7zPUd5oCLR15t9ABA20WVyt0bLbKCQluq_VLRArnHP3BRWrj0mEGtaJXFlb5WpOX7dX1g1SsV9-m507GyWgT7ylWrJ4u0kTAeLUZuU74UkKTIiUl6X8HLJyjyXpHYYRCJnXu_TtKgRY_LtrlWBI2d1nUufMHkTNrtd-H-F_ZFaZuYAKSC2sdj5e7Z_UPFlDiFnhJJz4FsYa3dSqcpnyr-VUTizOFvZYGAc",
    category: "Pantry • Grains",
    unit: "5kg bag",
    description: "Premium long-grain Basmati rice. Highly aromatic and fluffy when cooked."
  },
  {
    id: "essentials-bundle",
    name: "Pantry Essentials Bundle",
    price: 199.95,
    image: "https://images.unsplash.com/photo-1604719312566-8912e9227c6a?w=800&q=80",
    category: "Pantry • Bundle",
    unit: "Bundle (5 products)",
    description: "Curated selection of pantry must-haves: Rice, Atta, Cereal, Biscuits, and Classic Chips. Save 15%!"
  },
  {
    id: "organic-salted-butter",
    name: "Organic Salted Butter",
    price: 27.45,
    image: "https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d?w=800&q=80",
    category: "Organic • Dairy",
    unit: "454g Pack",
    description: "Rich and creamy butter made from pasture-raised organic cream, lightly salted."
  },
  {
    id: "greek-yogurt-plain",
    name: "Greek Yogurt Plain",
    price: 21.25,
    image: "https://images.unsplash.com/photo-1505576399279-565b52d4ac71?w=800&q=80",
    category: "Dairy • Yogurt",
    unit: "1kg Tub",
    description: "Thick, creamy, and high in protein plain Greek yogurt, perfect for breakfast."
  },
  {
    id: "cheddar-cheese-block",
    name: "Cheddar Cheese Block",
    price: 34.95,
    image: "https://images.unsplash.com/photo-1608686207856-001b95cf60ca?w=800&q=80",
    category: "Dairy • Cheese",
    unit: "500g Block",
    description: "Sharp white cheddar cheese aged for 12 months, rich and flavor-packed."
  },
  {
    id: "frozen-organic-blueberries",
    name: "Frozen Organic Blueberries",
    price: 24.95,
    image: "https://images.unsplash.com/photo-1498557850523-fd3d118b962e?w=800&q=80",
    category: "Frozen • Fruits",
    unit: "500g Bag",
    description: "Freshly frozen, sun-ripened organic blueberries, ideal for smoothies and baking."
  },
  {
    id: "frozen-mixed-vegetables",
    name: "Frozen Mixed Vegetables",
    price: 17.45,
    image: "https://images.unsplash.com/photo-1628556270448-4d4e4148e1b1?w=800&q=80",
    category: "Frozen • Vegetables",
    unit: "1kg Bag",
    description: "A sweet and colorful blend of carrots, peas, corn, and green beans."
  },
  {
    id: "frozen-waffles-classic",
    name: "Frozen Waffles Classic",
    price: 29.95,
    image: "https://images.unsplash.com/photo-1562376552-0d160a2f238d?w=800&q=80",
    category: "Frozen • Breakfast",
    unit: "8 Waffles Pack",
    description: "Crisp and fluffy classic waffles, toasted and ready in minutes."
  },
  {
    id: "vanilla-ice-cream",
    name: "Premium Vanilla Ice Cream",
    price: 32.50,
    image: "https://images.unsplash.com/photo-1570197788417-0e2238d61572?w=800&q=80",
    category: "Frozen • Ice Cream",
    unit: "1L Tub",
    description: "Rich, double-churned vanilla bean ice cream made with organic fresh cream."
  },
  {
    id: "chocolate-croissant",
    name: "Chocolate Croissant",
    price: 17.50,
    image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=800&q=80",
    category: "Bakery • Pastry",
    unit: "each",
    description: "Flaky, buttery croissant filled with premium dark Belgian chocolate."
  },
  {
    id: "blueberry-muffin-4pk",
    name: "Blueberry Muffin (4-pack)",
    price: 24.95,
    image: "https://images.unsplash.com/photo-1607958996333-41aef7caefaa?auto=format&fit=crop&w=800&q=80",
    category: "Bakery • Pastry",
    unit: "4 pack",
    description: "Moist, sweet muffins bursting with real organic blueberries."
  },
  {
    id: "garlic-herb-baguette",
    name: "Garlic Herb Baguette",
    price: 16.25,
    image: "https://images.unsplash.com/photo-1573140247632-f8fd74997d5c?auto=format&fit=crop&w=800&q=80",
    category: "Bakery • Freshly Baked",
    unit: "each",
    description: "Crusty artisan baguette infused with roasted garlic and fresh garden herbs."
  },
  {
    id: "organic-chicken-breast",
    name: "Organic Chicken Breasts",
    price: 64.95,
    image: "https://images.unsplash.com/photo-1587593810167-a84920ea0781?auto=format&fit=crop&w=800&q=80",
    category: "Fresh • Meat",
    unit: "1.5 lbs pack",
    description: "Boneless, skinless organic chicken breasts, high in protein and lean."
  },
  {
    id: "fresh-salmon-fillet",
    name: "Fresh Salmon Fillet",
    price: 92.50,
    image: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=800&q=80",
    category: "Fresh • Seafood",
    unit: "1 lb fillet",
    description: "Wild-caught Atlantic salmon fillet, rich in Omega-3 fatty acids."
  },
  {
    id: "ground-beef-85-15",
    name: "Ground Beef (85/15)",
    price: 44.95,
    image: "https://images.unsplash.com/photo-1588168333986-5078647a52d8?auto=format&fit=crop&w=800&q=80",
    category: "Fresh • Meat",
    unit: "1 lb pack",
    description: "Lean ground beef, perfect for burgers, tacos, and homemade meat sauce."
  },

  // ── PRODUCE / ORGANIC ──────────────────────────────────────────
  {
    id: "red-bell-pepper",
    name: "Red Bell Peppers",
    price: 14.95,
    image: "https://images.unsplash.com/photo-1563565375-f3fdfdbefa83?auto=format&fit=crop&w=800&q=80",
    category: "Organic • Produce",
    unit: "3 pack",
    description: "Sweet, crisp organic red bell peppers. Perfect for stir-fries, roasting, or eating raw with hummus."
  },
  {
    id: "english-cucumber",
    name: "English Cucumber",
    price: 9.95,
    image: "https://images.unsplash.com/photo-1449300079323-02e209d9d3a6?auto=format&fit=crop&w=800&q=80",
    category: "Organic • Produce",
    unit: "each",
    description: "Crisp and refreshing organic English cucumber. Seedless, thin-skinned, and great for salads or snacking."
  },
  {
    id: "sweet-potato",
    name: "Sweet Potatoes",
    price: 18.50,
    image: "https://images.unsplash.com/photo-1596097635121-14b63b7a0c19?auto=format&fit=crop&w=800&q=80",
    category: "Organic • Produce",
    unit: "1 kg bag",
    description: "Naturally sweet and nutrient-rich orange-fleshed sweet potatoes. Excellent for roasting, mashing, or baking."
  },
  {
    id: "zucchini",
    name: "Green Zucchini",
    price: 12.45,
    image: "https://images.unsplash.com/photo-1604977042946-1eecc30f269e?auto=format&fit=crop&w=800&q=80",
    category: "Organic • Produce",
    unit: "2 pack",
    description: "Tender organic green zucchini, ideal for grilling, spiralizing into noodles, or adding to bakes."
  },

  // ── FRUITS ────────────────────────────────────────────────────
  {
    id: "alphonso-mango",
    name: "Alphonso Mangoes",
    price: 49.95,
    image: "https://images.unsplash.com/photo-1601493700631-2b16ec4b4716?auto=format&fit=crop&w=800&q=80",
    category: "Organic • Fruits",
    unit: "6 pack box",
    description: "The king of mangoes — rich, saffron-hued Alphonso mangoes bursting with sweet tropical flavor. Seasonal and limited."
  },
  {
    id: "seedless-watermelon",
    name: "Seedless Watermelon",
    price: 34.95,
    image: "https://images.unsplash.com/photo-1589984662646-e7b2e4962f18?auto=format&fit=crop&w=800&q=80",
    category: "Local Orchard • Fruits",
    unit: "whole (~4 kg)",
    description: "Crisp, juicy, and perfectly sweet seedless watermelon. The ultimate summer refresher."
  },
  {
    id: "black-grapes",
    name: "Black Seedless Grapes",
    price: 29.95,
    image: "https://images.unsplash.com/photo-1537640538966-79f369143f8f?auto=format&fit=crop&w=800&q=80",
    category: "Produce • Fruits",
    unit: "500g bunch",
    description: "Plump, dark, and intensely sweet seedless black grapes. Rich in antioxidants and naturally refreshing."
  },
  {
    id: "ripe-bananas",
    name: "Organic Bananas",
    price: 11.95,
    image: "https://images.unsplash.com/photo-1543218024-57a70143c369?auto=format&fit=crop&w=800&q=80",
    category: "Organic • Fruits",
    unit: "1 bunch (~6 pcs)",
    description: "Perfectly ripe, golden organic bananas. High in potassium and natural energy — a daily essential."
  },

  // ── DAIRY ─────────────────────────────────────────────────────
  {
    id: "fresh-paneer",
    name: "Fresh Paneer",
    price: 44.95,
    image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=800&q=80",
    category: "Dairy • Cheese",
    unit: "200g block",
    description: "Soft, fresh cottage cheese made from full-fat organic milk. Perfect for curries, tikkas, and grills."
  },
  {
    id: "mozzarella-ball",
    name: "Fresh Mozzarella Ball",
    price: 39.95,
    image: "https://images.unsplash.com/photo-1555685812-4b943f1cb0eb?auto=format&fit=crop&w=800&q=80",
    category: "Dairy • Cheese",
    unit: "125g ball",
    description: "Creamy, milky fresh mozzarella packed in brine. Ideal for caprese salads and wood-fired pizzas."
  },
  {
    id: "free-range-eggs",
    name: "Free-Range Eggs",
    price: 27.95,
    image: "https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?auto=format&fit=crop&w=800&q=80",
    category: "Organic • Dairy",
    unit: "12 eggs carton",
    description: "Golden-yolked free-range eggs from hens raised in open pastures. Rich flavor and deep nutrition."
  },
  {
    id: "heavy-cream",
    name: "Fresh Heavy Cream",
    price: 32.50,
    image: "https://images.unsplash.com/photo-1563636619-e9143da7973b?auto=format&fit=crop&w=800&q=80",
    category: "Dairy • Yogurt",
    unit: "500ml carton",
    description: "Rich, thick heavy whipping cream. Perfect for making butter, sauces, or whipped dessert toppings."
  },

  // ── FROZEN ────────────────────────────────────────────────────
  {
    id: "frozen-sweet-corn",
    name: "Frozen Sweet Corn",
    price: 15.95,
    image: "https://images.unsplash.com/photo-1504558982-90e82f75765f?auto=format&fit=crop&w=800&q=80",
    category: "Frozen • Vegetables",
    unit: "500g bag",
    description: "Sweet, tender corn kernels quick-frozen at peak freshness. Ready in minutes for soups, stir-fries, or sides."
  },
  {
    id: "frozen-margherita-pizza",
    name: "Frozen Margherita Pizza",
    price: 54.95,
    image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=800&q=80",
    category: "Frozen • Breakfast",
    unit: "300g pizza",
    description: "Stone-baked thin crust margherita pizza with rich tomato sauce and stretchy mozzarella. Ready in 12 minutes."
  },
  {
    id: "frozen-green-peas",
    name: "Frozen Garden Peas",
    price: 14.50,
    image: "https://images.unsplash.com/photo-1597362925123-77861d3fbac7?auto=format&fit=crop&w=800&q=80",
    category: "Frozen • Vegetables",
    unit: "1kg bag",
    description: "Bright green garden peas flash-frozen to lock in sweetness. A versatile pantry staple."
  },
  {
    id: "frozen-mixed-berries",
    name: "Frozen Mixed Berries",
    price: 29.95,
    image: "https://images.unsplash.com/photo-1464305795204-6f5bbfc7fb81?auto=format&fit=crop&w=800&q=80",
    category: "Frozen • Fruits",
    unit: "500g bag",
    description: "A vibrant mix of strawberries, raspberries, and blueberries. Perfect for smoothies, jams, or desserts."
  },

  // ── BAKERY ────────────────────────────────────────────────────
  {
    id: "cinnamon-roll-4pk",
    name: "Cinnamon Rolls (4-pack)",
    price: 32.50,
    image: "https://images.unsplash.com/photo-1509365465985-25d11c17e812?auto=format&fit=crop&w=800&q=80",
    category: "Bakery • Pastry",
    unit: "4 pack",
    description: "Freshly baked soft cinnamon rolls drizzled with vanilla cream icing. Warm them for 30 seconds for perfection."
  },
  {
    id: "whole-wheat-bread",
    name: "Whole Wheat Sandwich Bread",
    price: 24.95,
    image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=800&q=80",
    category: "Bakery • Freshly Baked",
    unit: "600g loaf",
    description: "Soft, wholesome whole wheat sandwich bread with a thin crust. Baked fresh daily with no preservatives."
  },
  {
    id: "dinner-rolls-6pk",
    name: "Soft Dinner Rolls (6-pack)",
    price: 21.95,
    image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=800&q=80",
    category: "Bakery • Freshly Baked",
    unit: "6 rolls",
    description: "Light, pillowy soft dinner rolls with a golden top. Perfect alongside soups, salads, or a Sunday roast."
  },
  {
    id: "banana-bread-loaf",
    name: "Banana Bread Loaf",
    price: 34.95,
    image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=800&q=80",
    category: "Bakery • Pastry",
    unit: "400g loaf",
    description: "Moist, dense banana bread loaded with ripe banana flavor and a hint of cinnamon. A café-style treat."
  },

  // ── MEAT & SEAFOOD ────────────────────────────────────────────
  {
    id: "lamb-chops",
    name: "Fresh Lamb Chops",
    price: 149.95,
    image: "https://images.unsplash.com/photo-1603048588665-791ca8aea617?auto=format&fit=crop&w=800&q=80",
    category: "Fresh • Meat",
    unit: "4 chops (~600g)",
    description: "Tender, premium-cut lamb chops from grass-fed lambs. Marinate and grill for a restaurant-worthy meal."
  },
  {
    id: "tiger-prawns",
    name: "Tiger Prawns",
    price: 119.95,
    image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=800&q=80",
    category: "Fresh • Seafood",
    unit: "500g pack",
    description: "Jumbo tiger prawns, cleaned and deveined. Spectacular grilled with garlic butter or in a spicy curry."
  },
  {
    id: "pork-belly-strips",
    name: "Pork Belly Strips",
    price: 74.95,
    image: "https://images.unsplash.com/photo-1432139555190-58524dae6a55?auto=format&fit=crop&w=800&q=80",
    category: "Fresh • Meat",
    unit: "500g pack",
    description: "Thick-cut, marbled pork belly strips. Slow-roast or grill for irresistibly crispy, melt-in-mouth results."
  },
  {
    id: "tuna-steak",
    name: "Yellowfin Tuna Steak",
    price: 109.95,
    image: "https://images.unsplash.com/photo-1534604973900-c43ab4c2e0ab?auto=format&fit=crop&w=800&q=80",
    category: "Fresh • Seafood",
    unit: "200g steak",
    description: "Sushi-grade yellowfin tuna steak with a rich, meaty flavor. Sear for 90 seconds each side for perfection."
  },

  // ── PANTRY ────────────────────────────────────────────────────
  {
    id: "raw-honey",
    name: "Pure Raw Honey",
    price: 59.95,
    image: "https://images.unsplash.com/photo-1587049352846-4a222e784d38?auto=format&fit=crop&w=800&q=80",
    category: "Pantry • Artisanal",
    unit: "500g jar",
    description: "Unfiltered, cold-extracted wildflower honey. Packed with natural enzymes and antioxidants."
  },
  {
    id: "penne-pasta",
    name: "Bronze-Cut Penne Pasta",
    price: 19.95,
    image: "https://images.unsplash.com/photo-1551462147-ff29053bfc14?auto=format&fit=crop&w=800&q=80",
    category: "Pantry • Grains",
    unit: "500g pack",
    description: "Artisanal Italian-style penne pasta, bronze-cut for a rough texture that grips any sauce beautifully."
  },
  {
    id: "organic-turmeric",
    name: "Organic Turmeric Powder",
    price: 34.95,
    image: "https://images.unsplash.com/photo-1615485500704-8e990f9900f7?auto=format&fit=crop&w=800&q=80",
    category: "Pantry • Spices",
    unit: "200g pack",
    description: "Vibrant, earthy organic turmeric powder. High in curcumin — the golden super-spice for health and cooking."
  },
  {
    id: "coconut-oil",
    name: "Virgin Coconut Oil",
    price: 64.95,
    image: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&w=800&q=80",
    category: "Pantry • Artisanal",
    unit: "500ml jar",
    description: "Cold-pressed virgin coconut oil with a fresh, natural coconut aroma. Ideal for cooking, baking, and skincare."
  },

  // ── BEVERAGES ─────────────────────────────────────────────────
  {
    id: "fresh-orange-juice",
    name: "Fresh Squeezed Orange Juice",
    price: 44.95,
    image: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?auto=format&fit=crop&w=800&q=80",
    category: "Beverage • Artisanal",
    unit: "1L bottle",
    description: "100% freshly squeezed orange juice with no added sugar or preservatives. Rich in Vitamin C and natural sweetness."
  },
  {
    id: "matcha-green-tea",
    name: "Ceremonial Matcha Green Tea",
    price: 89.95,
    image: "https://images.unsplash.com/photo-1536256263959-770b48d82b0a?auto=format&fit=crop&w=800&q=80",
    category: "Beverage • Artisanal",
    unit: "50g tin",
    description: "Premium first-harvest ceremonial grade matcha from Uji, Japan. Vibrant green, smooth, and energizing."
  },
  {
    id: "almond-milk",
    name: "Organic Almond Milk",
    price: 34.95,
    image: "https://images.unsplash.com/photo-1628557010168-b8e7ab9e5cd8?auto=format&fit=crop&w=800&q=80",
    category: "Beverage • Artisanal",
    unit: "1L carton",
    description: "Creamy, unsweetened organic almond milk. A perfect dairy-free alternative for coffee, cereal, or smoothies."
  },

  // ════════════════════════════════════════════════
  // PRODUCE – VEGETABLES (additional)
  // ════════════════════════════════════════════════
  {
    id: "cauliflower",
    name: "Organic Cauliflower",
    price: 15.95,
    image: "https://images.unsplash.com/photo-1568584711271-6c929fb49b60?auto=format&fit=crop&w=800&q=80",
    category: "Organic • Produce",
    unit: "1 head",
    description: "Firm, ivory-white organic cauliflower with dense florets. Steam, roast, or blitz into low-carb cauliflower rice."
  },
  {
    id: "garlic-bulb",
    name: "Garlic Bulbs",
    price: 8.95,
    image: "https://images.unsplash.com/photo-1540148426945-6cf22a6b2383?auto=format&fit=crop&w=800&q=80",
    category: "Organic • Produce",
    unit: "4 bulbs",
    description: "Aromatic, pungent organic garlic bulbs. The backbone of Indian and Mediterranean cooking."
  },
  {
    id: "ginger-root",
    name: "Fresh Ginger Root",
    price: 12.50,
    image: "https://images.unsplash.com/photo-1615484477778-ca3b77940c25?auto=format&fit=crop&w=800&q=80",
    category: "Organic • Produce",
    unit: "250g",
    description: "Spicy, warming fresh ginger root. Grate into teas, curries, and stir-fries for a zesty kick."
  },
  {
    id: "baby-potatoes",
    name: "Baby Potatoes",
    price: 16.95,
    image: "https://images.unsplash.com/photo-1518977676601-b53f82aba655?auto=format&fit=crop&w=800&q=80",
    category: "Organic • Produce",
    unit: "500g bag",
    description: "Small, creamy baby potatoes with thin skins. Perfect for roasting whole or boiling for salads."
  },
  {
    id: "corn-on-cob",
    name: "Corn on the Cob",
    price: 11.50,
    image: "https://images.unsplash.com/photo-1551754655-cd27e38d2076?auto=format&fit=crop&w=800&q=80",
    category: "Organic • Produce",
    unit: "2 pack",
    description: "Juicy, golden sweet corn at the peak of the season. Grill with butter and chaat masala."
  },
  {
    id: "beetroot",
    name: "Fresh Beetroot",
    price: 14.95,
    image: "https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?auto=format&fit=crop&w=800&q=80",
    category: "Organic • Produce",
    unit: "500g bunch",
    description: "Deep ruby organic beetroot packed with nitrates and folate. Roast, juice, or shred raw into salads."
  },
  {
    id: "brinjal-eggplant",
    name: "Brinjal / Eggplant",
    price: 13.50,
    image: "https://images.unsplash.com/photo-1587132137056-bfbf0166836e?auto=format&fit=crop&w=800&q=80",
    category: "Organic • Produce",
    unit: "2 pack",
    description: "Glossy, plump organic brinjal ideal for baingan bharta, stir fry, or classic moussaka."
  },
  {
    id: "asparagus",
    name: "Fresh Asparagus",
    price: 22.95,
    image: "https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?auto=format&fit=crop&w=800&q=80",
    category: "Organic • Produce",
    unit: "250g bundle",
    description: "Tender green asparagus spears, hand-cut and bundled. Blanch, grill, or roast with olive oil."
  },
  {
    id: "green-beans",
    name: "French Green Beans",
    price: 13.95,
    image: "https://images.unsplash.com/photo-1567306226416-28f0efdc88ce?auto=format&fit=crop&w=800&q=80",
    category: "Organic • Produce",
    unit: "250g bag",
    description: "Slender, crisp French beans (haricots verts). Sauté with garlic or steam lightly for maximum crunch."
  },
  {
    id: "button-mushrooms",
    name: "Button Mushrooms",
    price: 16.95,
    image: "https://images.unsplash.com/photo-1504867232-9db8baa1ebf1?auto=format&fit=crop&w=800&q=80",
    category: "Organic • Produce",
    unit: "250g pack",
    description: "Fresh white button mushrooms with a mild, earthy flavour. Perfect in pasta, omelettes, or stir-fries."
  },
  {
    id: "romaine-lettuce",
    name: "Romaine Lettuce",
    price: 10.95,
    image: "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=800&q=80",
    category: "Produce • Salad Greens",
    unit: "1 head",
    description: "Crisp, sturdy romaine lettuce leaves — the essential base for Caesar salads, wraps, and bowls."
  },
  {
    id: "spring-onions",
    name: "Spring Onions",
    price: 7.95,
    image: "https://images.unsplash.com/photo-1556801712-76c8eb07bbc9?auto=format&fit=crop&w=800&q=80",
    category: "Produce • Herbs",
    unit: "1 bunch",
    description: "Fresh, mild spring onions with bright green tops. Use raw in salads, soups, or as a garnish."
  },
  {
    id: "butternut-squash",
    name: "Butternut Squash",
    price: 19.95,
    image: "https://images.unsplash.com/photo-1570586437263-ab629fccc818?auto=format&fit=crop&w=800&q=80",
    category: "Organic • Produce",
    unit: "1 whole (~1.2 kg)",
    description: "Sweet, nutty butternut squash with smooth orange flesh. Roast into soup or cube for curries."
  },
  {
    id: "okra-ladyfinger",
    name: "Okra / Lady Finger",
    price: 10.95,
    image: "https://images.unsplash.com/photo-1622733574025-4b6a28d5f03c?auto=format&fit=crop&w=800&q=80",
    category: "Organic • Produce",
    unit: "250g bag",
    description: "Tender, fresh okra harvested young for minimum seeds and maximum crunch. Sauté dry with spices."
  },
  {
    id: "white-onions",
    name: "White Onions",
    price: 6.95,
    image: "https://images.unsplash.com/photo-1580201092675-a0a6a6cafbb1?auto=format&fit=crop&w=800&q=80",
    category: "Organic • Produce",
    unit: "1 kg bag",
    description: "Sharp, pungent white onions — the building block of every great curry, sauce, and biryani."
  },
  {
    id: "peas-fresh",
    name: "Fresh Green Peas",
    price: 9.95,
    image: "https://images.unsplash.com/photo-1494390248081-4e521a5940db?auto=format&fit=crop&w=800&q=80",
    category: "Organic • Produce",
    unit: "500g pod bag",
    description: "Bright green fresh peas in the pod. Sweet and tender, straight from the farm."
  },
  {
    id: "baby-corn",
    name: "Baby Corn",
    price: 14.50,
    image: "https://images.unsplash.com/photo-1560472355-109703aa3edc?auto=format&fit=crop&w=800&q=80",
    category: "Organic • Produce",
    unit: "200g pack",
    description: "Tiny, sweet baby corn cobs — ideal for Asian stir-fries, soups, and fried rice."
  },
  {
    id: "cabbage-green",
    name: "Green Cabbage",
    price: 11.50,
    image: "https://images.unsplash.com/photo-1594282486552-05b4d80fbb9f?auto=format&fit=crop&w=800&q=80",
    category: "Organic • Produce",
    unit: "1 head (~1 kg)",
    description: "Dense, leafy green cabbage. Shred for coleslaw, sauté with spices, or add to soups and stews."
  },
  {
    id: "capsicum-mixed",
    name: "Mixed Capsicum (3-pack)",
    price: 19.95,
    image: "https://images.unsplash.com/photo-1506987165342-1282af25f6c2?auto=format&fit=crop&w=800&q=80",
    category: "Organic • Produce",
    unit: "1 red, 1 yellow, 1 green",
    description: "Trio of vibrant organic capsicums — red, yellow, and green. Stuff, grill, or toss into curries."
  },

  // ════════════════════════════════════════════════
  // PRODUCE – FRUITS (additional)
  // ════════════════════════════════════════════════
  {
    id: "navel-oranges",
    name: "Navel Oranges",
    price: 27.95,
    image: "https://images.unsplash.com/photo-1547514701-42782101795e?auto=format&fit=crop&w=800&q=80",
    category: "Produce • Citrus",
    unit: "6 pack",
    description: "Seedless, easy-peel navel oranges bursting with sweet Vitamin C rich juice."
  },
  {
    id: "kiwi-fruit",
    name: "Green Kiwi Fruit",
    price: 22.95,
    image: "https://images.unsplash.com/photo-1526318472351-c75fcf070305?auto=format&fit=crop&w=800&q=80",
    category: "Organic • Fruits",
    unit: "4 pack",
    description: "Tangy, green-fleshed kiwi fruit loaded with Vitamin C and digestive enzymes."
  },
  {
    id: "yellow-peach",
    name: "Yellow Peaches",
    price: 31.95,
    image: "https://images.unsplash.com/photo-1553279768-865429fa0078?auto=format&fit=crop&w=800&q=80",
    category: "Local Orchard • Fruits",
    unit: "4 pack",
    description: "Velvety, fragrant yellow peaches with golden-orange flesh and a perfect balance of sweet and tart."
  },
  {
    id: "raspberries",
    name: "Fresh Raspberries",
    price: 34.95,
    originalPrice: 42.00,
    image: "https://images.unsplash.com/photo-1577069861033-55d04cec4ef5?auto=format&fit=crop&w=800&q=80",
    category: "Fresh • Berries",
    unit: "150g punnet",
    description: "Delicate, jewel-red raspberries with a tart-sweet flavour. Perfect on yogurt, pavlova, or just as a snack."
  },
  {
    id: "coconut-fresh",
    name: "Fresh Coconut",
    price: 24.95,
    image: "https://images.unsplash.com/photo-1597714026720-8f74c62310ba?auto=format&fit=crop&w=800&q=80",
    category: "Organic • Fruits",
    unit: "each",
    description: "Whole fresh coconut with tender white flesh and refreshing coconut water inside."
  },
  {
    id: "conference-pear",
    name: "Conference Pears",
    price: 26.95,
    image: "https://images.unsplash.com/photo-1564410267841-915d8e4d71ea?auto=format&fit=crop&w=800&q=80",
    category: "Local Orchard • Fruits",
    unit: "4 pack",
    description: "Sweet, buttery conference pears with a slightly grainy texture and honey-like flavour."
  },
  {
    id: "fresh-lemon",
    name: "Lemons",
    price: 9.95,
    image: "https://images.unsplash.com/photo-1571575173927-0a13cce1e28e?auto=format&fit=crop&w=800&q=80",
    category: "Produce • Citrus",
    unit: "4 pack",
    description: "Bright, zesty lemons with thin skin and high juice content. An everyday kitchen essential."
  },
  {
    id: "papaya",
    name: "Ripe Papaya",
    price: 29.95,
    image: "https://images.unsplash.com/photo-1517282009859-f000ec3b26fe?auto=format&fit=crop&w=800&q=80",
    category: "Organic • Fruits",
    unit: "each (~800g)",
    description: "Tropical, orange-fleshed papaya rich in papain enzyme. Sweet, smooth, and great for digestion."
  },
  {
    id: "blackberries",
    name: "Fresh Blackberries",
    price: 36.95,
    image: "https://images.unsplash.com/photo-1576283566709-58e6d9d8db94?auto=format&fit=crop&w=800&q=80",
    category: "Fresh • Berries",
    unit: "150g punnet",
    description: "Plump, dark blackberries with a deep, complex flavour. High in antioxidants and fibre."
  },
  {
    id: "melon-cantaloupe",
    name: "Cantaloupe Melon",
    price: 39.95,
    image: "https://images.unsplash.com/photo-1568158879083-c42860933ed7?auto=format&fit=crop&w=800&q=80",
    category: "Local Orchard • Fruits",
    unit: "each (~1.5 kg)",
    description: "Fragrant, orange-fleshed cantaloupe melon. Perfectly sweet and loaded with beta-carotene."
  },

  // ════════════════════════════════════════════════
  // DAIRY (additional)
  // ════════════════════════════════════════════════
  {
    id: "sour-cream",
    name: "Sour Cream",
    price: 24.50,
    image: "https://images.unsplash.com/photo-1588720322282-347900d90df6?auto=format&fit=crop&w=800&q=80",
    category: "Dairy • Yogurt",
    unit: "250g tub",
    description: "Thick, tangy sour cream from organic cream. Perfect as a dip, topping for nachos, or in baking."
  },
  {
    id: "cream-cheese",
    name: "Philadelphia-Style Cream Cheese",
    price: 34.95,
    image: "https://images.unsplash.com/photo-1588720322282-347900d90df6?auto=format&fit=crop&w=800&q=80",
    category: "Dairy • Cheese",
    unit: "200g pack",
    description: "Smooth, mild cream cheese perfect for bagels, cheesecakes, frosting, and creamy pasta sauces."
  },
  {
    id: "parmesan-block",
    name: "Parmigiano Reggiano",
    price: 89.95,
    image: "https://images.unsplash.com/photo-1608686207856-001b95cf60ca?auto=format&fit=crop&w=800&q=80",
    category: "Dairy • Cheese",
    unit: "150g block",
    description: "Aged 24 months Parmigiano Reggiano with a crumbly, crystalline texture and intense umami flavour."
  },
  {
    id: "condensed-milk",
    name: "Sweetened Condensed Milk",
    price: 29.95,
    image: "https://images.unsplash.com/photo-1563636619-e9143da7973b?auto=format&fit=crop&w=800&q=80",
    category: "Dairy • Yogurt",
    unit: "400ml tin",
    description: "Rich, thick sweetened condensed milk. The secret ingredient in kheer, tres leches, and fudge."
  },
  {
    id: "skimmed-milk",
    name: "Organic Skimmed Milk",
    price: 19.95,
    image: "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?auto=format&fit=crop&w=800&q=80",
    category: "Organic • Dairy",
    unit: "1L carton",
    description: "Low-fat organic skimmed milk from pasture-raised cows. Rich in protein and calcium, low in fat."
  },
  {
    id: "gouda-cheese",
    name: "Aged Gouda Cheese",
    price: 59.95,
    image: "https://images.unsplash.com/photo-1608686207856-001b95cf60ca?auto=format&fit=crop&w=800&q=80",
    category: "Dairy • Cheese",
    unit: "200g wedge",
    description: "Smooth, caramel-sweet aged Gouda with a golden wax rind. A perfect cheese board star."
  },
  {
    id: "strawberry-yogurt",
    name: "Strawberry Fruit Yogurt",
    price: 18.95,
    image: "https://images.unsplash.com/photo-1562183241-b937e95585b6?auto=format&fit=crop&w=800&q=80",
    category: "Dairy • Yogurt",
    unit: "200g cup",
    description: "Creamy yogurt swirled with real strawberry compote. A fruity, high-protein snack for all ages."
  },
  {
    id: "whipping-cream",
    name: "Whipping Cream",
    price: 28.95,
    image: "https://images.unsplash.com/photo-1582716401301-b2407dc7563d?auto=format&fit=crop&w=800&q=80",
    category: "Dairy • Yogurt",
    unit: "200ml carton",
    description: "Rich, airy whipping cream. Whip to stiff peaks for cakes, trifles, and hot chocolate toppings."
  },
  {
    id: "cottage-cheese",
    name: "Low-Fat Cottage Cheese",
    price: 22.95,
    image: "https://images.unsplash.com/photo-1571244856353-fb0b5b14ad0e?auto=format&fit=crop&w=800&q=80",
    category: "Dairy • Cheese",
    unit: "250g tub",
    description: "Soft, mild, low-fat cottage cheese — a high-protein fridge staple for healthy bowls and wraps."
  },
  {
    id: "brie-cheese",
    name: "French Brie Cheese",
    price: 74.95,
    image: "https://images.unsplash.com/photo-1608686207856-001b95cf60ca?auto=format&fit=crop&w=800&q=80",
    category: "Dairy • Cheese",
    unit: "150g round",
    description: "Creamy, buttery soft-ripened French Brie with an edible white rind. Serve at room temperature."
  },

  // ════════════════════════════════════════════════
  // FROZEN (additional)
  // ════════════════════════════════════════════════
  {
    id: "frozen-french-fries",
    name: "Crispy Frozen French Fries",
    price: 29.95,
    image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=800&q=80",
    category: "Frozen • Breakfast",
    unit: "1kg bag",
    description: "Golden, straight-cut frozen fries. Bake or air-fry for a crispy exterior and fluffy inside."
  },
  {
    id: "frozen-chicken-nuggets",
    name: "Crispy Chicken Nuggets",
    price: 44.95,
    image: "https://images.unsplash.com/photo-1562802378-063ec186a863?auto=format&fit=crop&w=800&q=80",
    category: "Frozen • Breakfast",
    unit: "500g bag (16 pieces)",
    description: "Golden-crumbed, tender chicken nuggets made from 100% breast meat. Kids and adults love them."
  },
  {
    id: "frozen-edamame",
    name: "Frozen Edamame (Salted)",
    price: 22.95,
    image: "https://images.unsplash.com/photo-1622205313162-be1d5712a43f?auto=format&fit=crop&w=800&q=80",
    category: "Frozen • Vegetables",
    unit: "400g bag",
    description: "Young green soybeans, lightly salted and ready to steam. A protein-packed Japanese snack."
  },
  {
    id: "frozen-paratha",
    name: "Frozen Whole Wheat Paratha",
    price: 34.95,
    image: "https://images.unsplash.com/photo-1627308595229-7830a5c91f9f?auto=format&fit=crop&w=800&q=80",
    category: "Frozen • Breakfast",
    unit: "6 parathas",
    description: "Flaky, layered whole wheat parathas ready in 2 minutes on a hot tawa. Breakfast sorted."
  },
  {
    id: "frozen-spring-rolls",
    name: "Vegetable Spring Rolls",
    price: 32.95,
    image: "https://images.unsplash.com/photo-1606755962773-d324e0a13086?auto=format&fit=crop&w=800&q=80",
    category: "Frozen • Breakfast",
    unit: "10 pieces",
    description: "Crispy frozen spring rolls filled with seasoned cabbage, carrots, and glass noodles."
  },
  {
    id: "ice-cream-bar",
    name: "Chocolate Ice Cream Bars",
    price: 44.95,
    image: "https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=800&q=80",
    category: "Frozen • Ice Cream",
    unit: "4 bars",
    description: "Creamy vanilla ice cream coated in a crisp dark chocolate shell on a wooden stick."
  },
  {
    id: "frozen-mango-chunks",
    name: "Frozen Alphonso Mango Chunks",
    price: 39.95,
    image: "https://images.unsplash.com/photo-1605027990121-cbae9e0642df?auto=format&fit=crop&w=800&q=80",
    category: "Frozen • Fruits",
    unit: "400g bag",
    description: "Pure Alphonso mango pieces frozen at peak ripeness. Perfect for smoothies, kulfi, and desserts."
  },
  {
    id: "chocolate-ice-cream",
    name: "Rich Chocolate Ice Cream",
    price: 34.95,
    image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=800&q=80",
    category: "Frozen • Ice Cream",
    unit: "1L tub",
    description: "Intense, double-chocolate ice cream made with real cocoa and dark chocolate chunks."
  },
  {
    id: "frozen-spinach",
    name: "Frozen Chopped Spinach",
    price: 16.95,
    image: "https://images.unsplash.com/photo-1576045057995-568f588f82fb?auto=format&fit=crop&w=800&q=80",
    category: "Frozen • Vegetables",
    unit: "500g bag",
    description: "Blanched and flash-frozen chopped spinach. Ready for palak paneer, soups, and smoothies."
  },
  {
    id: "frozen-fish-fingers",
    name: "Crispy Fish Fingers",
    price: 49.95,
    image: "https://images.unsplash.com/photo-1585238342024-78d387f4a707?auto=format&fit=crop&w=800&q=80",
    category: "Frozen • Breakfast",
    unit: "8 pieces",
    description: "Chunky pollock fish fingers in a crunchy golden breadcrumb coating. Oven-ready in 20 minutes."
  },
  {
    id: "strawberry-ice-cream",
    name: "Strawberry Ice Cream",
    price: 32.95,
    image: "https://images.unsplash.com/photo-1532550907401-a500c9a57435?auto=format&fit=crop&w=800&q=80",
    category: "Frozen • Ice Cream",
    unit: "1L tub",
    description: "Vibrant pink strawberry ice cream swirled with real fruit pieces. A classic family favourite."
  },

  // ════════════════════════════════════════════════
  // BAKERY (additional)
  // ════════════════════════════════════════════════
  {
    id: "focaccia-bread",
    name: "Rosemary Focaccia",
    price: 28.95,
    image: "https://images.unsplash.com/photo-1517686469429-8bdb88b9f907?auto=format&fit=crop&w=800&q=80",
    category: "Bakery • Freshly Baked",
    unit: "300g slab",
    description: "Dimpled Italian focaccia drizzled with extra virgin olive oil and fresh rosemary. Baked at dawn."
  },
  {
    id: "bagel-4pk",
    name: "Plain Bagels (4-pack)",
    price: 26.95,
    image: "https://images.unsplash.com/photo-1541288097308-7b8e3f5804c0?auto=format&fit=crop&w=800&q=80",
    category: "Bakery • Freshly Baked",
    unit: "4 bagels",
    description: "New York-style boiled and baked plain bagels with a chewy crumb and glossy crust. Top with cream cheese."
  },
  {
    id: "brownie-4pk",
    name: "Fudgy Chocolate Brownies (4-pack)",
    price: 39.95,
    image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=800&q=80",
    category: "Bakery • Pastry",
    unit: "4 brownies",
    description: "Dense, fudgy chocolate brownies with a shiny crinkled top and gooey centre. Baked fresh daily."
  },
  {
    id: "new-york-cheesecake",
    name: "New York Cheesecake Slice",
    price: 44.95,
    image: "https://images.unsplash.com/photo-1508737027454-e6454ef45afd?auto=format&fit=crop&w=800&q=80",
    category: "Bakery • Pastry",
    unit: "1 slice (~150g)",
    description: "Silky, dense New York-style cheesecake on a buttery graham cracker base. A bakery showstopper."
  },
  {
    id: "pita-bread-6pk",
    name: "Whole Wheat Pita Bread (6-pack)",
    price: 24.95,
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80",
    category: "Bakery • Freshly Baked",
    unit: "6 pitas",
    description: "Soft, pillowy whole wheat pita breads that puff perfectly. Fill with falafel, hummus, or kebabs."
  },
  {
    id: "multigrain-loaf",
    name: "Multigrain Loaf",
    price: 32.95,
    image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=800&q=80",
    category: "Bakery • Freshly Baked",
    unit: "700g loaf",
    description: "Hearty multigrain bread packed with sunflower seeds, oats, and whole grains. Rich and nutty flavour."
  },
  {
    id: "almond-croissant",
    name: "Almond Croissant",
    price: 22.95,
    image: "https://images.unsplash.com/photo-1530610476181-d834309647bb?auto=format&fit=crop&w=800&q=80",
    category: "Bakery • Pastry",
    unit: "each",
    description: "Flaky butter croissant filled and topped with almond frangipane and toasted flaked almonds."
  },
  {
    id: "lemon-drizzle-cake",
    name: "Lemon Drizzle Cake",
    price: 49.95,
    image: "https://images.unsplash.com/photo-1519869325930-281384150729?auto=format&fit=crop&w=800&q=80",
    category: "Bakery • Pastry",
    unit: "6-inch round",
    description: "Moist, tangy lemon sponge soaked in zesty lemon syrup and finished with a sugar crust."
  },
  {
    id: "rye-bread",
    name: "Dark Rye Bread",
    price: 29.95,
    image: "https://images.unsplash.com/photo-1598373182133-52452f7691ef?auto=format&fit=crop&w=800&q=80",
    category: "Bakery • Freshly Baked",
    unit: "500g loaf",
    description: "Dense, slightly sour dark rye bread with a hearty, earthy flavour. Pairs beautifully with smoked salmon."
  },
  {
    id: "butter-scone-4pk",
    name: "Butter Scones (4-pack)",
    price: 27.95,
    image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=800&q=80",
    category: "Bakery • Pastry",
    unit: "4 scones",
    description: "Crumbly, buttery traditional British scones. Serve with clotted cream and strawberry jam."
  },

  // ════════════════════════════════════════════════
  // MEAT & SEAFOOD (additional)
  // ════════════════════════════════════════════════
  {
    id: "chicken-wings",
    name: "Chicken Wings",
    price: 54.95,
    image: "https://images.unsplash.com/photo-1608039829572-78524f79c4c7?auto=format&fit=crop&w=800&q=80",
    category: "Fresh • Meat",
    unit: "1kg pack",
    description: "Plump, meaty chicken wings — the ultimate party food. Marinate, grill, or deep-fry for game day."
  },
  {
    id: "chicken-thighs",
    name: "Bone-In Chicken Thighs",
    price: 44.95,
    image: "https://images.unsplash.com/photo-1604503468506-a8da13d82791?auto=format&fit=crop&w=800&q=80",
    category: "Fresh • Meat",
    unit: "4 pieces (~600g)",
    description: "Juicy, flavourful bone-in chicken thighs. Slow-cook in a rich curry or roast until golden and crispy."
  },
  {
    id: "mutton-curry-cut",
    name: "Mutton Curry Cut",
    price: 119.95,
    image: "https://images.unsplash.com/photo-1544025162-d76538890b9e?auto=format&fit=crop&w=800&q=80",
    category: "Fresh • Meat",
    unit: "500g pack",
    description: "Fresh, bone-in mutton pieces cut for curry. Rich, flavorful meat that falls off the bone when slow-cooked."
  },
  {
    id: "pork-sausages",
    name: "Pork Breakfast Sausages",
    price: 59.95,
    image: "https://images.unsplash.com/photo-1532636875304-0c8fe1197e1d?auto=format&fit=crop&w=800&q=80",
    category: "Fresh • Meat",
    unit: "6 sausages",
    description: "Coarsely ground pork sausages seasoned with sage and black pepper. Perfect for a full English breakfast."
  },
  {
    id: "bacon-rashers",
    name: "Smoked Bacon Rashers",
    price: 64.95,
    image: "https://images.unsplash.com/photo-1608475244406-ac150bc0d099?auto=format&fit=crop&w=800&q=80",
    category: "Fresh • Meat",
    unit: "200g pack",
    description: "Thick-cut smoked back bacon rashers with a balanced ratio of lean meat to fat. Crisp up in minutes."
  },
  {
    id: "whole-crab",
    name: "Fresh Mud Crab",
    price: 149.95,
    image: "https://images.unsplash.com/photo-1615141982883-c7ad0e69fd62?auto=format&fit=crop&w=800&q=80",
    category: "Fresh • Seafood",
    unit: "each (~600g)",
    description: "Live or freshly cooked mud crab with sweet, dense claw meat. A seafood feast centrepiece."
  },
  {
    id: "mackerel-fresh",
    name: "Fresh Mackerel",
    price: 54.95,
    image: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=800&q=80",
    category: "Fresh • Seafood",
    unit: "2 whole fish",
    description: "Oily, flavourful fresh mackerel — one of the best sources of Omega-3. Grill or bake whole."
  },
  {
    id: "squid-rings",
    name: "Squid Rings (Calamari)",
    price: 74.95,
    image: "https://images.unsplash.com/photo-1599084993091-1cb5c0721cc6?auto=format&fit=crop&w=800&q=80",
    category: "Fresh • Seafood",
    unit: "300g pack",
    description: "Cleaned, sliced squid rings ready for frying, grilling, or adding to seafood pastas."
  },
  {
    id: "mussels",
    name: "Fresh Rope Mussels",
    price: 79.95,
    image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=80",
    category: "Fresh • Seafood",
    unit: "500g net",
    description: "Live rope mussels, scrubbed and debearded. Steam with white wine and garlic for moules marinières."
  },
  {
    id: "turkey-mince",
    name: "Lean Turkey Mince",
    price: 64.95,
    image: "https://images.unsplash.com/photo-1588168333986-5078647a52d8?auto=format&fit=crop&w=800&q=80",
    category: "Fresh • Meat",
    unit: "500g pack",
    description: "Extra-lean turkey mince — a healthy swap for beef in bolognese, burgers, and meatballs."
  },

  // ════════════════════════════════════════════════
  // PANTRY (additional)
  // ════════════════════════════════════════════════
  {
    id: "red-lentils",
    name: "Red Lentils (Masoor Dal)",
    price: 24.95,
    image: "https://images.unsplash.com/photo-1515543237350-b3eea1ec8082?auto=format&fit=crop&w=800&q=80",
    category: "Pantry • Grains",
    unit: "1kg bag",
    description: "Quick-cooking orange-red masoor dal — the base of everyday dal tadka and hearty soups."
  },
  {
    id: "peanut-butter-crunchy",
    name: "Crunchy Peanut Butter",
    price: 44.95,
    image: "https://images.unsplash.com/photo-1587591942847-beeef4b93b04?auto=format&fit=crop&w=800&q=80",
    category: "Pantry • Snacks",
    unit: "400g jar",
    description: "100% natural peanut butter with satisfying chunky peanut pieces. No added sugar or palm oil."
  },
  {
    id: "quinoa-white",
    name: "Organic White Quinoa",
    price: 54.95,
    image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=800&q=80",
    category: "Pantry • Grains",
    unit: "500g bag",
    description: "Complete protein superfood grain. Fluffy, nutty, and gluten-free — cook in 15 minutes."
  },
  {
    id: "chickpeas-dried",
    name: "Dried Chickpeas (Chana)",
    price: 19.95,
    image: "https://images.unsplash.com/photo-1631897642053-8f3af8d1b8a7?auto=format&fit=crop&w=800&q=80",
    category: "Pantry • Grains",
    unit: "1kg bag",
    description: "Hearty dried chickpeas for chana masala, hummus, and salads. High in plant protein and fibre."
  },
  {
    id: "strawberry-jam",
    name: "Strawberry Preserve Jam",
    price: 34.95,
    image: "https://images.unsplash.com/photo-1562547256-2c5ee990e6d8?auto=format&fit=crop&w=800&q=80",
    category: "Pantry • Artisanal",
    unit: "350g jar",
    description: "Chunky, vibrant strawberry preserve made with whole fruit pieces. No artificial colours or flavours."
  },
  {
    id: "soy-sauce",
    name: "Premium Soy Sauce",
    price: 29.95,
    image: "https://images.unsplash.com/photo-1498579150354-977475b7ea0b?auto=format&fit=crop&w=800&q=80",
    category: "Pantry • Artisanal",
    unit: "500ml bottle",
    description: "Aged, dark soy sauce with a rich, deep umami flavour. Essential for stir-fries, marinades, and sushi."
  },
  {
    id: "canned-tomatoes",
    name: "Whole Peeled Tomatoes (Canned)",
    price: 14.95,
    image: "https://images.unsplash.com/photo-1546470427-0d4e0bcbde32?auto=format&fit=crop&w=800&q=80",
    category: "Pantry • Artisanal",
    unit: "400g tin",
    description: "San Marzano-style whole peeled tomatoes in rich tomato juice. The pasta sauce base you can trust."
  },
  {
    id: "apple-cider-vinegar",
    name: "Raw Apple Cider Vinegar",
    price: 39.95,
    image: "https://images.unsplash.com/photo-1576012442939-c78f703b3571?auto=format&fit=crop&w=800&q=80",
    category: "Pantry • Artisanal",
    unit: "500ml bottle",
    description: "Unfiltered, raw ACV with the mother culture. Use in dressings, detox drinks, and marinades."
  },
  {
    id: "coffee-beans",
    name: "Arabica Coffee Beans",
    price: 89.95,
    image: "https://images.unsplash.com/photo-1497935586351-b67a49e012bf?auto=format&fit=crop&w=800&q=80",
    category: "Beverage • Artisanal",
    unit: "250g bag",
    description: "Single-origin Ethiopian Arabica coffee beans with bright, fruity tasting notes. Medium roast."
  },
  {
    id: "black-pepper-whole",
    name: "Whole Black Peppercorns",
    price: 22.95,
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=800&q=80",
    category: "Pantry • Spices",
    unit: "100g jar",
    description: "Pungent, aromatic Tellicherry whole black peppercorns. Grind fresh for maximum flavour."
  },
  {
    id: "cumin-seeds",
    name: "Organic Cumin Seeds (Jeera)",
    price: 18.95,
    image: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=800&q=80",
    category: "Pantry • Spices",
    unit: "150g bag",
    description: "Earthy, warm organic cumin seeds for tempering dals, rice, and spice blends."
  },
  {
    id: "coconut-milk-can",
    name: "Organic Coconut Milk",
    price: 24.95,
    image: "https://images.unsplash.com/photo-1559181567-c3190900d8df?auto=format&fit=crop&w=800&q=80",
    category: "Pantry • Artisanal",
    unit: "400ml can",
    description: "Thick, creamy organic coconut milk for curries, smoothies, and vegan desserts."
  },
  {
    id: "maple-syrup",
    name: "Pure Maple Syrup",
    price: 69.95,
    image: "https://images.unsplash.com/photo-1604135028717-4c14cf2fce43?auto=format&fit=crop&w=800&q=80",
    category: "Pantry • Artisanal",
    unit: "250ml bottle",
    description: "Grade A amber pure Canadian maple syrup with a rich, caramel-like sweetness. No additives."
  },
  {
    id: "dark-chocolate",
    name: "70% Dark Chocolate Bar",
    price: 34.95,
    image: "https://images.unsplash.com/photo-1606312619070-d48b4c652a52?auto=format&fit=crop&w=800&q=80",
    category: "Pantry • Snacks",
    unit: "100g bar",
    description: "Single-origin 70% dark chocolate with complex, fruity bitterness. Rich in flavanols."
  },
  {
    id: "trail-mix",
    name: "Premium Trail Mix",
    price: 44.95,
    image: "https://images.unsplash.com/photo-1498556874825-5bc0e4a5d4cc?auto=format&fit=crop&w=800&q=80",
    category: "Pantry • Snacks",
    unit: "400g bag",
    description: "An energising blend of cashews, almonds, raisins, cranberries, and dark chocolate chips."
  },

  // ════════════════════════════════════════════════
  // BEVERAGES (additional)
  // ════════════════════════════════════════════════
  {
    id: "sparkling-water",
    name: "Sparkling Mineral Water",
    price: 19.95,
    image: "https://images.unsplash.com/photo-1503944583220-79d8926ad5e2?auto=format&fit=crop&w=800&q=80",
    category: "Beverage • Artisanal",
    unit: "750ml bottle",
    description: "Naturally carbonated mineral water from a pristine spring source. Crisp and refreshing."
  },
  {
    id: "coconut-water",
    name: "Pure Coconut Water",
    price: 29.95,
    image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?auto=format&fit=crop&w=800&q=80",
    category: "Beverage • Artisanal",
    unit: "330ml carton",
    description: "100% pure, no-added-sugar coconut water. Nature's electrolyte drink — great post-workout."
  },
  {
    id: "pomegranate-juice",
    name: "Pomegranate Juice",
    price: 54.95,
    image: "https://images.unsplash.com/photo-1615485925-4699ab42c9d4?auto=format&fit=crop&w=800&q=80",
    category: "Beverage • Artisanal",
    unit: "500ml bottle",
    description: "Cold-pressed, 100% pomegranate juice packed with antioxidants. Deep ruby red and intensely flavourful."
  },
  {
    id: "kombucha",
    name: "Raw Ginger Kombucha",
    price: 49.95,
    image: "https://images.unsplash.com/photo-1630524878601-18d7a08c2b91?auto=format&fit=crop&w=800&q=80",
    category: "Beverage • Artisanal",
    unit: "330ml bottle",
    description: "Lightly effervescent raw kombucha brewed with ginger and green tea. Probiotic-rich gut health drink."
  },
  {
    id: "chamomile-tea",
    name: "Organic Chamomile Tea",
    price: 34.95,
    image: "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=800&q=80",
    category: "Beverage • Artisanal",
    unit: "20 tea bags",
    description: "Soothing organic chamomile flower herbal tea. Naturally caffeine-free — perfect before bed."
  },
  {
    id: "fresh-lemonade",
    name: "Fresh Pressed Lemonade",
    price: 39.95,
    image: "https://images.unsplash.com/photo-1621263764928-df1444c5e859?auto=format&fit=crop&w=800&q=80",
    category: "Beverage • Artisanal",
    unit: "1L bottle",
    description: "Old-fashioned freshly pressed lemonade made with real lemons, cane sugar, and mint leaves."
  },
  {
    id: "oat-milk",
    name: "Barista Oat Milk",
    price: 39.95,
    image: "https://images.unsplash.com/photo-1565637359508-77741b2f6049?auto=format&fit=crop&w=800&q=80",
    category: "Beverage • Artisanal",
    unit: "1L carton",
    description: "Creamy barista-grade oat milk that froths beautifully in coffee. Naturally sweet and dairy-free."
  },
  {
    id: "mango-lassi",
    name: "Mango Lassi",
    price: 29.95,
    image: "https://images.unsplash.com/photo-1553361371-9b22f78e8b1d?auto=format&fit=crop&w=800&q=80",
    category: "Beverage • Artisanal",
    unit: "300ml bottle",
    description: "Thick, creamy Alphonso mango lassi made with fresh yogurt. A classic Indian summer drink."
  }
]
