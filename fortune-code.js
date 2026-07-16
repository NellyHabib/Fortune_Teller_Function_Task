
function tellingFortune(jobTitle, location, partnerName, numberOfChildren)
{
 let future = `You will be a ${jobTitle}  in ${location}  married to ${partnerName}  with ${numberOfChildren}  children.`;
 return future;
}


console.log(tellingFortune("programmer", "New York", "Rana", 2));
console.log(tellingFortune("designer", "Tokyo", "Layla", 3));
console.log(tellingFortune("teacher", "Nablus", "Ali", 1));