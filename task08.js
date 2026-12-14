
let vehicleAge = 6;
let previousAccident = true;
let noClaimBonus = true;
let documentsValid = true;

let premium = 0;

if (documentsValid) {


    if (vehicleAge < 5) {
        premium = 10000;
    }
    else if (vehicleAge <= 10) {
        premium = 15000;
    }
    else {
        premium = 20000;
    }

    if (previousAccident) {
        premium += premium * 0.15;
    }

    if (noClaimBonus) {
        premium -= premium * 0.10;
    }

    console.log("Final Insurance Premium: Rs." + premium);
}




else {
    console.log("Insurance Renewal Rejected");
    console.log("Required Documents Expired");
}
