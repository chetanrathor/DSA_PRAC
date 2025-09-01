const n = 5

let count = 0
let mem = {
  0:0,
  1:1,
  2:1
}
function fib(n) {
  // count++;
  // if (n <= 1) return n
  // else {

  //   if(mem[n]){
  //     return mem[n]
  //   }else{
  //     const d = mem[n-2] + mem[n-1]
  //     mem[n] = d
  //     return d
  //   }

  // }


  for (let i = 2; i <=n; i++) {
    
    mem[i] = mem[i-1] + mem[i-2]
    
  }

  console.log('mem[n]', mem[n])
}

console.log(fib(7))
console.log('count', count)