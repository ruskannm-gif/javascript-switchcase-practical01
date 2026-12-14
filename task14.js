
let cropType = "Rice";
let quantity = 100;
let grade = "A";
let highMoisture = true;
let marketDemand = "Low";

let pricePerKg = 0;
let totalAmount = 0;
let finalAmount = 0;


    switch (cropType) {

        case "Rice":
            pricePerKg = 100;
            break;

        case "Corn":
            pricePerKg = 80;
            break;

        case "Vegetables":
            pricePerKg = 60;
            break;

        default:
            pricePerKg = 0;
    }

    if (pricePerKg > 0) {

        totalAmount = pricePerKg * quantity;

        if (grade == "A") {
            totalAmount = totalAmount + (totalAmount * 0.20);
        }
        else if (grade == "B") {
            totalAmount = totalAmount;
        }
        else if (grade == "C") {
            totalAmount = totalAmount - (totalAmount * 0.20);
        }
        else {
            console.log("Invalid Grade");
        }

        if (grade == "A" || grade == "B" || grade == "C") {

            if (highMoisture) {
                totalAmount = totalAmount - (totalAmount * 0.05);
            }

        
            if (marketDemand == "Low") {
                totalAmount = totalAmount - (totalAmount * 0.10);
                console.log("market level is low")
            }
            else if (marketDemand == "High") {
                totalAmount = totalAmount;
            }

            finalAmount = totalAmount;

            console.log("Crop Type: " + cropType);
            console.log("Quantity: " + quantity + " kg");
            console.log("Grade: " + grade);
            console.log("Final Amount: Rs." + finalAmount);

        }

    }
    else {
        console.log("Invalid Crop Type");
    }


