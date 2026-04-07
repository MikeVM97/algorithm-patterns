// Problema 3 — Container With Most Water
// Descripción

// Se te da un array de enteros height.

// Cada elemento representa la altura de una línea vertical en una posición del eje X.

// Debes elegir dos líneas que junto con el eje X formen un contenedor capaz de almacenar la mayor cantidad de agua posible.

// Devuelve el área máxima de agua que puede contener.

// Ejemplo
// Input:
// height = [1,8,6,2,5,4,8,3,7]
// Output:
// 49

// Visualización:
// 1   8   6   2   5   4   8   3   7
// |   |   |   |   |   |   |   |   |

// 8                     7
// |                     |
// |                     |
// |                     |
// |_____________________|

// El contenedor tiene:
// altura = 7
// ancho = 7
// area = 49

// Como se calcula el agua:
// area = min(height[left], height[right]) * distancia
// Porque el agua solo puede subir hasta la línea más baja.

// Ejemplo:
// 5     8
// |     |
// |_____|   ← agua solo hasta 5

// Restricciones:
// 2 ≤ height.length ≤ 100000
// 0 ≤ height[i] ≤ 10000

function maxArea(arr) {
  let left = 0;
  let right = arr.length - 1;

  let maxArea = 0;

  while (left < right) {
    const width = right - left;
    const h = Math.min(arr[left], arr[right]);

    const area = width * h;

    maxArea = Math.max(maxArea, area);

    if (arr[left] < arr[right]) {
      left++;
    } else {
      right--;
    }
  }

  return maxArea;
}

console.log(maxArea([1, 8, 6, 2, 5, 4, 8, 3, 7]));
console.log(maxArea([4, 3, 2, 1, 4]));
