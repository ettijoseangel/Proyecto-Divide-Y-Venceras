function findMax(arr){
    //Primer caso base
    // Si el arreglo tiene un solo elemento,
    if(arr.length === 1){
        //es es el maximo
        return arr[0] ;
    }

    // Calculamos el punto medio y dividimos el arreglo en 2 mitades
    const mid = Math.floor(arr.length / 2);
    const left = arr.slice(0, mid);
    const right = arr.slice(mid);

    //Llamamos a través de la recursividad a la funcion para encontrar
    // el máximo en cada mitad
    const leftMax = findMax(left);
    const rightMax = findMax(right);

    // Comparamos los máximos obtenidos de ambas mitades
    // y retomamos el mayor de ellos
    return Math.max(leftMax, rightMax);
}

// Ejemplo de entrada
const numbers = [3, 8, 2, 10, 5, 7];
console.log(findMax(numbers)); // Salida esperada: 10