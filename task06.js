
let vehicleType = "Car";
let engineProblem = false;
let sparePartsRequired = true;
let warrantyValid = true;

let serviceCost = 0;
let repairCost = 0;

switch (vehicleType) {

    case "Car":
        serviceCost = 5000;
        break;

    case "Bike":
        serviceCost = 2000;
        break;

    case "Van":
        serviceCost = 7000;
        break;

    default:
        console.log("Invalid Vehicle Type");
}

if (vehicleType == "Car" || vehicleType == "Bike" || vehicleType == "Van") {

    if (engineProblem) {
        repairCost += 3000;
    }

    if (sparePartsRequired) {
        repairCost += 2000;
    }

    if (warrantyValid) {
        repairCost = 0;
    }

    let totalCost = serviceCost + repairCost;

    console.log("Vehicle Type: " + vehicleType);
    console.log("Basic Service Cost: Rs." + serviceCost);
    console.log("Repair Cost: Rs." + repairCost);
    console.log("Total Service Cost: Rs." + totalCost);
}
