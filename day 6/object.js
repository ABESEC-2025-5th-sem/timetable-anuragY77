console.log("object.js is running!");

const car = {
    brand : 'Toyota',
    model : 'Camry',
    year : {
        y1 : 2020,
        y2 : 2021

    }

}
console.log(car.brand);
console.log(car.model);


function changeModel(obj){
    obj.model = 'BMW';
}
changeModel(car);
console.log(car.model);
console.log(car.brand)

const myCar = Object.assign({}, car);
myCar.model = 'Scor N';
myCar.year['y1'] = 2022;
console.log(myCar.year['y1']);
console.log(car.year['y1']);

// console.log(myCar);
// myCar.brand = 'Scor N';
// console.log(myCar.model);
// console.log(car.model);
