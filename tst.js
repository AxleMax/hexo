const rate = (r) => '★★★★★☆☆☆☆☆'.slice(5 - r, 10 - r)
console.log(rate(3))
const two = (n) => (n & (n - 1)) === 0
console.log(two(1),two(2),two(4),two(5),two(7))