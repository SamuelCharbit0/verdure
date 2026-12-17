Partie 1 :

R1:L'état du thème sombre se trouve à la ligne 14 du fichier App.jsx
Lorsque l'utilisateur clique sur le bouton « Thème sombre ».
-La fonction basculerTheme() est appelée.
-Elle inverse la valeur de sombre grâce à setSombre(!sombre).
-React met à jour l'état et relance le rendu du composant App.
-La classe CSS de la div principale devient site sombre au lieu de site.
-Le CSS applique alors les couleurs du thème sombre à la page.

R2:La méthode map() parcourt le tableau plantes et exécute une fonction pour chaque élément du tableau.

Elle reçoit chaque plante individuellement, représentée par le paramètre plante.
Elle renvoie un élément JSX correspondant à une carte de plante (article).
Au final, map() renvoie un nouveau tableau contenant les 10 cartes de plantes.
La propriété key permet à React d'identifier chaque élément de la liste de manière unique grâce à "plante.id". Cela permet à React de suivre les éléments lorsqu'ils sont ajoutés, supprimés ou modifiés.

R3:L'étiquette affiche « Intermédiaire » grâce à l'objet LIBELLES, qui associe chaque valeur de difficulté à son libellé affiché :
facile devient « Facile ».
intermediaire devient « Intermédiaire ».
expert devient « Expert ».
Chaque carte obtient sa couleur grâce à la propriété couleur de chaque plante. Elle est appliquée directement avec style={{ backgroundColor: plante.couleur }}


R4:App
│
├── Header
│   ├── sombre
│   └── onBasculerTheme
│
├── Hero
│
├── Boutique
│   │
│   └── CartePlante
│       └── plante
│           (répété pour chaque plante avec map)
│
├── Panier
│
└── Footer
Header reçoit "sombre" pour connaître l'état du thème et "onBasculerTheme" pour le modifier.
CartePlante reçoit "plante" pour afficher les informations de chaque plante.
Hero et Footer n'ont pas besoin de props car leur contenu est fixe.

Partie 2 :

N1 : Celeste Ngola
N2 : Samuel Charbit
N3 : Celeste Ngola
N4 : Samuel Charbit
N5 : Celeste Ngola
N6 : Samuel Charbit