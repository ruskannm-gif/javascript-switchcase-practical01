

let numberOfPeople = 15;
let tableAvailable = true;
let withinWorkingHours = false;

let tableType = "";

if (numberOfPeople >= 0) {
   
     switch (true) {

        case (numberOfPeople >= 1 && numberOfPeople <= 2):
            tableType = "Small Table";
            break;

        case (numberOfPeople >= 3 && numberOfPeople <= 5):
            tableType = "Medium Table";
            break;

        case (numberOfPeople >= 6 && numberOfPeople <= 10):
            tableType = "Large Table";
            break;

        default:
            tableType = "Group Reservation";
    }

    if (tableAvailable) {

        if (withinWorkingHours) {

            console.log("Reservation Confirmed");
            console.log("Table Type: " + tableType);

        } else {
            console.log("Reservation Rejected");
            console.log("Outside Working Hours");
        }

    } else {
        console.log("Reservation Rejected");
        console.log("Selected Table Not Available");
    }
}
else {

    console.log("Invalid number of people");
}
