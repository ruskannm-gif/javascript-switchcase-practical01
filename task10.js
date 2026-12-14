let productInStock = true;
let qualityPassed = true;
let packagingCompleted = true;
let addressVerified = true;
let fragileProduct = false;
let specialPackaging = false;

if (productInStock) {
    if (qualityPassed) {
        if (packagingCompleted) {
            if (addressVerified) {
                if (fragileProduct) {
                    if (specialPackaging) {
                        console.log("Dispatch Confirmed");
                    }
                    else {
                        console.log("Special Packaging Required");
                    }
                }
                else {
                    console.log("Dispatch Confirmed");
                }
            }
            else {
                console.log("Delivery Address Not Verified");
            }
        }
        else {
            console.log("Packaging Not Completed");
        }
    }
    else {
        console.log("Quality Inspection Failed");
    }
}
else {
    console.log("Product Out of Stock");
}