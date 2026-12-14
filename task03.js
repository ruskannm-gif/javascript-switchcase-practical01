
let parkingHours = 5;
let ticketLost = false;
let parkingFull = false;

let fee = 0;

if (parkingFull) {
    console.log("Parking Area is Full. Entry Not Allowed");
}
else {

    if (ticketLost) {
        fee = 1000;
    }
    else if (parkingHours <= 1) {
        fee = 100;
    }
    else if (parkingHours <= 3) {
        fee = 100 + ((parkingHours - 1) * 50);
    }
    else {
        fee = 100 + (2 * 50) + ((parkingHours - 3) * 30);
    }

    console.log("Total Parking Fee: Rs. " + fee);
}
