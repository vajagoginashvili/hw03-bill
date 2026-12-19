// ანგარიშის გაყოფა მეგობრებს შორის

const billText = "95";
const friends = 3;
const wallet = 120;

const bill = Number(billText);

const remainder = bill % friends;
const share = (bill - remainder) / friends;

const isEven = friends % 2 === 0;
const canPay = bill > 0 && wallet >= bill;

// Number("ten") აბრუნებს NaN-ს, რადგან ტექსტი "ten" რიცხვად ვერ გარდაიქმნება
const tenResult = Number("ten");

console.log("ანგარიში:", bill);
console.log("მთელი წილი:", share);
console.log("ნაშთი:", remainder);
console.log("მეგობრები ლუწია:", isEven);
console.log("გადახდა შესაძლებელია:", canPay);
console.log('Number("ten"):', tenResult);