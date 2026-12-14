
let admissionActive = true;
let withinServiceArea = true;
let routeAvailable = true;
let seatAvailable = true;
let feePaid = true;
let pickupPointAssigned = true;

if (admissionActive) {

    if (withinServiceArea) {

        if (routeAvailable) {

            if (seatAvailable) {

                if (feePaid) {

                    if (pickupPointAssigned) {

                        console.log("Transport Registration Confirmed");

                    }
                    else {
                        console.log("Rejected: Pickup Point Not Assigned");
                    }

                }
                else {
                    console.log("Rejected: Monthly Transport Fee Not Paid");
                }

            }
            else {
                console.log("Rejected: No Available Bus Seat");
            }

        }
        else {
            console.log("Rejected: Selected Route Not Available");
        }

    }
    else {
        console.log("Rejected: Pickup Location Outside Service Area");
    }

}
else {
    console.log("Rejected: School Admission Not Active");
}
