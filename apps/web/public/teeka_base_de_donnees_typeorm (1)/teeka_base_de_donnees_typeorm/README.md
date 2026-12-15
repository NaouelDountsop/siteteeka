# Base de données TEEKA — PostgreSQL + TypeORM

Ce dossier présente une première proposition de structure pour le catalogue en ligne de TEEKA.

## Décisions prises

- Catalogue de produits uniquement : aucune gestion de stock.
- Les prix ne sont pas affichés publiquement. Un prix interne facultatif peut être conservé dans `products.internal_price` et doit rester réservé à l'administration.
- Un seul compte administrateur est prévu dans l'application.
- Les caractéristiques techniques sont dynamiques : elles dépendent des catégories et peuvent varier d'un produit à l'autre.
- Les visiteurs peuvent envoyer une demande de prix via `price_inquiries`.

## Contenu

- `sql/schema.sql` : script PostgreSQL créant les tables et relations.
- `src/entities/` : exemples d'entités TypeORM correspondant au schéma.
- `docs/diagramme-relations.mmd` : diagramme Mermaid des principales relations.
- `docs/modele-donnees.md` : explication des tables.

## Tables principales

1. `admins` : compte d'administration.
2. `categories` : catégories et sous-catégories.
3. `brands` : marques.
4. `products` : fiches produits du catalogue.
5. `product_images` : images d'un produit.
6. `attributes` : définition des caractéristiques techniques.
7. `category_attributes` : caractéristiques proposées pour chaque catégorie.
8. `product_attribute_values` : valeurs des caractéristiques pour chaque produit.
9. `price_inquiries` : demandes de prix envoyées par les visiteurs.
10. `import_batches` : suivi des imports de catalogues.

## Points à valider avant la première migration

- La règle d'unicité des références : le schéma ne rend pas `reference` unique, afin de permettre de contrôler les éventuels doublons du fichier source sans bloquer l'import. Il faudra décider si une référence peut désigner plusieurs conditionnements/unités.
- Le prix interne est facultatif et non public. Si TEEKA ne souhaite pas conserver les prix dans la base, supprimer `internal_price`.
- Les catégories proposées devront être confirmées avec le catalogue réel de TEEKA.
- Les caractéristiques techniques ne sont pas préremplies : elles seront définies dans l'administration au fur et à mesure.

## Installation indicative

Dans le workspace backend, installer les dépendances compatibles avec la version de TypeORM choisie :

```bash
npm install typeorm pg reflect-metadata
```

Pour un projet TypeScript, activer `experimentalDecorators` et `emitDecoratorMetadata` dans `tsconfig.json`.

Ce ZIP est un modèle de conception et un point de départ. Il ne configure pas à lui seul la connexion PostgreSQL, l'authentification, les contrôleurs API, les validations métier ni le déploiement.
