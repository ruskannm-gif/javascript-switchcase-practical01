
let materialType = "Cement";
let requiredQuantity = 100;
let availableQuantity = 200;

let supplierVerified = true;
let qualityApproved = true;
let vehicleAvailable = true;
let urgentDelivery = true;
let managerApproval = true;

let pricePerUnit = 0;
let totalCost = 0;
let urgentCharge = 0;
let finalCost = 0;

switch (materialType) {

    case "Cement":
        pricePerUnit = 1200;
        break;

    case "Steel":
        pricePerUnit = 250;
        break;

    case "Sand":
        pricePerUnit = 50;
        break;

    case "Bricks":
        pricePerUnit = 30;
        break;

    default:
        pricePerUnit = 0;
}

if (pricePerUnit > 0) {

  

    if (availableQuantity >= requiredQuantity) {


        if (supplierVerified) {


            if (qualityApproved) {


                if (vehicleAvailable) {

                  

                    if (managerApproval) {

                        totalCost = pricePerUnit * requiredQuantity;

                     

                        if (urgentDelivery) {
                            urgentCharge = totalCost * 0.15;
                        }
                        else {
                            urgentCharge = 0;
                        }

                        finalCost = totalCost + urgentCharge;

                        console.log("Order Confirmed");
                        console.log("Material Type: " + materialType);
                        console.log("Required Quantity: " + requiredQuantity);
                        console.log("Total Cost: Rs." + totalCost);
                        console.log("Urgent Charge: Rs." + urgentCharge);
                        console.log("Final Cost: Rs." + finalCost);

                    }
                    else {
                        console.log("Rejected: Manager Approval Required");
                    }

                }
                else {
                    console.log("Rejected: Delivery Vehicle Not Available");
                }

            }
            else {
                console.log("Rejected: Quality Certificate Not Approved");
            }

        }
        else {
            console.log("Rejected: Supplier Not Verified");
        }

    }
    else {
        console.log("Rejected: Insufficient Material Quantity");
    }

}
else {
    console.log("Invalid Material Type");
}
