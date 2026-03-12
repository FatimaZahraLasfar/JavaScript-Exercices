# Exercices JavaScript

Ce dépôt contient une série d'exercices réalisés en JavaScript dans le cadre des travaux pratiques de programmation.

Les programmes utilisent **Node.js** et le module `readline` pour lire les entrées utilisateur depuis le terminal.

## Prérequis

- Installer **Node.js**
- Utiliser un terminal (CMD, PowerShell ou Terminal VS Code)

## Exécution d'un programme

Pour exécuter un fichier JavaScript :

```bash
node nom_du_fichier.js
```
# Liste des exercices
## Exercice 1 : Conversion de températures
- Fonction degreC qui convertit une température en Fahrenheit vers Celsius.
- Formule utilisée :
```
tempC = (5/9) * (tempF - 32)
```
## Exercice 2 : Conversion de durées
- Fonction hjms qui convertit un nombre de secondes en :
- Formule utilisée :
```
- jours
- heures
- minutes
- secondes
```
## Exercice 2-bis : Amélioration du programme
- Amélioration du programme précédent :
- Formule utilisée :
```
- les valeurs nulles ne sont pas affichées
- gestion du singulier/pluriel des unités.
```
## Exercice 3 : Classer 3 nombres
- Programme permettant de trier trois nombres dans l'ordre croissant.
## Exercice 4 : Affichage de motifs (escaliers)
- triangle1 : Affichage d'un triangle avec la structure while.
- triangle2 : Affichage d'un triangle avec la structure for.
- Exemple :
```
*
**
***
****
*****
```
## Exercice 4-bis : Pyramide
- Affichage d'un motif pyramidal.
- Exemple :
```
   *
  ***
 *****
*******
```
## Exercice 5 : Nombre premier
- Programme permettant de vérifier si un nombre est premier.
- Un nombre premier possède exactement deux diviseurs : 1 et lui-même.
## Exercice 6 : Suite de Fibonacci
- Fibo1 : Calcule le nième terme de la suite de Fibonacci.
- Fibo2 : Trouve le premier terme de la suite supérieur à une valeur donnée et affiche son rang.
## Exercice 7 : Valeur approchée de la racine carrée
- Fonction Raca1 permettant de calculer une valeur approchée de √A en utilisant une méthode itérative.
- Condition d'arrêt :
```
|u² - A| < 10⁻⁶
```
