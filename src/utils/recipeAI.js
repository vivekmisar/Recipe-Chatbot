
// Mock AI logic ported from PHP
// This mimics the behavior of the original chatbot but in JavaScript

export const getRecipeResponse = async (message) => {
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 1000));

  const userMessage = message.toLowerCase();

  if (userMessage.includes('pancake')) {
    return `# Classic Pancakes Recipe

**Ingredients:**
- 1 1/2 cups all-purpose flour
- 3 1/2 teaspoons baking powder
- 1 teaspoon salt
- 1 tablespoon white sugar
- 1 1/4 cups milk
- 1 egg
- 3 tablespoons butter, melted
- 1 teaspoon vanilla extract (optional)

**Instructions:**
1. In a large bowl, sift together the flour, baking powder, salt, and sugar.
2. Make a well in the center and pour in the milk, egg, and melted butter; mix until smooth.
3. Heat a lightly oiled griddle or frying pan over medium-high heat.
4. Pour or scoop the batter onto the griddle, using approximately 1/4 cup for each pancake.
5. Cook until bubbles form on the surface, then flip and cook until browned on the other side.

Serve hot with maple syrup, fresh berries, or whipped cream!`;
  } 
  else if (userMessage.includes('pasta') || userMessage.includes('spaghetti')) {
    return `# Simple Spaghetti with Tomato Sauce

**Ingredients:**
- 1 pound (16 oz) spaghetti
- 2 tablespoons olive oil
- 1 onion, finely chopped
- 3 cloves garlic, minced
- 1 can (28 oz) crushed tomatoes
- 1 teaspoon dried basil
- 1 teaspoon dried oregano
- 1/2 teaspoon salt
- 1/4 teaspoon black pepper
- Grated Parmesan cheese for serving

**Instructions:**
1. Bring a large pot of salted water to a boil. Add spaghetti and cook until al dente (about 8-10 minutes).
2. Meanwhile, heat olive oil in a large skillet over medium heat.
3. Add onion and cook until soft and translucent, about 5 minutes.
4. Add garlic and cook for another 30 seconds until fragrant.
5. Add crushed tomatoes, basil, oregano, salt, and pepper.
6. Simmer the sauce for 10-15 minutes, stirring occasionally.
7. Drain the pasta and add it to the sauce. Toss to coat evenly.
8. Serve hot with grated Parmesan cheese on top.

Enjoy your homemade pasta!`;
  }
  else if (userMessage.includes('cookie')) {
    return `# Chocolate Chip Cookies

**Ingredients:**
- 1 cup (2 sticks) unsalted butter, softened
- 3/4 cup granulated sugar
- 3/4 cup packed brown sugar
- 2 large eggs
- 2 teaspoons vanilla extract
- 2 1/4 cups all-purpose flour
- 1 teaspoon baking soda
- 1/2 teaspoon salt
- 2 cups semi-sweet chocolate chips
- 1 cup chopped nuts (optional)

**Instructions:**
1. Preheat oven to 375°F (190°C).
2. In a large bowl, cream together the butter, granulated sugar, and brown sugar until smooth.
3. Beat in the eggs one at a time, then stir in the vanilla.
4. In a separate bowl, combine flour, baking soda, and salt.
5. Gradually add the dry ingredients to the wet mixture and mix well.
6. Fold in the chocolate chips (and nuts if using).
7. Drop by rounded tablespoons onto ungreased baking sheets.
8. Bake for 9-11 minutes or until golden brown.
9. Allow cookies to cool on the baking sheet for 2 minutes before transferring to wire racks.

Makes about 3 dozen cookies. Enjoy with a glass of cold milk!`;
  }
  else if (userMessage.includes('chicken')) {
    return `# Baked Lemon Herb Chicken

**Ingredients:**
- 4 chicken breasts, boneless and skinless
- 3 tablespoons olive oil
- 2 tablespoons lemon juice
- 3 cloves garlic, minced
- 1 teaspoon dried oregano
- 1 teaspoon dried thyme
- 1/2 teaspoon dried rosemary
- Salt and pepper to taste
- 1 lemon, sliced
- Fresh herbs for garnish (optional)

**Instructions:**
1. Preheat oven to 400°F (200°C).
2. In a small bowl, mix olive oil, lemon juice, garlic, oregano, thyme, rosemary, salt, and pepper.
3. Place chicken breasts in a baking dish and pour the marinade over them.
4. Rub the marinade all over the chicken to coat evenly.
5. Place lemon slices on top and around the chicken.
6. Bake for 25-30 minutes or until chicken is cooked through (internal temperature of 165°F).
7. Let rest for 5 minutes before serving.
8. Garnish with fresh herbs if desired.

Serve with roasted vegetables or a side salad for a complete meal!`;
  }
  else if (userMessage.includes('pizza')) {
    return `# Homemade Pizza

**Ingredients for the dough:**
- 2 1/4 teaspoons active dry yeast
- 1 teaspoon sugar
- 1 cup warm water (110°F/45°C)
- 2 1/2 cups all-purpose flour
- 2 tablespoons olive oil
- 1 teaspoon salt

**For the topping:**
- 1/2 cup pizza sauce
- 2 cups shredded mozzarella cheese
- 1/2 cup grated Parmesan cheese
- Toppings of your choice (pepperoni, mushrooms, bell peppers, etc.)
- 1 tablespoon Italian seasoning
- 1 tablespoon olive oil (to brush the crust)

**Instructions:**
1. In a small bowl, dissolve yeast and sugar in warm water. Let stand until creamy, about 10 minutes.
2. In a large bowl, combine flour and salt. Add the yeast mixture and olive oil. Mix until dough forms a smooth ball.
3. Knead on a floured surface for about 5 minutes.
4. Place in an oiled bowl, cover, and let rise in a warm place for 1 hour.
5. Preheat oven to 450°F (230°C).
6. Punch down dough and roll out on a floured surface to your desired thickness.
7. Transfer to a pizza pan or baking sheet.
8. Spread pizza sauce over the dough.
9. Sprinkle with cheeses and add your favorite toppings.
10. Brush the edges with olive oil and sprinkle with Italian seasoning.
11. Bake for 15-20 minutes or until crust is golden brown and cheese is bubbly.

Let cool for a few minutes before slicing. Enjoy your homemade pizza!`;
  }
  else if (userMessage.includes('salad')) {
    return `# Classic Caesar Salad

**Ingredients:**
- 1 large head romaine lettuce, washed and chopped
- 1 cup croutons
- 1/2 cup grated Parmesan cheese

**For the dressing:**
- 2 cloves garlic, minced
- 1 teaspoon anchovy paste (optional)
- 2 tablespoons fresh lemon juice
- 1 teaspoon Dijon mustard
- 1/2 teaspoon Worcestershire sauce
- 1/2 cup mayonnaise
- 1/4 cup olive oil
- Salt and black pepper to taste

**Instructions:**
1. In a small bowl, whisk together garlic, anchovy paste, lemon juice, mustard, and Worcestershire sauce.
2. Add mayonnaise and whisk until combined.
3. Slowly drizzle in olive oil while whisking continuously.
4. Season with salt and pepper to taste.
5. In a large bowl, place chopped romaine lettuce.
6. Pour the dressing over the lettuce and toss until well coated.
7. Add croutons and toss lightly.
8. Sprinkle with Parmesan cheese and serve immediately.

For a full meal, add grilled chicken or shrimp!`;
  }
  else {
    return "I'd be happy to help you with a recipe! Please ask me about specific dishes like pancakes, cookies, pasta, chicken, pizza, or salad. What would you like to cook today?";
  }
};
