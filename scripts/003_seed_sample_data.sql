-- Insert sample food items (these will be created by hotel users)
INSERT INTO public.food_items (hotel_id, name, description, category, quantity, unit, shelf_life_hours, estimated_servings, allergens, image_url) VALUES
-- Note: These will need actual hotel_id values from real users, this is just sample structure
('00000000-0000-0000-0000-000000000000', 'Vegetable Curry', 'Fresh mixed vegetable curry with aromatic spices', 'Main Course', 5, 'portions', 24, 15, ARRAY['contains dairy'], '/vegetable-curry-indian-food.png'),
('00000000-0000-0000-0000-000000000000', 'Fresh Bread & Pastries', 'Assorted fresh bread and pastries from morning batch', 'Bakery', 20, 'pieces', 12, 20, ARRAY['gluten', 'eggs'], '/fresh-bread-pastries-bakery.png'),
('00000000-0000-0000-0000-000000000000', 'Chicken Biryani', 'Aromatic basmati rice with tender chicken and spices', 'Main Course', 8, 'portions', 18, 24, ARRAY['contains dairy'], '/chicken-biryani.png'),
('00000000-0000-0000-0000-000000000000', 'Fresh Fruit Salad', 'Mixed seasonal fruits, perfect for healthy meals', 'Dessert', 10, 'bowls', 6, 10, ARRAY[], '/fresh-fruit-salad.png')
ON CONFLICT DO NOTHING;

-- Insert sample achievements
INSERT INTO public.achievements (user_id, type, title, description, icon) VALUES
('00000000-0000-0000-0000-000000000000', 'first_donation', 'First Hero', 'Made your first food donation', '🌟'),
('00000000-0000-0000-0000-000000000000', 'waste_warrior', 'Waste Warrior', 'Prevented 100kg of food waste', '⚔️'),
('00000000-0000-0000-0000-000000000000', 'community_champion', 'Community Champion', 'Fed 500+ people through donations', '🏆')
ON CONFLICT DO NOTHING;
