
let membershipActive = true;
let membershipType = "Premium";
let borrowedBooks = 3;
let overdueBooks = "No";
let bookAvailable = true;

let borrowingLimit = 0;

if (membershipActive) {

    switch (membershipType) {

        case "Basic":
            borrowingLimit = 2;
            break;

        case "Premium":
            borrowingLimit = 5;
            break;

        case "Gold":
            borrowingLimit = 10;
            break;

        default:
            console.log("Invalid Membership Type");
    }


        if (borrowedBooks < borrowingLimit) {

            if (overdueBooks==="No") {

                if (bookAvailable) {
                    console.log("Book Issued Successfully");
                }
                else {
                    console.log("Requested Book Not Available");
                }

            }
            else {
                console.log("Please Return Overdue Books First");
            }

        }
        else {
            console.log("Borrowing Limit Reached");
        }

    }

