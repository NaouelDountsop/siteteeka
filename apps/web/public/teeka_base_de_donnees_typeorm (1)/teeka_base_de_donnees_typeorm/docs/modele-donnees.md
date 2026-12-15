# Modèle de données TEEKA

## Vue d'ensemble

La base est organisée autour de `products`. Chaque produit appartient à une catégorie, peut être associé à une marque, possède plusieurs images et plusieurs valeurs de caractéristiques.

## Relations

- Une catégorie peut contenir plusieurs sous-catégories.
- Une catégorie peut contenir plusieurs produits.
- Une marque peut être associée à plusieurs produits.
- Un produit peut avoir plusieurs images.
- Les attributs techniques sont réutilisables entre catégories.
- `category_attributes` définit les caractéristiques pertinentes pour une catégorie.
- `product_attribute_values` stocke la valeur réelle d'une caractéristique pour un produit.
- Un produit peut recevoir plusieurs demandes de prix.
- Les imports de catalogue sont historisés dans `import_batches`.

## Exemple de caractéristiques

Pour la catégorie « Ordinateurs » :
- Processeur : Intel Core i5
- Mémoire RAM : 16 Go
- Stockage : 512 Go SSD
- Taille écran : 15,6 pouces

Pour la catégorie « Panneaux solaires » :
- Puissance : 550 W
- Type de cellule : monocristallin
- Tension : 24 V

Les exemples ci-dessus illustrent le fonctionnement ; ils ne prétendent pas décrire les articles du catalogue source.

## Prix sur demande

`products.internal_price` est facultatif et réservé à l'administration. L'API publique ne doit jamais renvoyer ce champ. Les visiteurs utilisent `price_inquiries` pour demander un prix.

## Pas de gestion de stock

Aucune table `stocks`, `warehouses`, `inventory` ou `stock_movements` n'est prévue, conformément au choix d'un catalogue uniquement.
