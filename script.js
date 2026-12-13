const recipes = [
  {
    id: 1,
    title: "Creamy Spaghetti Carbonara",
    description: "A classic Italian pasta dish with eggs, cheese, and pancetta",
    image: "https://storage.googleapis.com/uxpilot-auth.appspot.com/c987e47793-062e728ad4ccc343589c.png",
    rating: 4.8,
    reviews: 234,
    prepTime: 15,
    cookTime: 20,
    servings: 4,
    difficulty: "Easy",
    cuisine: "Italian",
    ingredients: [
      "400g spaghetti pasta",
      "150g pancetta or beef bacon, diced",
      "3 large whole eggs plus 1 egg yolk",
      "100g freshly grated Pecorino Romano or Parmesan",
      "2 cloves garlic, lightly crushed",
      "Freshly cracked black pepper and sea salt"
    ],
    instructions: [
      "Bring a large pot of salted water to a boil and cook the spaghetti until al dente.",
      "Whisk eggs, extra yolk, grated cheese, and plenty of black pepper in a bowl until smooth.",
      "Crisp the diced pancetta with garlic in a wide skillet over medium heat, then discard garlic.",
      "Reserve half a cup of pasta water, drain spaghetti, and toss it off-heat with the pancetta.",
      "Pour in the egg and cheese mixture while tossing rapidly, adding splashes of pasta water until glossy."
    ],
    nutrition: {
      calories: "520 kcal",
      protein: "28g",
      carbs: "62g",
      fat: "18g",
      fiber: "3g",
      sodium: "680mg"
    },
    tips: [
      "Use room temperature eggs for a smoother sauce consistency.",
      "Always remove the skillet from direct heat before adding the egg mixture so it does not scramble.",
      "Grate the cheese finely so it melts effortlessly into the starchy pasta water."
    ]
  },
  {
    id: 2,
    title: "Classic Beef Lasagna",
    description: "Rich layered pasta with slow-simmered meat ragu, creamy bechamel, and melted mozzarella",
    image: "https://images.unsplash.com/photo-1574894709920-11b28e7367e3?auto=format&fit=crop&w=900&q=80",
    rating: 4.9,
    reviews: 412,
    prepTime: 30,
    cookTime: 45,
    servings: 6,
    difficulty: "Medium",
    cuisine: "Italian",
    ingredients: [
      "12 lasagna pasta sheets",
      "600g minced beef",
      "700ml crushed tomatoes and 2 tbsp tomato paste",
      "500ml creamy bechamel sauce",
      "250g shredded mozzarella and 80g parmesan",
      "1 finely chopped onion, 3 garlic cloves, olive oil, and Italian herbs"
    ],
    instructions: [
      "Saute onion and garlic in olive oil, brown the minced beef, and simmer with tomatoes for 25 minutes.",
      "Prepare a smooth bechamel sauce with butter, flour, warm milk, and a pinch of nutmeg.",
      "Spread a thin layer of meat sauce in a baking dish, then layer pasta sheets, ragu, bechamel, and cheese.",
      "Repeat the layers three times and finish with mozzarella and parmesan on top.",
      "Bake at 190°C for 35 to 45 minutes until bubbling and golden, then rest 15 minutes before slicing."
    ],
    nutrition: {
      calories: "640 kcal",
      protein: "36g",
      carbs: "54g",
      fat: "30g",
      fiber: "4g",
      sodium: "790mg"
    },
    tips: [
      "Let the baked lasagna rest for at least 15 minutes so the layers hold clean slices.",
      "Cover with foil for the first 25 minutes of baking to keep the top cheese from browning too early."
    ]
  },
  {
    id: 3,
    title: "Chicken Tikka Masala",
    description: "Tender marinated chicken pieces simmered in a velvety spiced tomato and cream sauce",
    image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=900&q=80",
    rating: 4.9,
    reviews: 389,
    prepTime: 25,
    cookTime: 30,
    servings: 4,
    difficulty: "Medium",
    cuisine: "Indian",
    ingredients: [
      "700g boneless chicken thighs, cut into bite-sized pieces",
      "150g plain Greek yogurt",
      "2 tbsp garam masala, 1 tbsp cumin, 1 tbsp paprika, and turmeric",
      "400g tomato puree",
      "150ml heavy cooking cream",
      "1 diced onion, grated ginger, 4 garlic cloves, and fresh cilantro"
    ],
    instructions: [
      "Marinate chicken with yogurt, lemon juice, garlic, ginger, and half the spices for at least 20 minutes.",
      "Sear the marinated chicken in a hot pan until lightly charred, then set aside.",
      "Cook diced onions until golden, stir in remaining spices and tomato puree, and simmer 12 minutes.",
      "Return the chicken to the sauce, pour in heavy cream, and simmer gently for 10 minutes.",
      "Garnish with fresh cilantro and serve hot alongside basmati rice or warm naan."
    ],
    nutrition: {
      calories: "560 kcal",
      protein: "41g",
      carbs: "22g",
      fat: "34g",
      fiber: "4g",
      sodium: "620mg"
    },
    tips: [
      "Boneless chicken thighs stay noticeably juicier than chicken breasts in rich curries.",
      "Toast the dry spices for 30 seconds before adding tomato puree to unlock deeper aroma."
    ]
  },
  {
    id: 4,
    title: "Herb Butter Grilled Salmon",
    description: "Pan-seared salmon fillets glazed with garlic, lemon juice, and fresh dill butter",
    image: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=900&q=80",
    rating: 4.7,
    reviews: 198,
    prepTime: 10,
    cookTime: 15,
    servings: 2,
    difficulty: "Easy",
    cuisine: "Mediterranean",
    ingredients: [
      "2 fresh salmon fillets (200g each)",
      "2 tbsp unsalted butter and 1 tbsp olive oil",
      "2 cloves minced garlic",
      "Juice and zest of 1 fresh lemon",
      "2 tbsp chopped fresh dill and parsley",
      "Sea salt, cracked black pepper, and asparagus spears"
    ],
    instructions: [
      "Pat salmon fillets dry with paper towels and season generously with salt and pepper.",
      "Heat olive oil in a skillet over medium-high heat and place salmon skin-side down for 5 minutes.",
      "Flip the fillets, add butter, garlic, and lemon juice to the pan, and baste continuously for 3 minutes.",
      "Remove from heat, sprinkle with fresh dill and lemon zest, and serve with roasted asparagus."
    ],
    nutrition: {
      calories: "470 kcal",
      protein: "39g",
      carbs: "8g",
      fat: "31g",
      fiber: "3g",
      sodium: "430mg"
    },
    tips: [
      "Patting the salmon skin completely dry ensures a crisp, golden crust without sticking.",
      "Avoid overcooking; pull the salmon off the heat when the center is still slightly translucent."
    ]
  },
  {
    id: 5,
    title: "Authentic Egyptian Koshary",
    description: "Hearty layers of rice, brown lentils, pasta, and chickpeas topped with spiced tomato sauce and crispy onions",
    image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=900&q=80",
    rating: 4.9,
    reviews: 512,
    prepTime: 25,
    cookTime: 35,
    servings: 5,
    difficulty: "Medium",
    cuisine: "Egyptian",
    ingredients: [
      "1.5 cups Egyptian short-grain rice and 1/2 cup vermicelli",
      "1 cup brown lentils, rinsed",
      "2 cups small elbow macaroni and ditalini pasta",
      "1 can cooked chickpeas",
      "3 large onions thinly sliced for crispy topping",
      "500ml tomato sauce, 4 garlic cloves, white vinegar, cumin, and coriander"
    ],
    instructions: [
      "Fry thinly sliced onions in vegetable oil until deep golden and crispy, then drain on paper towels.",
      "Boil lentils until tender, and separately cook the small pasta shapes in salted water.",
      "Toast vermicelli in a spoonful of onion oil, add rice and lentil water, and cook until fluffy.",
      "Simmer crushed garlic with vinegar, cumin, coriander, and tomato sauce for 15 minutes.",
      "Layer rice, lentils, and pasta in a bowl, ladle tomato sauce on top, and finish with chickpeas and crispy onions."
    ],
    nutrition: {
      calories: "590 kcal",
      protein: "21g",
      carbs: "98g",
      fat: "12g",
      fiber: "11g",
      sodium: "540mg"
    },
    tips: [
      "Use the flavorful oil left from frying the onions to cook your rice and tomato sauce.",
      "Dust the sliced onions lightly with cornstarch before frying for extra crunch."
    ]
  },
  {
    id: 6,
    title: "Spiced Beef Shawarma Bowl",
    description: "Warm aromatic beef strips served over yellow basmati rice with garlic toum and fresh pickles",
    image: "https://images.unsplash.com/photo-1529006557810-274b9b2fc783?auto=format&fit=crop&w=900&q=80",
    rating: 4.8,
    reviews: 276,
    prepTime: 20,
    cookTime: 15,
    servings: 3,
    difficulty: "Easy",
    cuisine: "Middle Eastern",
    ingredients: [
      "500g thinly sliced sirloin or ribeye beef",
      "2 tbsp shawarma spice blend, 1 tbsp olive oil, and 2 tbsp lemon juice",
      "2 cups cooked turmeric basmati rice",
      "1 cup diced cucumbers, tomatoes, and red onion",
      "4 tbsp creamy garlic sauce or tahini dressing",
      "Sliced pickled turnips and fresh parsley"
    ],
    instructions: [
      "Toss thin beef strips with shawarma spices, olive oil, lemon juice, and salt.",
      "Sear the beef in a smoking-hot cast-iron skillet for 6 to 8 minutes until browned at the edges.",
      "Divide warm yellow basmati rice into bowls and arrange the seared beef alongside fresh diced veggies.",
      "Drizzle generously with garlic sauce and top with pickled turnips and chopped parsley."
    ],
    nutrition: {
      calories: "545 kcal",
      protein: "37g",
      carbs: "52g",
      fat: "20g",
      fiber: "4g",
      sodium: "610mg"
    },
    tips: [
      "Slice the beef slightly frozen so you can cut paper-thin, restaurant-style strips.",
      "Cook the beef in a single layer without crowding the pan so it sears instead of steaming."
    ]
  },
  {
    id: 7,
    title: "Creamy Wild Mushroom Risotto",
    description: "Slow-stirred Arborio rice infused with roasted mushrooms, thyme, and aged parmesan",
    image: "https://images.unsplash.com/photo-1476124369491-e7addf5db371?auto=format&fit=crop&w=900&q=80",
    rating: 4.7,
    reviews: 184,
    prepTime: 15,
    cookTime: 30,
    servings: 4,
    difficulty: "Medium",
    cuisine: "Italian",
    ingredients: [
      "300g Arborio risotto rice",
      "350g mixed cremini and shiitake mushrooms, sliced",
      "1 liter warm vegetable or chicken stock",
      "1 finely diced shallot and 2 garlic cloves",
      "70g grated Parmesan cheese and 2 tbsp cold butter",
      "Fresh thyme leaves, olive oil, and black pepper"
    ],
    instructions: [
      "Saute sliced mushrooms with thyme in olive oil until deeply browned, then transfer to a plate.",
      "Soften diced shallot and garlic in the same pan, then toast the Arborio rice for 2 minutes.",
      "Add warm stock one ladle at a time, stirring gently until each addition is absorbed.",
      "After 20 minutes when rice is creamy yet al dente, fold in mushrooms, cold butter, and parmesan."
    ],
    nutrition: {
      calories: "490 kcal",
      protein: "16g",
      carbs: "66g",
      fat: "17g",
      fiber: "4g",
      sodium: "650mg"
    },
    tips: [
      "Keep your stock simmering in a separate pot; cold liquid slows down starch release.",
      "Beat cold butter and parmesan in off-heat at the very end for a glossy restaurant finish."
    ]
  },
  {
    id: 8,
    title: "Teriyaki Glazed Chicken Bowl",
    description: "Juicy pan-seared chicken coated in sticky homemade soy-ginger glaze over steamed rice",
    image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=900&q=80",
    rating: 4.8,
    reviews: 310,
    prepTime: 15,
    cookTime: 15,
    servings: 3,
    difficulty: "Easy",
    cuisine: "Japanese",
    ingredients: [
      "550g boneless chicken thighs, cut into chunks",
      "4 tbsp low-sodium soy sauce and 2 tbsp honey",
      "1 tbsp mirin or rice vinegar and 1 tsp sesame oil",
      "1 tsp grated fresh ginger and 1 minced garlic clove",
      "2 cups steamed jasmine rice and 1 cup steamed broccoli",
      "Toasted sesame seeds and sliced scallions"
    ],
    instructions: [
      "Whisk soy sauce, honey, rice vinegar, sesame oil, ginger, and garlic in a small bowl.",
      "Cook chicken pieces in a lightly oiled skillet over medium-high heat for 7 minutes until golden.",
      "Pour the teriyaki sauce into the skillet and bubble for 3 minutes until thick and glossy.",
      "Serve over steamed jasmine rice with broccoli florets, sesame seeds, and sliced scallions."
    ],
    nutrition: {
      calories: "510 kcal",
      protein: "38g",
      carbs: "58g",
      fat: "13g",
      fiber: "3g",
      sodium: "720mg"
    },
    tips: [
      "Watch the pan closely once the honey glaze goes in so the sugars caramelize without burning.",
      "Toast white sesame seeds in a dry pan for 60 seconds for a richer nutty crunch."
    ]
  }
];

let currentIndex = 0;

const mealImage = document.getElementById("meal-image");
const mealRating = document.getElementById("meal-rating");
const mealReviews = document.getElementById("meal-reviews");
const prepTimeEl = document.getElementById("prep-time");
const cookTimeEl = document.getElementById("cook-time");
const servingsEl = document.getElementById("servings");
const mealDifficulty = document.getElementById("meal-difficulty");
const mealCuisine = document.getElementById("meal-cuisine");
const mealTitle = document.getElementById("meal-title");
const mealDescription = document.getElementById("meal-description");
const prepWarning = document.getElementById("prep-warning");
const ingredientsList = document.getElementById("ingredients-list");
const instructionsList = document.getElementById("instructions-list");
const nutritionGrid = document.getElementById("nutrition-grid");
const tipsList = document.getElementById("tips-list");
const randomBtn = document.getElementById("random-btn");
const tabButtons = document.querySelectorAll(".tab-btn");
const tabPanels = document.querySelectorAll(".tab-panel");

function getRandomRecipeIndex() {
  if (recipes.length <= 1) {
    return 0;
  }
  let nextIndex = currentIndex;
  while (nextIndex === currentIndex) {
    nextIndex = Math.floor(Math.random() * recipes.length);
  }
  return nextIndex;
}

function updateDifficultyBadge(difficulty) {
  mealDifficulty.textContent = difficulty;
  mealDifficulty.className = "badge";
  if (difficulty === "Easy") {
    mealDifficulty.classList.add("badge-easy");
  } else if (difficulty === "Medium") {
    mealDifficulty.classList.add("badge-medium");
  } else {
    mealDifficulty.classList.add("badge-hard");
  }
}

function renderIngredients(items) {
  ingredientsList.innerHTML = items
    .map(function (item, index) {
      return `
        <li class="ingredient-item">
          <span class="ingredient-num">${index + 1}</span>
          <span>${item}</span>
        </li>
      `;
    })
    .join("");
}

function renderInstructions(steps) {
  instructionsList.innerHTML = steps
    .map(function (step, index) {
      return `
        <li class="instruction-item">
          <span class="instruction-num">${index + 1}</span>
          <p class="instruction-text">${step}</p>
        </li>
      `;
    })
    .join("");
}

function renderNutrition(nutrition) {
  const metrics = [
    { label: "Calories", value: nutrition.calories, icon: "fa-fire", style: "nut-cal" },
    { label: "Protein", value: nutrition.protein, icon: "fa-dumbbell", style: "nut-pro" },
    { label: "Carbohydrates", value: nutrition.carbs, icon: "fa-wheat-awn", style: "nut-carb" },
    { label: "Fat", value: nutrition.fat, icon: "fa-droplet", style: "nut-fat" },
    { label: "Fiber", value: nutrition.fiber, icon: "fa-seedling", style: "nut-fib" },
    { label: "Sodium", value: nutrition.sodium, icon: "fa-cube", style: "nut-sod" }
  ];

  nutritionGrid.innerHTML = metrics
    .map(function (metric) {
      return `
        <div class="nutrition-card">
          <div class="nutrition-left">
            <div class="nutrition-icon ${metric.style}">
              <i class="fa-solid ${metric.icon}"></i>
            </div>
            <span class="nutrition-label">${metric.label}</span>
          </div>
          <strong class="nutrition-value">${metric.value}</strong>
        </div>
      `;
    })
    .join("");
}

function renderTips(tips) {
  tipsList.innerHTML = tips
    .map(function (tip) {
      return `
        <div class="tip-card">
          <i class="fa-solid fa-circle-check tip-icon"></i>
          <p class="tip-text">${tip}</p>
        </div>
      `;
    })
    .join("");
}

function renderMeal(index) {
  currentIndex = index;
  const meal = recipes[currentIndex];

  mealImage.src = meal.image;
  mealImage.alt = meal.title;
  mealRating.textContent = meal.rating.toFixed(1);
  mealReviews.textContent = `(${meal.reviews} reviews)`;
  prepTimeEl.textContent = `${meal.prepTime} min`;
  cookTimeEl.textContent = `${meal.cookTime} min`;
  servingsEl.textContent = `${meal.servings} people`;
  mealCuisine.textContent = meal.cuisine;
  mealTitle.textContent = meal.title;
  mealDescription.textContent = meal.description;

  updateDifficultyBadge(meal.difficulty);

  if (meal.prepTime + meal.cookTime > 45) {
    prepWarning.classList.remove("hidden");
  } else {
    prepWarning.classList.add("hidden");
  }

  renderIngredients(meal.ingredients);
  renderInstructions(meal.instructions);
  renderNutrition(meal.nutrition);
  renderTips(meal.tips);
}

function switchTab(targetTab) {
  tabButtons.forEach(function (btn) {
    if (btn.dataset.tab === targetTab) {
      btn.classList.add("active");
    } else {
      btn.classList.remove("active");
    }
  });

  tabPanels.forEach(function (panel) {
    if (panel.id === `panel-${targetTab}`) {
      panel.classList.add("active");
    } else {
      panel.classList.remove("active");
    }
  });
}

randomBtn.addEventListener("click", function () {
  const nextIndex = getRandomRecipeIndex();
  renderMeal(nextIndex);
});

tabButtons.forEach(function (btn) {
  btn.addEventListener("click", function () {
    switchTab(btn.dataset.tab);
  });
});

renderMeal(0);
