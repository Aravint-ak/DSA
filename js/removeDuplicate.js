// Get only duplicate values

const arr = [1, 2, 3, 2, 4, 1, 2];

function duplicates(arr) {
  let result = [];
  let duplicate = [];

  arr.forEach((a) => {
    if (result.includes(a)) {
      if (!duplicate.includes(a)) {
        duplicate.push(a);
      }
    } else {
      result.push(a);
    }
  });

  return duplicate;
}

console.log(duplicates(arr));