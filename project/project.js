"use strict";
const guest = ["ahmd", "farhan", "faraz"];
const guestwhocantcome = guest[2];
console.log(`sorry ${guestwhocantcome} can't make it to the dinner`);
const newguest = "slaman";
guest[2] = newguest;
for (let i = 0; i < guest.length; i++) {
    console.log(`hello ${guest[i]} you are invited to dinner`);
}
console.log("good news! we founded a bigger table");
guest.push("ali");
guest.splice(guest.length / 2, 0, "atif");
guest.push("fahad");
for (let i = 0; i < guest.length; i++) {
    console.log(`hello ${guest[i]} you are invited to dinner`);
}
console.log("sorry we can invite only two people for dinner");
while (guest.length > 2) {
    const removedguest = guest.pop();
    console.log(`sorry ${removedguest}we can,t inivite you to dinner`);
}
for (let i = 0; i < guest.length; i++) {
    console.log(`hello ${guest[i]} you ar still invited to dinner`);
}
guest.pop();
guest.pop();
console.log("final guest list:", guest);
