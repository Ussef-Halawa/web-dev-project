// Recipes data
let recipesData = [
  {
    "image" : "./assets/images/image-waffle-desktop.jpg",
    "name": "Waffle with Berries",
    "category": "Waffle",
    "time": "30 min",
    "servings": "4 servings",
    "difficulty": "Easy",
    "ingredients": [
      "2 cups all-purpose flour",
      "2 tablespoons sugar",
      "4 teaspoons baking powder",
      "1/4 teaspoon salt",
      "2 eggs",
      "1 3/4 cups milk",
      "1/2 cup vegetable oil",
      "1 cup mixed berries",
      "Maple syrup for serving"
    ],
    "instructions": [
      "Preheat waffle iron according to manufacturer's instructions.",
      "In a large bowl, mix together flour, sugar, baking powder and salt.",
      "In another bowl, beat eggs and stir in milk and oil.",
      "Pour wet ingredients into dry ingredients and mix until just combined.",
      "Pour batter onto preheated waffle iron and cook until golden brown.",
      "Top with fresh berries and maple syrup."
    ]
  },
  {
    "image": "./assets/images/image-creme-brulee-desktop.jpg",
    "name": "Vanilla Bean Crème Brûlée",
    "category": "Crème Brûlée",
    "time": "45 min + chilling",
    "servings": "6 servings",
    "difficulty": "Medium",
    "ingredients": [
      "2 cups heavy cream",
      "1 vanilla bean, split lengthwise",
      "6 egg yolks",
      "1/2 cup granulated sugar, plus extra for topping",
      "1/4 teaspoon salt"
    ],
    "instructions": [
      "Preheat oven to 325°F (160°C).",
      "Heat cream with vanilla bean until it simmers, then remove from heat.",
      "Whisk egg yolks with sugar and salt until smooth.",
      "Slowly pour hot cream into egg mixture, whisking constantly.",
      "Strain mixture and divide among ramekins.",
      "Bake in a water bath for 30-35 minutes until just set.",
      "Chill for at least 4 hours, then sprinkle sugar on top and caramelize with a torch."
    ]
  },
  {
    "image": "./assets/images/image-macaron-desktop.jpg",
    "name": "Macaron Mix of Five",
    "category": "Macaron",
    "time": "2 hours",
    "servings": "20 macarons",
    "difficulty": "Hard",
    "ingredients": [
      "1 3/4 cups powdered sugar",
      "1 cup almond flour",
      "3 egg whites (room temperature)",
      "1/4 cup granulated sugar",
      "Food coloring (optional)",
      "Buttercream or ganache for filling"
    ],
    "instructions": [
      "Sift powdered sugar and almond flour together twice.",
      "Beat egg whites until foamy, gradually add sugar and beat to stiff peaks.",
      "Fold dry ingredients into meringue carefully until lava-like consistency.",
      "Pipe circles onto parchment-lined baking sheets.",
      "Let sit for 30-60 minutes until surface is dry to touch.",
      "Bake at 300°F for 15-18 minutes.",
      "Cool completely and sandwich with filling."
    ]
  },
  {
    "image": "./assets/images/image-tiramisu-desktop.jpg",
    "name": "Classic Tiramisu",
    "category": "Tiramisu",
    "time": "40 min + chilling",
    "servings": "8 servings",
    "difficulty": "Easy",
    "ingredients": [
      "6 egg yolks",
      "3/4 cup sugar",
      "1 1/3 cups mascarpone cheese",
      "2 cups heavy cream",
      "2 cups strong espresso, cooled",
      "3 tablespoons coffee liqueur",
      "24 ladyfinger cookies",
      "Cocoa powder for dusting"
    ],
    "instructions": [
      "Whisk egg yolks and sugar until thick and pale.",
      "Add mascarpone and mix until smooth.",
      "Whip cream to stiff peaks and fold into mascarpone mixture.",
      "Combine espresso and coffee liqueur in a shallow dish.",
      "Quickly dip ladyfingers in coffee mixture and layer in dish.",
      "Spread half the mascarpone mixture over ladyfingers.",
      "Repeat layers and dust with cocoa powder.",
      "Refrigerate for at least 4 hours or overnight."
    ]
  },
  {
    "image": "./assets/images/image-baklava-desktop.jpg",
    "name": "Pistachio Baklava",
    "category": "Baklava",
    "time": "1 hour 30 min",
    "servings": "24 pieces",
    "difficulty": "Medium",
    "ingredients": [
      "1 package phyllo dough",
      "2 cups pistachios, finely chopped",
      "1 cup melted butter",
      "1 cup sugar",
      "1 cup water",
      "1/2 cup honey",
      "1 teaspoon vanilla extract",
      "1 teaspoon ground cinnamon"
    ],
    "instructions": [
      "Preheat oven to 350°F (175°C).",
      "Mix pistachios with cinnamon.",
      "Layer 8 sheets of phyllo in a buttered pan, brushing each with butter.",
      "Sprinkle pistachio mixture over phyllo.",
      "Repeat layers, ending with 8 sheets of phyllo on top.",
      "Cut into diamond shapes and bake for 50 minutes until golden.",
      "Make syrup by boiling sugar, water, honey and vanilla.",
      "Pour hot syrup over baked baklava and let cool completely."
    ]
  },
  {
    "image": "./assets/images/image-meringue-desktop.jpg",
    "name": "Lemon Meringue Pie",
    "category": "Pie",
    "time": "1 hour + chilling",
    "servings": "8 servings",
    "difficulty": "Medium",
    "ingredients": [
      "1 pre-baked pie crust",
      "1 1/2 cups sugar (divided)",
      "1/3 cup cornstarch",
      "1/4 teaspoon salt",
      "1 1/2 cups water",
      "3 egg yolks",
      "2 tablespoons butter",
      "1/2 cup lemon juice",
      "3 egg whites",
      "1/4 teaspoon cream of tartar"
    ],
    "instructions": [
      "Mix 1 cup sugar, cornstarch, and salt in a saucepan.",
      "Gradually stir in water and cook until thickened.",
      "Whisk egg yolks, then temper with hot mixture.",
      "Return to heat and cook for 2 minutes, stirring constantly.",
      "Remove from heat and stir in butter and lemon juice.",
      "Pour into baked pie crust.",
      "Beat egg whites with cream of tartar until foamy, add remaining sugar and beat to stiff peaks.",
      "Spread meringue over filling and bake at 350°F until golden."
    ]
  },
  {
    "image": "./assets/images/image-cake-desktop.jpg",
    "name": "Red Velvet Cake",
    "category": "Cake",
    "time": "1 hour",
    "servings": "12 servings",
    "difficulty": "Easy",
    "ingredients": [
      "2 1/2 cups all-purpose flour",
      "1 1/2 cups sugar",
      "1 teaspoon baking soda",
      "1 teaspoon salt",
      "1 teaspoon cocoa powder",
      "1 1/2 cups vegetable oil",
      "1 cup buttermilk",
      "2 eggs",
      "2 tablespoons red food coloring",
      "1 teaspoon vanilla extract",
      "Cream cheese frosting"
    ],
    "instructions": [
      "Preheat oven to 350°F (175°C) and grease two 9-inch cake pans.",
      "Mix flour, sugar, baking soda, salt, and cocoa powder.",
      "In another bowl, whisk oil, buttermilk, eggs, food coloring, and vanilla.",
      "Combine wet and dry ingredients until smooth.",
      "Divide batter between pans and bake for 30 minutes.",
      "Cool completely before frosting with cream cheese frosting."
    ]
  },
  {
    "image": "./assets/images/image-brownie-desktop.jpg",
    "name": "Salted Caramel Brownie",
    "category": "Brownie",
    "time": "45 min",
    "servings": "16 brownies",
    "difficulty": "Easy",
    "ingredients": [
      "1 cup butter",
      "2 1/4 cups sugar",
      "4 eggs",
      "1 1/4 cups cocoa powder",
      "1 teaspoon salt",
      "1 teaspoon vanilla extract",
      "1 1/2 cups all-purpose flour",
      "1 cup caramel sauce",
      "Sea salt for topping"
    ],
    "instructions": [
      "Preheat oven to 350°F (175°C) and line a 9x13 pan with parchment.",
      "Melt butter and stir in sugar until combined.",
      "Beat in eggs one at a time.",
      "Mix in cocoa powder, salt, and vanilla.",
      "Fold in flour until just combined.",
      "Pour half the batter into pan, drizzle with caramel, add remaining batter.",
      "Swirl caramel with a knife and sprinkle with sea salt.",
      "Bake for 30-35 minutes and cool before cutting."
    ]
  },
  {
    "image": "./assets/images/image-panna-cotta-desktop.jpg",
    "name": "Vanilla Panna Cotta",
    "category": "Panna Cotta",
    "time": "20 min + chilling",
    "servings": "6 servings",
    "difficulty": "Easy",
    "ingredients": [
      "2 cups heavy cream",
      "1 cup whole milk",
      "1/3 cup sugar",
      "1 vanilla bean or 2 teaspoons vanilla extract",
      "2 1/4 teaspoons unflavored gelatin",
      "3 tablespoons cold water",
      "Fresh berries for serving"
    ],
    "instructions": [
      "Sprinkle gelatin over cold water and let stand for 5 minutes.",
      "Heat cream, milk, sugar, and vanilla in a saucepan until steaming (don't boil).",
      "Remove from heat and whisk in softened gelatin until dissolved.",
      "Strain mixture and divide among 6 ramekins or glasses.",
      "Refrigerate for at least 4 hours until set.",
      "Serve with fresh berries or fruit compote."
    ]
  }
];

// Initialize the application
function init() {
  renderRecipes();
  setupEventListeners();
}

// Render recipes dynamically
function renderRecipes() {
  const recipesGrid = document.getElementById('recipesGrid');
  recipesGrid.innerHTML = '';

  recipesData.forEach((recipe, index) => {
    const recipeCard = document.createElement('div');
    recipeCard.className = 'recipe-card';
    recipeCard.innerHTML = `
      <div class="recipe-image-container">
        <img src="${recipe.image}" alt="${recipe.name}" class="recipe-image">
        
        <button class="view-recipe-btn" onclick="viewRecipe(${index})">
          <span>📖 View Recipe</span>
        </button>
      </div>
      
      <div class="recipe-info">
        <p class="recipe-category">${recipe.category}</p>
        <h3 class="recipe-name">${recipe.name}</h3>
        <p class="recipe-meta-text">⏱️ ${recipe.time} • 🍽️ ${recipe.servings}</p>
      </div>
    `;
    
    recipesGrid.appendChild(recipeCard);
  });
}

// View recipe details
function viewRecipe(index) {
  const recipe = recipesData[index];
  
  // Update popup content
  document.getElementById('popupImage').src = recipe.image;
  document.getElementById('popupImage').alt = recipe.name;
  document.getElementById('popupTitle').textContent = recipe.name;
  document.getElementById('popupCategory').textContent = recipe.category;
  document.getElementById('popupTime').textContent = recipe.time;
  document.getElementById('popupServings').textContent = recipe.servings;
  document.getElementById('popupDifficulty').textContent = recipe.difficulty;
  
  // Render ingredients
  const ingredientsList = document.getElementById('popupIngredients');
  ingredientsList.innerHTML = '';
  recipe.ingredients.forEach(ingredient => {
    const li = document.createElement('li');
    li.textContent = ingredient;
    ingredientsList.appendChild(li);
  });
  
  // Render instructions
  const instructionsList = document.getElementById('popupInstructions');
  instructionsList.innerHTML = '';
  recipe.instructions.forEach(instruction => {
    const li = document.createElement('li');
    li.textContent = instruction;
    instructionsList.appendChild(li);
  });
  
  // Show popup
  document.getElementById('popupOverlay').style.display = 'flex';
  document.body.style.overflow = 'hidden';
}

// Close popup
function closePopup() {
  document.getElementById('popupOverlay').style.display = 'none';
  document.body.style.overflow = 'auto';
}

// Setup event listeners
function setupEventListeners() {
  document.getElementById('closePopupBtn').addEventListener('click', closePopup);
  
  // Close popup when clicking outside
  document.getElementById('popupOverlay').addEventListener('click', (e) => {
    if (e.target.id === 'popupOverlay') {
      closePopup();
    }
  });
}

// Initialize app when DOM is loaded
document.addEventListener('DOMContentLoaded', init);