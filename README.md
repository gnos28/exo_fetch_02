# Exercice React : Pokémon-Liste

## Objectif

L'objectif de cet exercice est de vous familiariser avec la récupération de données depuis une API en utilisant `fetch` et `async/await` dans une application React. Vous afficherez une liste de Pokémon et leurs détails en utilisant la [PokéAPI](https://pokeapi.co/).

## Instructions

### Étape 1: Afficher une liste de Pokémon

1.  **Récupérer les données**: Dans le composant `App`, utilisez `useEffect` pour faire un appel `fetch` à la PokéAPI et récupérer la liste des 20 premiers Pokémon. L'URL pour cela est : `https://pokeapi.co/api/v2/pokemon`.
2.  **Stocker les données**: Utilisez `useState` pour stocker la liste des Pokémon dans le state de votre composant.
3.  **Afficher la liste**: Affichez les noms des Pokémon dans une liste non ordonnée (`<ul>`).

### Étape 2: Afficher les détails d'un Pokémon

1.  **Créer un nouveau composant**: Créez un composant `PokemonDetails` qui prendra en paramètre l'URL du Pokémon.
2.  **Récupérer les détails**: Dans le composant `PokemonDetails`, utilisez `useEffect` et `fetch` pour récupérer les détails du Pokémon à partir de l'URL fournie.
3.  **Afficher les détails**: Affichez le nom, l'image et les types du Pokémon. Vous pouvez trouver l'image dans `sprites.front_default`.

### Étape 3: Mettre en forme

Utilisez le fichier `App.css` pour styliser votre application. Vous pouvez, par exemple, afficher les Pokémon dans des cartes avec une bordure, une image et le nom.

## Bonus

-   Ajoutez un bouton "Charger plus" pour charger les 20 prochains Pokémon.
-   Ajoutez un champ de recherche pour filtrer les Pokémon par nom.

Bonne chance !