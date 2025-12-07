export const restaurants = [
    {
        id: 1,
        name: "Burger King",
        image: "https://images.unsplash.com/photo-1572802419224-296b0aeee0d9?w=400&h=300&fit=crop",
        rating: 4.2,
        eta: "30-40 mins",
        deliveryFee: 30,
        tags: ["Fast Food", "American", "Burgers"],
        cuisines: ["Burger", "American"],
        costForTwo: 400,
        offer: "40% off up to ₹80 | Use code SWIGGYIT",
        location: "Connaught Place",
        menu: [
            {
                id: 101,
                name: "Whopper Burger",
                description: "Flame-grilled beef patty with fresh veggies",
                price: 199,
                image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=300&h=200&fit=crop",
                isVeg: false,
                category: "Burgers",
                rating: 4.5
            },
            {
                id: 102,
                name: "Veg Whopper",
                description: "Plant-based patty with fresh veggies",
                price: 179,
                image: "https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?w=300&h=200&fit=crop",
                isVeg: true,
                category: "Burgers",
                rating: 4.3
            },
            {
                id: 103,
                name: "Chicken Fries",
                description: "Crispy chicken fries with dipping sauce",
                price: 129,
                image: "https://images.unsplash.com/photo-1562967914-608f82629710?w=300&h=200&fit=crop",
                isVeg: false,
                category: "Sides",
                rating: 4.2
            },
            {
                id: 104,
                name: "Onion Rings",
                description: "Crispy battered onion rings",
                price: 89,
                image: "https://images.unsplash.com/photo-1632431185733-041d8e0cae6b?w=300&h=200&fit=crop",
                isVeg: true,
                category: "Sides",
                rating: 4.1
            },
            {
                id: 105,
                name: "Chocolate Shake",
                description: "Creamy chocolate milkshake",
                price: 149,
                image: "https://images.unsplash.com/photo-1577805947697-89e18249d767?w=300&h=200&fit=crop",
                isVeg: true,
                category: "Beverages",
                rating: 4.4
            }
        ]
    },
    {
        id: 2,
        name: "Punjabi Dhaba",
        image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=400&h=300&fit=crop",
        rating: 4.5,
        eta: "25-35 mins",
        deliveryFee: 20,
        tags: ["North Indian", "Punjabi", "Vegetarian"],
        cuisines: ["North Indian", "Punjabi"],
        costForTwo: 300,
        offer: "20% off | Above ₹200",
        location: "Karol Bagh",
        menu: [
            {
                id: 201,
                name: "Butter Chicken",
                description: "Tender chicken in rich tomato gravy",
                price: 299,
                image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=300&h=200&fit=crop",
                isVeg: false,
                category: "Main Course",
                rating: 4.7
            },
            {
                id: 202,
                name: "Paneer Butter Masala",
                description: "Cottage cheese in creamy tomato gravy",
                price: 249,
                image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=300&h=200&fit=crop",
                isVeg: true,
                category: "Main Course",
                rating: 4.6
            },
            {
                id: 203,
                name: "Garlic Naan",
                description: "Soft bread with garlic butter",
                price: 60,
                image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=300&h=200&fit=crop",
                isVeg: true,
                category: "Breads",
                rating: 4.4
            },
            {
                id: 204,
                name: "Dal Makhani",
                description: "Black lentils cooked with butter and cream",
                price: 199,
                image: "https://images.unsplash.com/photo-1585937421612-70ca003675ed?w=300&h=200&fit=crop",
                isVeg: true,
                category: "Main Course",
                rating: 4.5
            },
            {
                id: 205,
                name: "Mango Lassi",
                description: "Sweet yogurt drink with mango",
                price: 99,
                image: "https://images.unsplash.com/photo-1628992682633-bf2d40cb595f?w=300&h=200&fit=crop",
                isVeg: true,
                category: "Beverages",
                rating: 4.6
            }
        ]
    },
    {
        id: 3,
        name: "Beijing Bites",
        image: "https://images.unsplash.com/photo-1563245372-f21724e3856d?w=400&h=300&fit=crop",
        rating: 4.3,
        eta: "35-45 mins",
        deliveryFee: 40,
        tags: ["Chinese", "Asian", "Noodles"],
        cuisines: ["Chinese", "Asian"],
        costForTwo: 350,
        offer: "Free delivery | Above ₹300",
        location: "Chinatown",
        menu: [
            {
                id: 301,
                name: "Hakka Noodles",
                description: "Stir-fried noodles with vegetables",
                price: 179,
                image: "https://images.unsplash.com/photo-1563245372-f21724e3856d?w=300&h=200&fit=crop",
                isVeg: true,
                category: "Noodles",
                rating: 4.4
            },
            {
                id: 302,
                name: "Manchurian",
                description: "Crispy vegetable balls in tangy sauce",
                price: 199,
                image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=300&h=200&fit=crop",
                isVeg: true,
                category: "Starters",
                rating: 4.5
            },
            {
                id: 303,
                name: "Fried Rice",
                description: "Rice stir-fried with vegetables and eggs",
                price: 189,
                image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=300&h=200&fit=crop",
                isVeg: false,
                category: "Rice",
                rating: 4.3
            },
            {
                id: 304,
                name: "Spring Rolls",
                description: "Crispy rolls with vegetable filling",
                price: 149,
                image: "https://images.unsplash.com/photo-1626645738675-508f6d54f4e0?w=300&h=200&fit=crop",
                isVeg: true,
                category: "Starters",
                rating: 4.3
            },
            {
                id: 305,
                name: "Hot & Sour Soup",
                description: "Spicy and tangy soup with vegetables",
                price: 129,
                image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=300&h=200&fit=crop",
                isVeg: true,
                category: "Soups",
                rating: 4.2
            }
        ]
    },
    {
        id: 4,
        name: "Mario's Pizzeria",
        image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&h=300&fit=crop",
        rating: 4.6,
        eta: "20-30 mins",
        deliveryFee: 25,
        tags: ["Italian", "Pizza", "Pasta"],
        cuisines: ["Italian", "Fast Food"],
        costForTwo: 500,
        offer: "Buy 1 Get 1 Free on Pizzas",
        location: "Hauz Khas",
        menu: [
            {
                id: 401,
                name: "Margherita Pizza",
                description: "Classic pizza with tomato and mozzarella",
                price: 299,
                image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=300&h=200&fit=crop",
                isVeg: true,
                category: "Pizza",
                rating: 4.7
            },
            {
                id: 402,
                name: "Pasta Alfredo",
                description: "Creamy pasta with parmesan cheese",
                price: 249,
                image: "https://images.unsplash.com/photo-1476224203421-9ac39bcb3327?w=300&h=200&fit=crop",
                isVeg: true,
                category: "Pasta",
                rating: 4.5
            },
            {
                id: 403,
                name: "Garlic Bread",
                description: "Toasted bread with garlic butter",
                price: 99,
                image: "https://images.unsplash.com/photo-1573140247632-f8fd74997d5c?w=300&h=200&fit=crop",
                isVeg: true,
                category: "Sides",
                rating: 4.4
            },
            {
                id: 404,
                name: "Cheese Garlic Bread",
                description: "Garlic bread topped with mozzarella cheese",
                price: 149,
                image: "https://images.unsplash.com/photo-1595708684082-a173bb3a06c5?w=300&h=200&fit=crop",
                isVeg: true,
                category: "Sides",
                rating: 4.6
            },
            {
                id: 405,
                name: "Red Sauce Pasta",
                description: "Pasta in tangy tomato sauce",
                price: 229,
                image: "https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=300&h=200&fit=crop",
                isVeg: true,
                category: "Pasta",
                rating: 4.4
            }
        ]
    },
    {
        id: 5,
        name: "South Indian Delight",
        image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=400&h=300&fit=crop",
        rating: 4.4,
        eta: "20-25 mins",
        deliveryFee: 15,
        tags: ["South Indian", "Vegetarian", "Breakfast"],
        cuisines: ["South Indian"],
        costForTwo: 200,
        offer: "10% off | Use code SOUTH10",
        location: "Lajpat Nagar",
        menu: [
            {
                id: 501,
                name: "Masala Dosa",
                description: "Crispy rice crepe with potato filling",
                price: 99,
                image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=300&h=200&fit=crop",
                isVeg: true,
                category: "Dosa",
                rating: 4.6
            },
            {
                id: 502,
                name: "Idli Sambar",
                description: "Steamed rice cakes with lentil soup",
                price: 79,
                image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=300&h=200&fit=crop",
                isVeg: true,
                category: "Breakfast",
                rating: 4.4
            },
            {
                id: 503,
                name: "Medu Vada",
                description: "Crispy lentil donuts with sambar",
                price: 89,
                image: "https://images.unsplash.com/photo-1638957306922-4c0a400f83c2?w=300&h=200&fit=crop",
                isVeg: true,
                category: "Breakfast",
                rating: 4.5
            },
            {
                id: 504,
                name: "Uttapam",
                description: "Thick pancake with vegetables",
                price: 119,
                image: "https://images.unsplash.com/photo-1630501946009-437c57919260?w=300&h=200&fit=crop",
                isVeg: true,
                category: "Breakfast",
                rating: 4.3
            },
            {
                id: 505,
                name: "Filter Coffee",
                description: "Traditional South Indian coffee",
                price: 49,
                image: "https://images.unsplash.com/photo-1568649929103-28ffbefaca1e?w=300&h=200&fit=crop",
                isVeg: true,
                category: "Beverages",
                rating: 4.7
            }
        ]
    },
    {
        id: 6,
        name: "The Royal Biryani",
        image: "https://images.unsplash.com/photo-1633919563451-5b6c8c68d0e0?w=400&h=300&fit=crop",
        rating: 4.7,
        eta: "40-50 mins",
        deliveryFee: 35,
        tags: ["Hyderabadi", "Mughlai", "Non-Veg"],
        cuisines: ["Mughlai", "Biryani"],
        costForTwo: 450,
        offer: "Free Coke with every biryani",
        location: "Nizamuddin",
        menu: [
            {
                id: 601,
                name: "Hyderabadi Chicken Biryani",
                description: "Aromatic rice with chicken and spices",
                price: 349,
                image: "https://images.unsplash.com/photo-1633919563451-5b6c8c68d0e0?w=300&h=200&fit=crop",
                isVeg: false,
                category: "Biryani",
                rating: 4.8
            },
            {
                id: 602,
                name: "Mutton Biryani",
                description: "Fragrant rice with tender mutton",
                price: 399,
                image: "https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=300&h=200&fit=crop",
                isVeg: false,
                category: "Biryani",
                rating: 4.7
            },
            {
                id: 603,
                name: "Veg Biryani",
                description: "Fragrant rice with mixed vegetables",
                price: 249,
                image: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=300&h=200&fit=crop",
                isVeg: true,
                category: "Biryani",
                rating: 4.5
            },
            {
                id: 604,
                name: "Chicken Curry",
                description: "Spicy chicken curry with gravy",
                price: 229,
                image: "https://images.unsplash.com/photo-1603360946369-dc9bb6258143?w=300&h=200&fit=crop",
                isVeg: false,
                category: "Curries",
                rating: 4.6
            },
            {
                id: 605,
                name: "Raita",
                description: "Yogurt with cucumber and spices",
                price: 59,
                image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=300&h=200&fit=crop",
                isVeg: true,
                category: "Sides",
                rating: 4.3
            }
        ]
    },
    {
        id: 7,
        name: "McDonald's",
        image: "https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=400&h=300&fit=crop",
        rating: 4.1,
        eta: "20-30 mins",
        deliveryFee: 25,
        tags: ["Fast Food", "Burgers", "American"],
        cuisines: ["Fast Food", "Burgers"],
        costForTwo: 350,
        offer: "Free McFlurry with orders above ₹300",
        location: "Rajouri Garden",
        menu: [
            {
                id: 701,
                name: "Big Mac",
                description: "Two beef patties with special sauce",
                price: 199,
                image: "https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?w=300&h=200&fit=crop",
                isVeg: false,
                category: "Burgers",
                rating: 4.3
            },
            {
                id: 702,
                name: "McAloo Tikki",
                description: "Vegetable patty burger",
                price: 49,
                image: "https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?w=300&h=200&fit=crop",
                isVeg: true,
                category: "Burgers",
                rating: 4.2
            },
            {
                id: 703,
                name: "French Fries",
                description: "Crispy potato fries",
                price: 99,
                image: "https://images.unsplash.com/photo-1541592106381-b31e9677c0e5?w=300&h=200&fit=crop",
                isVeg: true,
                category: "Sides",
                rating: 4.5
            },
            {
                id: 704,
                name: "McFlurry Oreo",
                description: "Soft serve ice cream with oreo",
                price: 129,
                image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=300&h=200&fit=crop",
                isVeg: true,
                category: "Desserts",
                rating: 4.6
            }
        ]
    },
    {
        id: 8,
        name: "KFC",
        image: "https://images.unsplash.com/photo-1513639776629-7b61b0ac49cb?w=400&h=300&fit=crop",
        rating: 4.3,
        eta: "30-40 mins",
        deliveryFee: 30,
        tags: ["Fast Food", "Chicken", "American"],
        cuisines: ["Fast Food", "Chicken"],
        costForTwo: 400,
        offer: "25% off on Chicken Bucket",
        location: "Greater Kailash",
        menu: [
            {
                id: 801,
                name: "Chicken Bucket",
                description: "8 pieces of fried chicken",
                price: 599,
                image: "https://images.unsplash.com/photo-1562967914-608f82629710?w=300&h=200&fit=crop",
                isVeg: false,
                category: "Chicken",
                rating: 4.4
            },
            {
                id: 802,
                name: "Zinger Burger",
                description: "Spicy chicken burger",
                price: 179,
                image: "https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?w=300&h=200&fit=crop",
                isVeg: false,
                category: "Burgers",
                rating: 4.5
            },
            {
                id: 803,
                name: "Popcorn Chicken",
                description: "Bite-sized chicken pieces",
                price: 149,
                image: "https://images.unsplash.com/photo-1562967914-608f82629710?w=300&h=200&fit=crop",
                isVeg: false,
                category: "Chicken",
                rating: 4.3
            }
        ]
    },
    {
        id: 9,
        name: "Domino's Pizza",
        image: "https://images.unsplash.com/photo-1604068549290-dea0e4a305ca?w=400&h=300&fit=crop",
        rating: 4.4,
        eta: "25-35 mins",
        deliveryFee: 20,
        tags: ["Pizza", "Italian", "Fast Food"],
        cuisines: ["Pizza", "Italian"],
        costForTwo: 450,
        offer: "50% off on all pizzas",
        location: "Pitampura",
        menu: [
            {
                id: 901,
                name: "Farmhouse Pizza",
                description: "Pizza with vegetables and cheese",
                price: 299,
                image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=300&h=200&fit=crop",
                isVeg: true,
                category: "Pizza",
                rating: 4.5
            },
            {
                id: 902,
                name: "Pepperoni Pizza",
                description: "Pizza with pepperoni and cheese",
                price: 349,
                image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=300&h=200&fit=crop",
                isVeg: false,
                category: "Pizza",
                rating: 4.6
            },
            {
                id: 903,
                name: "Garlic Breadsticks",
                description: "Soft breadsticks with garlic butter",
                price: 149,
                image: "https://images.unsplash.com/photo-1573140247632-f8fd74997d5c?w=300&h=200&fit=crop",
                isVeg: true,
                category: "Sides",
                rating: 4.4
            }
        ]
    },
    {
        id: 10,
        name: "Subway",
        image: "https://images.unsplash.com/photo-1504544750208-dc0358e63f7f?w=400&h=300&fit=crop",
        rating: 4.2,
        eta: "25-35 mins",
        deliveryFee: 25,
        tags: ["Healthy", "Sandwiches", "Salads"],
        cuisines: ["Sandwiches", "Salads"],
        costForTwo: 300,
        offer: "Buy 1 Get 1 Free on Footlong",
        location: "Janakpuri",
        menu: [
            {
                id: 1001,
                name: "Veg Delight Sub",
                description: "Fresh vegetables in whole wheat bread",
                price: 199,
                image: "https://images.unsplash.com/photo-1504544750208-dc0358e63f7f?w=300&h=200&fit=crop",
                isVeg: true,
                category: "Sandwiches",
                rating: 4.3
            },
            {
                id: 1002,
                name: "Chicken Teriyaki Sub",
                description: "Chicken with teriyaki sauce",
                price: 249,
                image: "https://images.unsplash.com/photo-1504544750208-dc0358e63f7f?w=300&h=200&fit=crop",
                isVeg: false,
                category: "Sandwiches",
                rating: 4.4
            },
            {
                id: 1003,
                name: "Cookies Pack",
                description: "Assorted freshly baked cookies",
                price: 129,
                image: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=300&h=200&fit=crop",
                isVeg: true,
                category: "Desserts",
                rating: 4.5
            }
        ]
    },
    {
        id: 11,
        name: "Baskin Robbins",
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=300&fit=crop",
        rating: 4.6,
        eta: "35-45 mins",
        deliveryFee: 40,
        tags: ["Ice Cream", "Desserts", "Beverages"],
        cuisines: ["Ice Cream", "Desserts"],
        costForTwo: 350,
        offer: "20% off on all ice creams",
        location: "Saket",
        menu: [
            {
                id: 1101,
                name: "Chocolate Ice Cream",
                description: "Rich chocolate ice cream",
                price: 199,
                image: "https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?w=300&h=200&fit=crop",
                isVeg: true,
                category: "Ice Cream",
                rating: 4.7
            },
            {
                id: 1102,
                name: "Strawberry Sundae",
                description: "Ice cream with strawberry topping",
                price: 249,
                image: "https://images.unsplash.com/photo-1570197788417-0e82375c9371?w=300&h=200&fit=crop",
                isVeg: true,
                category: "Sundaes",
                rating: 4.6
            },
            {
                id: 1103,
                name: "Ice Cream Cake",
                description: "Layered ice cream cake",
                price: 499,
                image: "https://images.unsplash.com/photo-1570197788417-0e82375c9371?w=300&h=200&fit=crop",
                isVeg: true,
                category: "Cakes",
                rating: 4.8
            }
        ]
    },
    {
        id: 12,
        name: "Starbucks",
        image: "https://images.unsplash.com/photo-1570598912132-0ba1dc952b7d?w=400&h=300&fit=crop",
        rating: 4.5,
        eta: "30-40 mins",
        deliveryFee: 35,
        tags: ["Coffee", "Beverages", "Cafe"],
        cuisines: ["Coffee", "Cafe"],
        costForTwo: 500,
        offer: "Free pastry with coffee above ₹300",
        location: "DLF Cyber City",
        menu: [
            {
                id: 1201,
                name: "Caramel Macchiato",
                description: "Coffee with caramel and milk",
                price: 299,
                image: "https://images.unsplash.com/photo-1570598912132-0ba1dc952b7d?w=300&h=200&fit=crop",
                isVeg: true,
                category: "Coffee",
                rating: 4.6
            },
            {
                id: 1202,
                name: "Blueberry Muffin",
                description: "Freshly baked blueberry muffin",
                price: 149,
                image: "https://images.unsplash.com/photo-1576866209830-589e1bfbaa4d?w=300&h=200&fit=crop",
                isVeg: true,
                category: "Pastries",
                rating: 4.5
            },
            {
                id: 1203,
                name: "Chocolate Chip Cookie",
                description: "Warm chocolate chip cookie",
                price: 129,
                image: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=300&h=200&fit=crop",
                isVeg: true,
                category: "Cookies",
                rating: 4.4
            }
        ]
    },
    {
        id: 13,
        name: "Taco Bell",
        image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&h=300&fit=crop",
        rating: 4.3,
        eta: "25-35 mins",
        deliveryFee: 30,
        tags: ["Mexican", "Fast Food", "Tacos"],
        cuisines: ["Mexican", "Fast Food"],
        costForTwo: 350,
        offer: "Free Nachos with combo",
        location: "Vasant Kunj",
        menu: [
            {
                id: 1301,
                name: "Crunchy Taco",
                description: "Crispy taco with filling",
                price: 129,
                image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=300&h=200&fit=crop",
                isVeg: true,
                category: "Tacos",
                rating: 4.4
            },
            {
                id: 1302,
                name: "Burrito Bowl",
                description: "Rice bowl with beans and veggies",
                price: 199,
                image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=300&h=200&fit=crop",
                isVeg: true,
                category: "Bowls",
                rating: 4.3
            },
            {
                id: 1303,
                name: "Nachos Supreme",
                description: "Loaded nachos with cheese and toppings",
                price: 249,
                image: "https://images.unsplash.com/photo-1541592106381-b31e9677c0e5?w=300&h=200&fit=crop",
                isVeg: true,
                category: "Sides",
                rating: 4.5
            }
        ]
    },
    {
        id: 14,
        name: "Pizza Hut",
        image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&h=300&fit=crop",
        rating: 4.4,
        eta: "30-40 mins",
        deliveryFee: 25,
        tags: ["Pizza", "Italian", "Family"],
        cuisines: ["Pizza", "Italian"],
        costForTwo: 500,
        offer: "30% off on family combo",
        location: "Rohini",
        menu: [
            {
                id: 1401,
                name: "Pepperoni Feast",
                description: "Pizza loaded with pepperoni",
                price: 399,
                image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=300&h=200&fit=crop",
                isVeg: false,
                category: "Pizza",
                rating: 4.6
            },
            {
                id: 1402,
                name: "Veggie Supreme",
                description: "Pizza with assorted vegetables",
                price: 349,
                image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=300&h=200&fit=crop",
                isVeg: true,
                category: "Pizza",
                rating: 4.5
            },
            {
                id: 1403,
                name: "Garlic Knots",
                description: "Soft bread knots with garlic butter",
                price: 149,
                image: "https://images.unsplash.com/photo-1573140247632-f8fd74997d5c?w=300&h=200&fit=crop",
                isVeg: true,
                category: "Sides",
                rating: 4.4
            }
        ]
    },
    {
        id: 15,
        name: "Haldiram's",
        image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=400&h=300&fit=crop",
        rating: 4.5,
        eta: "40-50 mins",
        deliveryFee: 35,
        tags: ["Indian", "Sweets", "Vegetarian"],
        cuisines: ["Indian", "Sweets", "Snacks"],
        costForTwo: 400,
        offer: "10% off on sweets",
        location: "Chandni Chowk",
        menu: [
            {
                id: 1501,
                name: "Gulab Jamun",
                description: "Sweet milk balls in sugar syrup",
                price: 199,
                image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=300&h=200&fit=crop",
                isVeg: true,
                category: "Sweets",
                rating: 4.7
            },
            {
                id: 1502,
                name: "Samosa",
                description: "Fried pastry with potato filling",
                price: 49,
                image: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=300&h=200&fit=crop",
                isVeg: true,
                category: "Snacks",
                rating: 4.6
            },
            {
                id: 1503,
                name: "Rasgulla",
                description: "Spongy cottage cheese balls in syrup",
                price: 149,
                image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=300&h=200&fit=crop",
                isVeg: true,
                category: "Sweets",
                rating: 4.5
            }
        ]
    }
];

export const tags = [
    "All",
    "North Indian",
    "Chinese",
    "Italian",
    "Fast Food",
    "South Indian",
    "Mughlai",
    "Biryani",
    "Punjabi",
    "Vegetarian",
    "Non-Veg",
    "Burgers",
    "Pizza",
    "Chicken",
    "Ice Cream",
    "Coffee",
    "Mexican",
    "Sweets",
    "Snacks",
    "Healthy",
    "Desserts"
];