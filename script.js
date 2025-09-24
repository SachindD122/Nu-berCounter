let box = document.querySelector("#box");
let btn = document.querySelector("#btn");
let p1 = document.querySelector("#p1");
let sum = 0;
let n = 1;
btn.addEventListener('click', () => {
 for (let i = 1; i <= n; i++) {
  sum = sum + i;
  box.innerHTML = sum;
  sum = 0;
  box.style.fontSize = '42px';
  box.style.color = '#ddd';
 }
 n++;

})

let box1 = document.querySelector("#box1");
let btn1 = document.querySelector("#btn1");
btn1.addEventListener('click', () => {
 const elem = document.createElement('div');
 elem.innerHTML = box.innerHTML;
 box1.appendChild(elem);
 box1.style.fontSize = '42px';
 box1.style.color = '#ddd';
 box1.style.display = 'flex';
 box1.style.gap = '10px';
});

let reset = document.querySelector("#reset");
reset.addEventListener('click', () => {
 box.innerHTML = 0;
 box.style.fontSize = '42px';
 box.style.color = '#ddd';
})

let nagitive = document.querySelector('#nagetive');
nagitive.addEventListener('click', () => {
 if (n > -100) {
  n--;
  box.innerHTML = n;
  box.style.fontSize = '42px';
  box.style.color = '#ddd';
 }
})