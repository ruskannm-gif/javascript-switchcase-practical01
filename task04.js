
let weight = 7;
let deliveryType = "International";
let restrictedItem = "No";

let charge = 0;

if (restrictedItem==="No") {
    
  
    if (weight <= 1) {
        charge = 200;
    }
    else if (weight <= 5) {
        charge = 500;
    }
    else if (weight <= 10) {
        charge = 1000;
    }
    else if (weight>10) {
        charge = 1500;
    }
    else{
         console.log("Invalid Package Weight");
    }

    if (weight > 0) {

        if (deliveryType === "International") {
            charge = charge + 2000;
        }

        console.log("Final Courier Charge: Rs. " + charge);
    }
}
else {

   console.log("Delivery Rejected - Restricted Item");
}
