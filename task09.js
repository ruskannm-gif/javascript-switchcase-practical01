
let membershipPlan = "Monthly";
let personalTrainer = true;
let lockerFacility = true;
let paymentSuccessful = true;
let activeMembership = false;

let membershipAmount = 0;
let extraCharges = 0;

switch (membershipPlan) {

    case "Monthly":
        membershipAmount = 3000;
        break;

    case "Quarterly":
        membershipAmount = 8000;
        break;

    case "Annual":
        membershipAmount = 25000;
        break;

    default:
        console.log("Invalid Membership Plan");
}

if (membershipAmount > 0) {

    if (personalTrainer) {
        extraCharges += 5000;
    }

    if (lockerFacility) {
        extraCharges += 1000;
    }

    let totalAmount = membershipAmount + extraCharges;

    if (paymentSuccessful) {

        if (activeMembership) {
            console.log("Membership Renewal Successful");
        }
      
        else {
            console.log("New Membership Successful");
        }


        console.log("Membership Plan: " + membershipPlan);
        console.log("Membership Amount: Rs." + membershipAmount);
        console.log("Extra Charges: Rs." + extraCharges);
        console.log("Total Amount: Rs." + totalAmount);

    }
    else {
        console.log("Payment Failed");
    }

}
