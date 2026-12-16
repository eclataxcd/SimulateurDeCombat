/*
//Exercice 1 
name = "Clara"
console.log(name)


// Exercice 2
age = 20
console.log("Mon nom est " + name + " et j'ai " + age + " ans.")

// Exercice 3
nb1 = 20
nb2 = 5

console.log(nb1+nb2)
console.log(nb1-nb2)
console.log(nb1*nb2)
console.log(nb1/nb2)

//Exercice 4
open = true
if (open) {
    console.log("La porte est ouverte")
} else {
    console.log("La porte est fermée")
}

//Exercice 5 

nameUser = prompt("Entrée votre prénom : ")

console.log("Votre prénom est " + nameUser)

// Exercice 6 
code = "5462" 
enterCode = prompt("Entrez votre code :")
if (code === enterCode) {
    console.log("Coffre ouvert")
} else {
    console.log("Coffre fermé")
}

// Exercice 1

function hello() {
    console.log("Hello Word !")
}
hello()

// Exercice 2
function hello2(name) {
    console.log("Bonjour "+ name)
}
hello2("clara")

// Exercice 3 
function add(A, B) {
    console.log(A+B)
}
add(2,5)

//Exercice 4
function add2(A, B, C) {
    if (C) {
        console.log(A+B)
    } else {
        console.log(A-B)
    }
    
}
add2(2,5,false)

//Exercice 5

function count() {
    for(let i = 1; i<6; i++ ) {
        console.log(i)
    }
}
count()

// Exercice 6 
function repeat() {
    word = prompt("Entrer un mot : ")
    for (let i = 0; i<5; i++) {
        console.log(word)
    }
}
repeat()


//Exercice 7 

function coffeMachine(client, water, coffee) {
    let moneyEarned = 0
    let totalClient = 1
    for (totalClient; totalClient<=client; totalClient++) {
        console.log("Préparation du café n°"+totalClient)
        if (water>=60 && coffee>=8) {
            console.log("Café distribué !")
            water-=60
            coffee-=8
            moneyEarned+=1.45
            console.log("Eau restant : "+water + "ml, Café restant : "+coffee+"g, Argent gagné : "+moneyEarned+"€")
        } else {
            console.log("Le café n'a pas pu être préparé")
            break
        }
    }
    let notServed = (client-totalClient)+1

    console.log("Nombre de café distibrué : " + (totalClient-1) +", client non servis : "+ notServed+", Eau restante : "+water+"ml, café moulu restant : "+coffee+"g, argent gagné : "+moneyEarned+"€")
}

let client = 6
let waterStock = 100
let coffeeStock = 800
coffeMachine(client, waterStock, coffeeStock)



//Exercice 1 

let colors = ['black', 'gray', 'white']
colors.forEach(color => {
    console.log(color)
});


// Exercice 2 
colors.push("purple")
colors.splice(1,1)
colors.forEach(color => {
    console.log(color)
});

// Exercice 3 

let apples = ["Pomme rouge", "Pomme verte", "Pomme jaune","Pomme rouge", "Pomme jaune","Pomme rouge", "Pomme verte", "Pomme verte","Pomme rouge","Pomme jaune"] 

let countGreen = 0
let countRed = 0
let countYellow = 0
apples.forEach(apple => {
    switch (apple) {
        case "Pomme rouge":
            countRed++
            break;
        case "Pomme verte":
            countGreen++
            break;
        case "Pomme jaune":
            countYellow++
            break;
    
        default:
            break;
    }
});

console.log("Nombre de pommes vertes : "+countGreen+", rouges : "+countRed+", jaunes : "+countYellow)


// Exercice 4

let person1 = {
    name: "Clara",
    age: 20,
    sentMsg: false
}

// Exercice 5

let person2 = {
    name: "Matéo",
    age: 20,
    sentMsg: false
}

let person3 = {
    name: "David",
    age: 19,
    sentMsg: false
}

let person4 = {
    name: "Margaux",
    age: 10,
    sentMsg: false
}

let peoples = [person1,person2,person3,person4]


// Exercice 6

function sendInvitation(peopleToInvite) {
    let minors = []
    peopleToInvite.forEach(person => {
        if (person.age>=18) {
            person.sentMsg = true
            console.log(person.sentMsg)
        } else {
            minors.push(person.name)
        }
    });
    console.log("Tous les messages ont été envoyés, sauf aux personnes mineures suivantes :")
    minors.forEach(name => {
        console.log(name)
    });
}

sendInvitation(peoples)
*/

// Exercice noté

let character1 = {
  name: "Kris",
  life: 200,
  attack: 100,
  precision: 0.6,
};

let character2 = {
  name: "Le Titan",
  life: 500,
  attack: 100,
  precision: 0.25,
};

function attack(chara1, chara2) {
  chara2.life -= chara1.attack;
}

function precision(chara) {
  let random = Math.random();
  if (random < chara.precision) {
    return true;
  } else {
    return false;
  }
}

function pause(milliseconds) {
  return new Promise((resolve) => setTimeout(resolve, milliseconds));
}

function changeTxt(newTxt) {
    let txtCombat = document.getElementById("combatInfo")
    txtCombat.innerHTML = newTxt;
}

function changePv(ch1, ch2) {
    let txt = document.getElementById("pv1")
    txt.innerHTML = ch1;
    let txt2 = document.getElementById("pv2")
    txt2.innerHTML = ch2;
}

async function playGame() {
  let round = 0;
  while (character1.life > 0 && character2.life > 0) {
    round++;
    let txt = "Tour " + round;
    console.log(txt);
    changeTxt(txt)
    if (round % 2 == 0) {
      if (precision(character1)) {
        await pause(1000);
        attack(character1, character2);
        let txt = character1.name + " attaque"
        console.log(txt);
        changeTxt(txt);
        let img = document.getElementById("img2")
        img.classList.toggle("takeDamage")
        await pause(500);
        img.classList.toggle("takeDamage")
      } else {
        await pause(1000);
        let txt = character1.name + " n'a pas attaqué";
        console.log(txt);
        changeTxt(txt);
      }
    } else {
      if (precision(character2)) {
        await pause(1000);
        attack(character2, character1);
        let txt = character2.name + " attaque"
        console.log(txt);
        changeTxt(txt)
        let img = document.getElementById("img1")
        img.classList.toggle("takeDamage")
        await pause(500);
        img.classList.toggle("takeDamage")
      } else {
        await pause(1000);        
        let txt = character2.name + " n'a pas attaqué"
        console.log(txt);
        changeTxt(txt)
      }
    }
    let txt1 = character1.life + " PV"
    let txt2 = character2.life + " PV"
    changePv(txt1, txt2)
    await pause(1000);
    console.log(character1.name + ": " + character1.life + " points de vie");
    console.log(character2.name + ": " + character2.life + " points de vie");
    if (character1.life <= 0) {
        txt = character2.name + " a gagné"
    } else {
        txt = character1.name + " a gagné"
    }
    changeTxt(txt)
  }
}
