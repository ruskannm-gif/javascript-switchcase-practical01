
let validTicket = true;
let passportVerified = true;
let flightType = "International";
let baggageWeight = 35;
let prohibitedItems = false;
let beforeDeadline = true;

let baggageLimit = 0;
let extraWeight = 0;
let extraCharge = 0;

if (validTicket) {

    if (passportVerified) {

        if (!prohibitedItems) {

            if (beforeDeadline) {

                switch (flightType) {

                    case "Domestic":
                        baggageLimit = 20;
                        break;

                    case "International":
                        baggageLimit = 30;
                        break;

                    default:
                        baggageLimit = 0;
                }

                if (baggageLimit > 0) {

                    if (baggageWeight > baggageLimit) {

                        extraWeight = baggageWeight - baggageLimit;
                        extraCharge = extraWeight * 1000;

                    }
                    else {
                        extraCharge = 0;
                    }

                    console.log("Baggage Check-in Successful");
                    console.log("Flight Type: " + flightType);
                    console.log("Baggage Weight: " + baggageWeight + " kg");
                    console.log("Allowed Weight: " + baggageLimit + " kg");
                    console.log("Extra Weight: " + extraWeight + " kg");
                    console.log("Extra Charge: Rs." + extraCharge);

                }
                else {
                    console.log("Invalid Flight Type");
                }

            }
            else {
                console.log("Rejected: Check-in Deadline Passed");
            }

        }
        else {
            console.log("Rejected: Prohibited Items Found");
        }

    }
    else {
        console.log("Rejected: Passport Verification Incomplete");
    }

}
else {
    console.log("Rejected: Invalid Ticket");
}
