function captercaractere(str) {
    return str.length;
},,,

function capitaliserMots(phrase) {
    return phrase.split(' ').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
}

// **Fonction du tableau

// **Trouver le maximum et le minimum:**
function trouverMaxMin(arr) {
    if (arr.length === 0) return null;
    let max = arr[0];
    let min = arr[0];
    for (let i = 1; i < arr.length; i++) {
        if (arr[i] > max) max = arr[i];
        if (arr[i] < min) min = arr[i];
    }
    return { max, min };
}
//  **Filtre un tableau(garde les nombres > 10 ):**
function filtrerTableau(arr) {
    return arr.filter(el => el > 10); // tu peux changer 10 par n'importe quelle valeur 
}

// 3. Fonction Mathematique

// **factorielle ($ n! $) :**
function factorielle(n) {
    if (n < 0) return null;
    if (n === 0) return 1;
    return n * factorielle(n - 1);
}

// **verification des nombres premiers :**
function estPremier(n) {
    if (n <= 1) return false;
    if (n <= 3) return true;
    if (n % 2 === 0 || n % 3 === 0) return false;
    for (let i = 5; i * i <= n; i += 6) {
        if (n % i === 0 || n % (i + 2) === 0) return false;
    }
    return true;
}



