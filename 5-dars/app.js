// 1-masala
// let yosh = prompt('Yoshingizni kiriting..')
// if (yosh<18) {
//     alert('Hali balog‘atga yetmagansiz')
// }else{
//     alert('Siz kattasiz')
// }

// let a = prompt('Birinchi sonni kiriting.. ')
// let b = prompt('Ikkinchi sonni kiriting..')

// if (a < b ) {
//     alert('Birinchi son kichik')
// }else if(a>b){
//     alert('Ikkinchi son katta')
// }else{
//     alert('Teng ikkalasi ham ')
// }

// let havo = prompt("Haroratni kiriting");

// switch (true) {
//   case havo <= 0:
//     alert("Havo sovuq");
//     break;
//   case havo >= 0 && havo <= 20:
//     alert("Salqin");
//     break;
//   case havo >= 21 && havo <= 35:
//     alert("Iliq");
//     break;
//   case havo > 35:
//     alert("Issiq");
//     break;
//   default:
//     alert("Havo haroratini kiriting birinchi");
//     break;
// }


let matimatika = Number(prompt('Matematika balini kiriting..'))
let informatika = Number(prompt('Informatika balini kiriting..'))
let ingliz = Number(prompt('Ingliz tili balini kiriting..'))

let result = matimatika + informatika + ingliz 
let ball = result / 3

if (ball >= 60) {
    alert('Imtihondan Otdingiz')
}else if( ball <60){
    alert('Imthondan yiqildiz  ')
}else{
    alert('Balingiz kiritishingiz shart birinchi')
}