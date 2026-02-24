const friends = ['Mango', 'Poly', 'Kiwi', 'Ajax'];
let stringFor = '';
for (let i = 0; i < friends.length; i+=1) {
    if (i >= 1) {
        stringFor += `, ${friends[i]}`;
    } else {
        stringFor += friends[i];
    } 
}
let stringJoin = friends.join(', ');
const cards = [
  'Карточка-1',
  'Карточка-2',
  'Карточка-3',
  'Карточка-4',
  'Карточка-5',
];
const cardToRemove = 'Карточка-3';
cards.splice(cards.indexOf(cardToRemove), 1);
const cardToInsert = 'Карточка-6';
cards.splice(cards.length, 0, cardToInsert);
const cardToUpdate = 'Карточка-4';
cards.splice(cards.indexOf(cardToUpdate), 1, 'Карточка-ERROR_404');
console.log(cards);