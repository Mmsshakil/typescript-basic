// spread array

const friend = ['rahim', 'karim'];
const schoolFriend = ['kussud', 'bulbul', 'rifat'];
const collegeFriend = ['sohel', 'mondol', 'shifat'];

friend.push(...schoolFriend); // this is a spread array; [ 'rahim', 'karim', 'kussud', 'bulbul', 'rifat' ]

console.log(friend);

// spread object

const user = { name: 'rahim', phoneNum: '016666' };
const otherInfo = { address: 'kutub', zip: 27812 };

const userInfo = { ...user, ...otherInfo };
console.log(userInfo); // { name: 'rahim', phoneNum: '016666', address: 'kutub', zip: 27812 }

// rest 

const sentInvite = (...friend: string[]) => {
    friend.forEach((friend: string) => console.log(`Sent Invite ${friend}`));
};

sentInvite('jabbar', 'kusdddus', 'jarin');