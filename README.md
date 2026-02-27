# Sporadic Structures

Interactive explorer for the 26 sporadic simple groups: Steiner systems, group relationships, and Monstrous Moonshine.

## Visualizations

### Steiner System S(5,8,24) & Golay Code
24 points on a circle. Select any 5 to find the unique octad (block of 8) containing them, demonstrating the defining property of S(5,8,24). All 759 octads are generated from the extended binary Golay code.

### Sporadic Group Landscape
Force-directed graph of all 26 sporadic groups with involvement (subquotient) relations. The Happy Family (20 groups involved in the Monster) and the 6 Pariahs are color-coded. Click groups for details; drag to rearrange.

### Monstrous Moonshine
Visualizes the connection between j-function coefficients and Monster representation dimensions. The famous observation 196884 = 196883 + 1 and its generalizations are shown with decomposition into Monster irreducible representations.

## Usage

Open `index.html` in a browser. No build step required.

## Tech

- D3.js v7
- Vanilla JavaScript (ES modules)
- Golay code generator matrix for octad computation

## License

MIT
