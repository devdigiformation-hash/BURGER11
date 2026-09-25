<script>
        const BUSINESS_INFO = {
            name: "Burger 11 (Pizza & Fast Food)",
            phone: "0321 4905145",
            whatsappRaw: "923214905145",
            address: "Bedian Rd, near to Amber Hospital, Haji Park Gohawa, Lahore",
            hours: "Daily 3:00 PM – 4:00 AM",
            googleReviews: "https://www.google.com.pk/search?q=Burger+11+Reviews",
            googleMaps: "https://www.google.com.pk/maps/place/Burger+11+(Pizza+%26+Fast+Food)"
        };

        const IMAGE_ASSETS = [
            "https://lh3.googleusercontent.com/gps-cs-s/AHVAweql3KHFKi6XiVy3TptPwp2saDHMUohD25jYrqaaLlM7euW8G9rCrb7mwbAz8trVs36V75IjSHhy0Uj84Wm83ELwpwFg32yA4PZu3ECTEB8PlIrdZmQbLZdbBQFSUKP0FP4yo4JAQA=s680-w680-h510-rw", // 0
            "https://github.com/buttjeetry/burger11-images-files/blob/main/enhanced-enhanced-4505da00-56ca-4edc-b50f-842204fd6b71.webp?raw=true", // 1 (HERO IMAGE)
            "https://raw.githubusercontent.com/buttjeetry/burger11-images-files/refs/heads/main/enhanced-NgStHTpn.webp", // 2
            "https://lh3.googleusercontent.com/gps-cs-s/AHVAwer9gJonx3rnYvZcuJ003LGiWOLzl-UA0_51g3m030Lu1uCc2gerex4YSRe7bl4sP7jshIxm8aib3rclEgyr54eAcQi-bspyWjaeHsrNd92-TcpOpxLm_o33vDjuPJxFVKAnH7xc=s680-w680-h510-rw", // 3
            "https://lh3.googleusercontent.com/gps-cs-s/AHVAwep-bR2TVcikCXDiRDb6-vyiVAgei8vd3g4mjdQ---Mn6nEWl_t6hIm_lGfKttXQTDFGwx99mlVKC4aj0kF7d_pLIspx__NNBasxgcHZKGXkqvdhJ7YjuYghk37krMVNZXCzfrtLQw=s680-w680-h510-rw", // 4
            "https://lh3.googleusercontent.com/gps-cs-s/AHVAwerWcX9_5ksl9lCv9kP1OeCCv33ijA74VzntQfxnfWsdYuCyhMUjif0jdtSiUWE85v9XPxusxvmG14uwPQpIpkzASSASB6jCW_RlrSRuraHSUiVkHPdMDqyv74RFtlZCoGbqxmEb=s680-w680-h510-rw", // 5
            "https://github.com/buttjeetry/burger11-images-files/blob/main/enhanced-enhanced-4505da00-56ca-4edc-b50f-842204fd6b71.webp?raw=true", // 6 (CROWN CRUST PIZZA IMAGE)
            "https://lh3.googleusercontent.com/gps-cs-s/AHVAwerswN6GByqeerBJ9_f7SzCRCG7dHmy3GiV_exjAPkb0nMXtVONVrFh2L3uNdWhwbw3IDliZAcsSJY5WAGdlsBzxI7oh5bCe8lMzeMlf4c1t8awdUiUzkDlqtZw2XpoSK47DT-BF7Q=s680-w680-h510-rw", // 7
            "https://lh3.googleusercontent.com/gps-cs-s/AHVAweohen3bzP_QH4XAhoMUZhOczKXXGcPh6n88zJRd8BhFwd0VMMsBNKvSCFScsnsBWLTOhJGYK6sTJDQPDPrPlbcON8i6M8-XNOl1UxlPGZfEPamnKJI0Sveha59suyzFhEJ5LpYb=s680-w680-h510-rw", // 8
            "https://lh3.googleusercontent.com/gps-cs-s/AHVAwertleW3ueTxsZov2guuRxTffjD8TknN7lasf35Uc8DcYvqC71T6LFHUKBT6yahGPheQWYzHgK_7QBX0NkHHxyFylzm97jdKTWYUbiwbv_V2FNqBsgobNu3QMvxfGaSQoD2uRYev6w=s680-w680-h510-rw", // 9
            "https://lh3.googleusercontent.com/gps-cs-s/AHVAweri-6TJX7OFjpiUAsBeWSsgnm4pu-1Q6YCA7vsJwcIaUJmy3VrcLTSAqImIW9nyClAL2Cr3TMyxBXSRF3-d1bAza34Xl2jHmCUF-mZlP12ZzKxHK51Wp5_ZzBDhL2X7ldPiTz1=s680-w680-h510-rw", // 10
            "https://lh3.googleusercontent.com/gps-cs-s/AHVAwepwDBAATlNtJhX8gA2nR0_EnUeiFOzXUSWCewF4y0DPywXkWWPFerOCAJa2E-tHNpNunAthm3MlXW5M-xHLZ0BnNJgGyru3bsEudm--kspMurMBYgPDEq3Qtz2BWY5r98X70YOe=s680-w680-h510-rw", // 11
            "https://lh3.googleusercontent.com/gps-cs-s/AHVAweq90zVLcI8i9GN65LORMtV83mtWgywxT2trB66OKC3WuZ287k7Cf_FcwBqoHEndFhR6sxVBGbWeBHA78HjAHZfCH_fVKT7_ZCY27PzEVClB-_iFEIhYuV7zHyP7PuiatCp1MVA=s680-w680-h510-rw", // 12
            "https://lh3.googleusercontent.com/gps-cs-s/AHVAwerHCNGhPSJxBlQ9EJxLmF_e4oR-NlfxzWSGIojDz8D-wunDS-7WL7BPHIz0c66Iq0nR6PqCECNvhpUNrQ08VJxz_6rKLanVYANUkXl_aVcNRjU8SPBJW0wfDgBOJG5sxYEL8Cc=s680-w680-h510-rw", // 13
            "https://lh3.googleusercontent.com/gps-cs-s/AHVAwerLzOIBBwj2z3GcqWkjSRzukXTOOsGyfi3FwoiUxQqlqm5d5fqUWq6xNNcTulYjHtPkTl3vxAY4mbhH5QO2rR65Ztz5VZlgdYeB9xa1zFWT7J9CJI6nwmdAR43c4vDQOxDJNzxFmA=s680-w680-h510-rw",  // 14
            "https://raw.githubusercontent.com/buttjeetry/burger11-images-files/refs/heads/main/enhanced-kRrTb7G.webp", // 15
            // NEW COMBO ASSETS
            "https://github.com/buttjeetry/burger11-images-files/blob/main/96e63c7c-561a-4c3d-91a5-5af63591e255.png?raw=true", // 16
            "https://github.com/buttjeetry/burger11-images-files/blob/main/f039bdb2-9bc6-4fce-84fc-d8462cd12cc8.png?raw=true", // 17
            "https://github.com/buttjeetry/burger11-images-files/blob/main/74622d09-9068-4238-96cc-942eb80e1685.png?raw=true", // 18
            "https://github.com/buttjeetry/burger11-images-files/blob/main/43fcb0cc-b2d1-4d6c-a8a8-c05bccc38ff8.jpg?raw=true", // 19
            "https://github.com/buttjeetry/burger11-images-files/blob/main/17d88fd6-3241-42de-8821-2f1d573c7d3d.png?raw=true", // 20
            "https://github.com/buttjeetry/burger11-images-files/blob/main/c4226729-0240-4200-b758-67b1591d2775.png?raw=true"  // 21
        ];

        const PIZZA_PRICES = {
            regular: { Small: 400, Medium: 700, Large: 1000 },
            special: { Small: 450, Medium: 800, Large: 1100 },
            cheesy: { Small: 500, Medium: 1000, Large: 1500 },
            "special spin roll": { Small: 500, Medium: 1000, Large: 1500 },
            crown: { Small: 500, Medium: 1000, Large: 1500 }
        };

        const MENU_CATEGORIES = [
            "Deals / Combos",
            "Pizza Flavours",
            "Special Pizzas",
            "Fast Food Items",
            "Fries"
        ];

        const MENU_ITEMS = [
            { id: 403, name: "Combo 1", category: "Deals / Combos", price: 2199, image: IMAGE_ASSETS[16], desc: "4 Zinger + 1 Large Pizza + 1.5 Liter Coke" },
            { id: 404, name: "Combo 2", category: "Deals / Combos", price: 2199, image: IMAGE_ASSETS[17], desc: "1 L Pizza + 1 M Pizza + 1 S Pizza + 1.5 Liter Coke" },
            { id: 405, name: "Combo 3", category: "Deals / Combos", price: 2099, image: IMAGE_ASSETS[18], desc: "2 Medium Pizza + 2 Zinger Burger + 1.5 Liter Coke" },
            { id: 406, name: "Combo 4", category: "Deals / Combos", price: 1500, image: IMAGE_ASSETS[19], desc: "5 Zinger + Free 1.5 Liter Coke" },
            { id: 407, name: "Combo 5", category: "Deals / Combos", price: 750, image: IMAGE_ASSETS[20], desc: "1 Small Pizza + 1 Zinger Burger + 1 Half Coke" },
            { id: 408, name: "Combo 6", category: "Deals / Combos", price: 1500, image: IMAGE_ASSETS[21], desc: "1 Medium Pizza + 2 Zinger Burger + 1.5 Liter Coke" },
            { id: 401, name: "Family Feast Combo", category: "Deals / Combos", price: 2199, image: IMAGE_ASSETS[15], desc: "1 L Pizza + 1 M Pizza + 1 S Pizza + 1.5 Liter Coke" },
            { id: 402, name: "Triple Treat Combo", category: "Deals / Combos", price: 1599, image: IMAGE_ASSETS[2], desc: "1 Medium Pizza, 2 Zingers Burgers, 1.5L Drink" },
            
            // Pizza Flavours (Regular Prices)
            { id: 101, name: "Chicken Tikka", category: "Pizza Flavours", type: "regular", image: IMAGE_ASSETS[4], desc: "Traditional tikka chunks, onions, cheese" },
            { id: 102, name: "Chicken Fajita", category: "Pizza Flavours", type: "regular", image: IMAGE_ASSETS[5], desc: "Spicy chicken, capsicum, onions" },
            { id: 103, name: "Seekh Kabab", category: "Pizza Flavours", type: "regular", image: IMAGE_ASSETS[6], desc: "Chunks of seekh kabab, special sauce" },
            { id: 104, name: "Chicken Supreme", category: "Pizza Flavours", type: "regular", image: IMAGE_ASSETS[7], desc: "Loaded with chicken, sausages, veggies" },
            { id: 105, name: "Chicken Mexican", category: "Pizza Flavours", type: "regular", image: IMAGE_ASSETS[4], desc: "Spicy jalapenos, mexican sauce" },
            { id: 107, name: "Beef Pepperoni", category: "Pizza Flavours", type: "regular", image: "https://raw.githubusercontent.com/buttjeetry/burger11-images-files/refs/heads/main/pizza-hut.jpg", desc: "Classic pepperoni slices, extra cheese" },
            
            // Special Pizzas
            { id: 201, name: "Special Spin Roll", category: "Special Pizzas", type: "special spin roll", image: "https://github.com/buttjeetry/burger11-images-files/blob/main/enhanced-23ZDrnLs.webp?raw=true", desc: "Spicy chicken, melted cheese aur special sauce ka perfect roll." },
            { id: 202, name: "Cheesy Creamy Tikka Pizza", category: "Special Pizzas", type: "cheesy", image: "https://github.com/buttjeetry/burger11-images-files/blob/main/enhanced-Wp76WD1h.webp?raw=true", desc: "Spicy chicken tikka with creamy sauce and extra melted cheese." },
            { id: 203, name: "Special D Shape", category: "Special Pizzas", type: "special", image: "https://raw.githubusercontent.com/buttjeetry/burger11-images-files/refs/heads/main/images.jpg", desc: "Unique D-shaped crust stuffed with flavor" },
            { id: 204, name: "Crown Crust Stuff Kabab Pizza", category: "Special Pizzas", type: "crown", image: IMAGE_ASSETS[6], desc: "👑 King of pizzas with kabab stuffed crust" },

            // Fast Food Items
            { id: 301, name: "Zinger", category: "Fast Food Items", price: 280, image: "https://github.com/buttjeetry/burger11-images-files/blob/main/Zinger%20Burger.jpg?raw=true", desc: "Crispy fried chicken fillet, mayo, lettuce" },
            { id: 302, name: "Shawarma", category: "Fast Food Items", price: 200, image: "https://github.com/buttjeetry/burger11-images-files/blob/main/Shawarma.jpg?raw=true", desc: "Chicken, pickles, garlic sauce in pita" },
            { id: 303, name: "Paratha Roll", category: "Fast Food Items", price: 300, image: "https://github.com/buttjeetry/burger11-images-files/blob/main/Paratha%20Roll.jpg?raw=true", desc: "Crispy paratha wrap" },
            { id: 304, name: "Yum Pump Grilled Burger", category: "Fast Food Items", price: 350, image: "https://github.com/buttjeetry/burger11-images-files/blob/main/Yum%20Pump%20Burger.jpg?raw=true", desc: "Juicy grilled patty, special pump sauce" },
            { id: 305, name: "Club Sandwich", category: "Fast Food Items", price: 400, image: "https://github.com/buttjeetry/burger11-images-files/blob/main/club%20sandwich.png?raw=true", desc: "Triple layer toast, chicken, egg, cheese" },
            { id: 306, name: "Zinger Shawarma", category: "Fast Food Items", price: 280, image: "https://github.com/buttjeetry/burger11-images-files/blob/main/Zinger%20Shawarma.png?raw=true", desc: "Crispy zinger pieces in shawarma bread" },

            // Fries
            { id: 501, name: "Small Fries", category: "Fries", price: 200, image: "https://github.com/buttjeetry/burger11-images-files/blob/main/Small%20Fries.png?raw=true", desc: "Classic golden salted fries" },
            { id: 502, name: "Large Fries", category: "Fries", price: 300, image: "https://github.com/buttjeetry/burger11-images-files/blob/main/Large%20Fries.png?raw=true", desc: "Golden salted fries, extra portion" },
            { id: 503, name: "Loaded Fries", category: "Fries", price: 500, image: "https://github.com/buttjeetry/burger11-images-files/blob/main/Loaded%20Fries.png?raw=true", desc: "Fries topped with cheese, chicken and sauces" },
        ];
    </script>