function greetUser(name: string, title: string = "Mr./Ms."): string {
  return `Hello, ${title} ${name}!`;
}

console.log(greetUser("Keerthana"));
console.log(greetUser("Keerthana", "Ms."));
