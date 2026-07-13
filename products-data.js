const productsData = [
  {
    id: "calacatta-gold",
    name: "Calacatta Gold",
    category: "Marble",
    brand: "Imported Italian Slabs",
    description: "An exquisite Italian marble featuring bold, thick veins of gold and grey running across a pristine creamy white surface. Sourced directly from the finest quarries of Carrara, Calacatta Gold is the ultimate statement of luxury, perfect for bookmatched feature walls, fireplace surrounds, and premium kitchen islands.",
    images: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuApQjlciq-0pFxaP-bNrJxTaJ8fLjjZAvtSRd0rAeQuFBm1hC2wwrxvwHMPlSdjm6aRo1XbfLD87NDtVZcx_zjSz5Tn6EBtb_BeLFLRqk6GkeIpOoIsyvDGVEabYw52dqV-w4t_v_XIoNN41qAzubINP_rVVx1990p4pkfffPEGV6J80eD6a64k-4fWxcZbEpzDbkiO-oN3NIlHBcDr2dJQfO-0qGPMFPeu30b4LMwdmLH6zcVvUk0E-W18XHQiDvvW-xRTl27OvyQ"
    ],
    specifications: {
      "Origin": "Carrara, Italy",
      "Compressive Strength": "125 MPa",
      "Water Absorption": "0.12%",
      "Density": "2710 kg/m³",
      "Primary Application": "Indoor Flooring, Wall Cladding, Bathrooms"
    },
    sizes: ["1600 x 3200 mm", "1800 x 2800 mm", "18 mm Slab Thickness"],
    finishes: ["Mirror Polished", "Honed", "Satin Finish"],
    related: ["michael-angelo", "statuario-extra", "nero-marquina"]
  },
  {
    id: "michael-angelo",
    name: "Michael Angelo Marble",
    category: "Marble",
    brand: "Imported Slabs",
    description: "Renowned for its dramatic, lightning-like white and golden veining across a deep, rich charcoal base. Michael Angelo marble absorbs light softly through its honed finish, creating an artistic, high-contrast surface. Perfect for bold flooring designs and modern architectural detailing.",
    images: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuC3MI9UvysWZ7dd0c2ggTfmN2DI_ZXWQ6jcLI0EWQCYJw9GF-VEqDQ2yt0Dday--SiywRmrM7UB5k0qVF_e_K50L2GyqUvi2Ry3_-LHn8xkNDEiBMkd-u7qUvBf5MV-XebsQ7dUP25lOS9N1ZGoBc7eJhkur37jYl_M5oga3_vyk5-laMRAQbnxsvfZCVzqoWRFVDD4e5wlQiLrux6t_2Z1k7W9FQz9a5ecbjCkFYFC31y7ebR5QTZ1Ni-uPF5v6yWE2DmxgE_MEmk"
    ],
    specifications: {
      "Origin": "Italy",
      "Compressive Strength": "115 MPa",
      "Water Absorption": "0.15%",
      "Density": "2690 kg/m³",
      "Primary Application": "Feature Walls, Living Room Flooring, Fireplaces"
    },
    sizes: ["1500 x 2700 mm", "1800 x 3000 mm", "18 mm Slab Thickness"],
    finishes: ["Honed", "Polished"],
    related: ["calacatta-gold", "statuario-extra", "nero-marquina"]
  },
  {
    id: "statuario-extra",
    name: "Statuario Extra",
    category: "Marble",
    brand: "Imported Italian Slabs",
    description: "The classic choice for high-key architectural quietude. Featuring a snowy white, pure background with fine, elegant spider-web grey veins. Statuario Extra represents the pinnacle of natural stone purity and has been prized by sculptors and architects since antiquity.",
    images: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuASaRnM3uYus3h-F0XcM3QSy11qukR6Yzuw2jIMUF62_O2sWUKJkR3KhlKvDPKkuCt0Eyi63eEO-7kEBNqU9oWTimmdh8ljtq2TEep_ICi-wQvlsxtU6k25EZx_5zK1aMZDtjsdS6H8sijMNgwqXUBA2wdg0JzM3Zu5EElh38FghTy4I_c47Dhato0zlIMA1kepR-JSIMFzil4IuCrCsWvvK-otjBN3GqJynIQbo1ihkWttxiQgEGAwtHSnZxpZ4kpilBttq7wOnGU"
    ],
    specifications: {
      "Origin": "Carrara, Italy",
      "Compressive Strength": "130 MPa",
      "Water Absorption": "0.10%",
      "Density": "2720 kg/m³",
      "Primary Application": "Luxury Foyers, Bathrooms, Bookmatched Slabs"
    },
    sizes: ["1600 x 3200 mm", "1800 x 2900 mm", "18-20 mm Thickness"],
    finishes: ["Mirror Polished", "Honed"],
    related: ["calacatta-gold", "michael-angelo", "nero-marquina"]
  },
  {
    id: "nero-marquina",
    name: "Nero Marquina",
    category: "Marble",
    brand: "Imported Slabs",
    description: "A dark masterpiece in stone. Sourced from Spain, Nero Marquina marble showcases a stark black background decorated with jagged, electricity-like white calcite veins. Highly polished to a mirror reflection, it acts as a dramatic focal point in any premium contemporary design scheme.",
    images: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuD_ioXbkaaRhbuzQY0uQWE2w2Hmbocdwsk7lUKbqi-UkUGfOic6a21c3Kz8xPs4VjhpbRYh22hGhyGf8rolzHzBdFs613H2Ps8-OLLAn5m4X0Ow8aN9doTobtVwxu-CHj-43u4UYnVUNgn1tqSjudhFG_bc9mTWVsdlgZa_6ijTTU-LiNen8Gcu6MDSzF7HY8E31vUSVfZ6lPbla5yElBwH-VRU6fcHNQKOyVwgSLgpEGsxlELg6stAgCckzt0Teo5bHu5y9IbAka4"
    ],
    specifications: {
      "Origin": "Spain",
      "Compressive Strength": "120 MPa",
      "Water Absorption": "0.18%",
      "Density": "2680 kg/m³",
      "Primary Application": "Cladding, Accent Surfaces, Bathrooms"
    },
    sizes: ["1400 x 2600 mm", "1800 x 2800 mm", "18 mm Slab Thickness"],
    finishes: ["Polished", "Leather Finish"],
    related: ["calacatta-gold", "michael-angelo", "statuario-extra"]
  },
  {
    id: "alaska-white",
    name: "Alaska White Granite",
    category: "Granite",
    brand: "Premium Granite",
    description: "An elegant blend of icy white, deep obsidian black flecks, and warm taupe tones, interspersed with natural translucent quartz patches. Sourced from premium quarries, Alaska White is exceptionally hard and offers maximum resistance to heat, making it the perfect countertop material.",
    images: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCRtAw66ZelaFOeGhjUOetzPIRN9HVhLCshscJpz3noJEUA9bP7KU1tvLYUZli5btMycKl9LtNHoIiv1wQvCY3Rxc5Gm-brZphBGUcxOXqm3eZ8GBi84aAP5_ekXtE9QzbmD_aRneCHb-3tkVHqdsgn-4XB-1dAeb-Ng8HULFr61z3hV1IE5IwjLZAQdarSfn7V54-eTI5tPdVHFZm-SRx1rYo9sKyBwE9XLvJLIS4CxG-ddJfHzeARBaYfg03i-8tZEG3h5BUX9fU"
    ],
    specifications: {
      "Origin": "Brazil / Rajasthan",
      "Compressive Strength": "190 MPa",
      "Water Absorption": "0.03%",
      "Density": "2780 kg/m³",
      "Primary Application": "Kitchen Countertops, Staircases, Heavy Traffic Areas"
    },
    sizes: ["1200 x 3000 mm", "1400 x 3200 mm", "20 mm / 30 mm Slab"],
    finishes: ["Polished", "Lapatro", "Leather Finish"],
    related: ["kota-blue", "nero-marquina", "calacatta-gold"]
  },
  {
    id: "kota-blue",
    name: "Kota Blue Stone",
    category: "Granite",
    brand: "Native Heritage Slabs",
    description: "Native blue-grey limestone with high architectural utility. Known for its cooling properties and immense load-bearing capacity, Kota Blue is the architect's choice for sustainable garden paving, driveways, verandas, and high-traffic public installations.",
    images: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAdtGbW6EfV2KKn35SPdYKxCphA6vGIXlRB4VahqheEfBicDX5oz3QgWQNRMNkLeS4xSyKOA_Xw6bGkaNOhqEwhxgmWeZY4WceM9tW7KBJxh43t0oZ_tWlW7DeSw0iqHhn6FReHy7WP9sJtd35CndDPHs1lhnz2RnzFZAdLkMlppa7oSRKNu4mEfYLYF7uSKLZuGty3hGa5i4eb-mrMV9-7rKkV6BRYe-s-e6XlJ3eh2wAjoVHQGnS529gMYOuAMOt23FX9_3idIdE"
    ],
    specifications: {
      "Origin": "Kota, Rajasthan, India",
      "Compressive Strength": "145 MPa",
      "Water Absorption": "0.05%",
      "Density": "2640 kg/m³",
      "Primary Application": "Outdoor Paving, Driveways, Corridors"
    },
    sizes: ["600 x 600 mm", "600 x 900 mm", "20 mm to 35 mm Thickness"],
    finishes: ["Natural Matte", "One-Side Honed", "Rough Cut"],
    related: ["alaska-white", "anthracite-basalt"]
  },
  {
    id: "carrara-polished-xl",
    name: "Carrara Polished XL Tiles",
    category: "Tiles",
    brand: "Marazzi Italy",
    description: "Extra-large format vitrified porcelain tiles mimicking natural Statuario marble. Featuring a glossy polished surface with seamless joint layouts, these tiles deliver a grand monolithic look with all the practical benefits of modern porcelain.",
    images: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuD1ye8M3XQTzQ6xJYQ5tbZIP6Fptp-kL773outf02-g79FDietSJyZVxc9DfiI2ari-TL1q-DbGiyZqq1m_NCcHjOa5Kf6s_Olq1xRl4zx2NSalZwHwCLftLXD00D-zCt-eoApKkDZIgIWuaQLGg1IZPhTDEra6fws9DHEomIIMolAiA-LxIOoCaO6fHtwFHVkNcsaeBeg7ysf7uZMR_rTfPHJZBkj2OJob_hUuCI1PldsS9gLf_36g0q84r46pJ76zLLViPl5sQ1M"
    ],
    specifications: {
      "Manufacturer": "Marazzi, Italy",
      "Material": "Vitrified Porcelain",
      "Water Absorption": "<0.05% (Impervious)",
      "Bending Strength": ">35 N/mm²",
      "Primary Application": "Seamless Living Room Floors, Bathroom Walls"
    },
    sizes: ["1200 x 2400 mm", "800 x 1600 mm", "9 mm Thickness"],
    finishes: ["High Gloss Polished", "Satin Matte"],
    related: ["urban-concrete-grey", "statuario-extra", "pearl-iridescent-pool"]
  },
  {
    id: "anthracite-basalt",
    name: "Anthracite Basalt Outdoor",
    category: "Tiles",
    brand: "Stoneline Designs",
    description: "Dark, volcanic basalt-textured tiles specifically engineered for outdoor settings. Features anti-skid relief surfaces that perform perfectly under rain or high sun, adding a rich architectural landscape border to luxury patios and swimming pools.",
    images: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDWlVgpaI3ZOU1lpwFON30Z9GVuDuOxU5Es3W1falgeCiREE2Lz9fol_9T671e-OFF1f73aAEJ9AC9tJ2zGhIGwjuhMcVfXOLmmQHvXzX2VxBQPqsj__53Wwj8mu6fh1cQ47GOHBrCqqjGSUm7rdr-8cRLHW2_w7RjEpBGrh-oG3JpHKvutkif_2nLFg08uf4YT-ObQ_gvm_UuScs5UmC5besQlWWweDL7RGQENhns8lXRUrWkML1DnOLb_h4arcBO3jiFhdGiwU9E"
    ],
    specifications: {
      "Manufacturer": "Stoneline Designs",
      "Material": "Basalt Porcelain",
      "Slip Resistance": "R11 (Highly Slip-resistant)",
      "Water Absorption": "0.08%",
      "Primary Application": "Patios, Pool Surrounds, Garden Walks"
    },
    sizes: ["600 x 600 mm", "600 x 1200 mm", "20 mm Outdoor Thickness"],
    finishes: ["Textured Flame Finish", "Structured Matte"],
    related: ["kota-blue", "urban-concrete-grey"]
  },
  {
    id: "forest-glaze-vert",
    name: "Forest Glaze Vert Tiles",
    category: "Tiles",
    brand: "Kotah Artisans",
    description: "Artisanal glazed ceramic tiles in a rich, undulating forest green color. Each tile has a dynamic tone variation, catching natural light beautifully in a vertical stack layout. Excellent for backsplash features and luxury bathroom walls.",
    images: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDBLm_H-eG5bassSKO8xWX2OaN0IJOBYmG_J-9nV-XnXccoHAPiq9A-sxlM3Rt6l1qOFdoAN_mmL8odoqBhJUNQRBJEib6coBEVOYTPOXtHZEgQCzUGG8506mvQ4toFVNjxiw25cR0NrhYSNE1WMjat-fBetlMEvB_Ywi4bXpX_Dmhh3AfTK3dumhno3lTdffr4DqwiERFx_ZCjJPli6HsW7e32dMGQNUVCrMvi0IF0LsYPOQrXBxQpqQYggeWI3--Gsp3HmY0R0lg"
    ],
    specifications: {
      "Manufacturer": "Kotah Artisans",
      "Material": "Glazed Ceramic",
      "Water Absorption": "3.5%",
      "Crazing Resistance": "Guaranteed",
      "Primary Application": "Kitchen Backsplash, Bathroom Feature Wall, Bar Facades"
    },
    sizes: ["75 x 300 mm", "100 x 100 mm"],
    finishes: ["Glazed Gloss", "Undulating Crackle Finish"],
    related: ["carrara-polished-xl", "pearl-iridescent-pool"]
  },
  {
    id: "urban-concrete-grey",
    name: "Urban Concrete Grey",
    category: "Tiles",
    brand: "Simpolo Vitrified",
    description: "Vitrified tiles inspired by industrial concrete screeds. Deliver a seamless loft look with high resistance to staining and scratching. Perfectly calibrated edges ensure tight grout lines for a modern monolithic flooring surface.",
    images: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAP8LyvkO2UrzLBIoOdYbqlZHEggn_nGJoXBjHlpo3EY-EYixC1zOLqe_xl1z010qzQ-AFGC3LqsLcT1AiRPLCEmRfz4q6TzaeF2Mn8GEhwIAv81Gy5BCR5ebtOvxesSdnQhlPgDh7rDMSfTTOyYWPPHnUNJwwxgIYvzM1BEHHAe-RR_NL78E-ozT7MH62NeCQqm_JPls3tQEVwaNgFb1JoLjbc23nlr26oFdG16Y60XCDjB8s-uMBmCjjbHh527p8QgsiVgHRHL_g"
    ],
    specifications: {
      "Manufacturer": "Simpolo Vitrified",
      "Material": "Double-Charged Vitrified",
      "Water Absorption": "<0.08%",
      "PEI Rating": "Class 4 (Commercial Durability)",
      "Primary Application": "Living Rooms, Bedrooms, Commercial Showrooms"
    },
    sizes: ["800 x 1600 mm", "1200 x 1200 mm"],
    finishes: ["Concrete Matte", "Satin Honed"],
    related: ["carrara-polished-xl", "anthracite-basalt"]
  },
  {
    id: "pearl-iridescent-pool",
    name: "Pearl Iridescent Pool Mosaic",
    category: "Tiles",
    brand: "Luxe Mosaic",
    description: "Shimmering, premium glass mosaic tiles designed for luxury pools, spa backdrops, and water features. The iridescent face catches the sunlight to refract subtle rainbow patterns beneath moving water, offering absolute exclusivity.",
    images: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDa9qcq7G6RcC13OUCSI263xgvlcnfDXP0A3E7R0aCKdoreXrIeonTDbPHJzG0Ae7rgVHg_jK2tou1RbQATnJVtCXhZy5ZDQPPxN3ex7cKZKleSs84AuVphGj9zRCRMoJx6Xq0htuhOUTdXYTGpifNG-GrUbL7558xRn6Od2I2c9ChfgZfHSnJbYGL9Kuoh2iZe1jC67El6AuTUv6SlVkrg3maF-4ISw6-8wSTItv6l2nUOTUwQ89-8xrcGyzR4t6vaNHI9zVkEZfw"
    ],
    specifications: {
      "Manufacturer": "Luxe Mosaic",
      "Material": "Recycled Iridescent Glass",
      "Joint Type": "Fiberglass Mesh Backed",
      "Chemical Resistance": "Highly Resistant to Chlorine & Acid",
      "Primary Application": "Swimming Pools, Spa Walls, Shower Enclosures"
    },
    sizes: ["25 x 25 mm Mesh Sheet (300 x 300 mm total)"],
    finishes: ["Glossy Iridescent", "Frosted Pearl"],
    related: ["forest-glaze-vert", "carrara-polished-xl"]
  },
  {
    id: "cera-senator-wc",
    name: "CERA Senator Wall-Hung WC",
    category: "Sanitaryware",
    brand: "CERA",
    description: "Minimalist ceramic sanitaryware designed to elevate contemporary bathrooms. The Senator wall-hung toilet features a soft-close slim seat, matte black structural coating, and an efficient double vortex wash flushing system that saves up to 35% water.",
    images: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCpzaFT70xKUiElkCO1_uxaqSdr7O5xaBAFEaheZNNtpkTdyZ_0z7mtz94bhjGDbNPkE_-AKv76MIozo1d2U1T9ZJDaPHJfLmwl5w-pHxdVbGM-rXLMOTy0ddqJF08IT6cg910xDH8L7-djeHp4xfUPQQvVMSDNgEl_cLTvJnu3Img6iOPU8A2uDhCz_lg1_EZr2x09kBDl1GZPFqxir2Ogwge3oMEXHIXgGH679gl5qAK8-mGXejO9XNTYLm6oqI6KOPKErYtJi44"
    ],
    specifications: {
      "Brand Partner": "CERA",
      "Material": "Vitreous China",
      "Mount Type": "Wall Mounted",
      "Flushing": "Dual Cyclone 3/6 Liters",
      "Primary Application": "Luxury Bathrooms, Powder Rooms"
    },
    sizes: ["360 x 540 x 380 mm"],
    finishes: ["Satin Matte Black", "Glossy Alpine White"],
    related: ["kohler-purist-faucet", "gessi-wellness-shower"]
  },
  {
    id: "kohler-purist-faucet",
    name: "Kohler Purist Matte Gold Faucet",
    category: "Sanitaryware",
    brand: "Kohler",
    description: "A sculptural deck-mounted washbasin faucet embodying the purest form of minimalist design. Crafted from lead-free brass with a scratch-resistant Matte Gold PVD finish, featuring Kohler's ceramic disc valves for a lifetime of drip-free usage.",
    images: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCGJt5GOIMUSc6v_y6qMjsg9JuukkyoWJ3Kn0P2Sgr60aoEwbkG5CYvbD9tEkpKWJ7xYtKHfkql36QFeoM7LZ4HP2jdWcCLFG85hM1mVkJkkzAjtpxPHLP00x69DdR5HFx90L_TIZ730L5Si-VPRBUEUsHTSqA07cURyAebsrn8i1jaxmEnEyWK4F0f-E5g3EzXFh6j6f29yw9jfp5OR_0GTK01VRFUTTG5lCFgISl3z7Nbs7pG3bELwUrIW2R6x6ajm2QNHR2H8cQ"
    ],
    specifications: {
      "Brand Partner": "Kohler",
      "Material": "Solid Brass",
      "Valve Type": "Ceramic Disc Valve",
      "Flow Rate": "4.5 LPM (WaterSense Certified)",
      "Primary Application": "Basin Water Tap, En-suite Bathroom"
    },
    sizes: ["Single-hole installation, Spout Height 150 mm"],
    finishes: ["Brushed Moderne Gold", "Matte Black", "Polished Chrome"],
    related: ["cera-senator-wc", "gessi-wellness-shower"]
  },
  {
    id: "gessi-wellness-shower",
    name: "Gessi Wellness Rain Shower",
    category: "Sanitaryware",
    brand: "Gessi",
    description: "An architectural ceiling-mounted rain shower panel delivering a spa-like water therapy experience. Includes chrome-plated sprays with integrated LED color lights (chromotherapy) controlled via an elegant water-resistant wall keyboard.",
    images: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAJRtdH0GnbsY4GRAEOtDAg6hz2TjVlmwtTtn1GABZPd6TmnDU3zNFnfuJOM3qOwO4jXrLuPx6yaMgGR_ZP4wRt5QOVF-OAU0Stbx928ZR2drG8oYvvKv6Qo4b-JYYoMlN4QnS835AsRlLxOQUYLNfVeSFaRhlsRwzuuEYjKMDSgr4V70hAlQEhHjyacx84cMpiUvzpCjTk2GmfczSGYfV3IC-Sah0FecuOq3Rd2Uc1EsqBfdJtcWDja88N3IlkOC1VvW8D9O1N6cA"
    ],
    specifications: {
      "Brand Partner": "Gessi / Grohe",
      "Material": "Stainless Steel Grade 316",
      "Function": "Rain, Mist, Waterfall, Chromotherapy",
      "Pressure Req": "3.0 Bar minimum",
      "Primary Application": "Luxury Wellness Rooms, Steam Showers"
    },
    sizes: ["500 x 500 mm Square Overhead Panel"],
    finishes: ["Mirror Polished Steel", "Brushed Copper", "Matte Black PVD"],
    related: ["kohler-purist-faucet", "cera-senator-wc"]
  }
];

if (typeof module !== 'undefined' && module.exports) {
  module.exports = productsData;
}
