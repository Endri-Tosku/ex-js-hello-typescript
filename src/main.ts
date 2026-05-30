const message: string = "Hello TypeScript";

console.log(message);

// ! mi serve a dire a TypeScript che sono sicuro che l'elemento con id 'app' esiste nel DOM, quindi non restituirà null.
document.querySelector('#app')!.innerHTML = `
  <h1>${message}</h1>
`;