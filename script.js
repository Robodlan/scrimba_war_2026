const people = [
    { name: "Jack", hasPet: true },
    { name: "Jill", hasPet: false },
    { name: "Alice", hasPet: true },
    { name: "Bob", hasPet: false },
]

 function filterArray(array, callback) {
    const resultingArray = []
     for (let item of array) {
        const f = callback(item)
        resultingArray.push(f)
     }
     
    return resultingArray
// Write your filtering logic here
}
console.log(filterArray())