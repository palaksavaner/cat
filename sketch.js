class Animal {
  constructor(br = "human", name = "nobody", lang = "silence") {
    // personal properties
    this.breed = br;
    this.name = name;
    this.language = lang;
  }

  talk() {
    print(this.language);
  }
}

function setup() {
  createCanvas(400, 400); 
  // create black cat
  let blackcat = new Animal("cat", "kiki", "meoww");
  blackcat.talk(); 
}