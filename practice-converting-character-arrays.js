
// Task 1: Decode the Reversed Messages
// Message 1
let message1 = " !yako eb ll'uoy dna ,gniog peeK !sgnittes fo yteirav a ni slliks gnidoc esu osla can uoY !ti teg ll'uoy ,tsisrep uoy fi tub ,tsrif ta drah mees yam gnidoC";
let decoded1 = message1.split('').reverse().join('');
console.log("Decoded Message 1:", decoded1);

// Message 2
let message2 = "!ecitcarp htiw retteb teg ll'uoy ,emit ekaT .tsrif ta drah leef lliw gnitirw edoc tuB";
let decoded2 = message2.split('').reverse().join('');
console.log("Decoded Message 2:", decoded2);

// Message 3
let message3 = "!elpoep rehto morf tnereffid on era uoy ,elbuort evah uoy fI .lanoisseforp a ekil leef ot evah t'nod uoY";
let decoded3 = message3.split('').reverse().join('');
console.log("Decoded Message 3:", decoded3);

// Message 4
let message4 = ".rettam llits yeht ,smargorp llams etirw ylno can uoy fI .tnemom tcefrep eht rof tiaw t'noD .yadot trats tsuJ";
let decoded4 = message4.split('').reverse().join('');
console.log("Decoded Message 4:", decoded4);

// Task 2: Create Your Own Reversed Messages
// Original inspirational messages
let messageA = "Keep learning every day!";
let messageB = "You can achieve anything!";
let messageC = "Never give up!";

// Reverse the messages
let reversedA = messageA.split('').reverse().join('');
let reversedB = messageB.split('').reverse().join('');
let reversedC = messageC.split('').reverse().join('');

// Log the reversed messages
console.log("Reversed Message A:", reversedA);
console.log("Reversed Message B:", reversedB);
console.log("Reversed Message C:", reversedC);
