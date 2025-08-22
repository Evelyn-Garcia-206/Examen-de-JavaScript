Array.prototype.myOwnReduce = function(callback, initialValue = 0) {
  let accumulator = initialValue;
  for (let i = 0; i < this.length; i++) {
    accumulator = callback(accumulator, this[i]);
  }
  return accumulator;
};

function ejecutarReduce() {
  const input = document.getElementById("input3").value;
  const array = input.split(',').map(num => parseFloat(num));
  const callback = (acc, current) => acc + current;
  const result = array.myOwnReduce(callback);
  document.getElementById("output3").textContent = `Resultado: ${result}`;
}
