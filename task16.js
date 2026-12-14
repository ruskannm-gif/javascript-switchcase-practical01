
let faultType = "Transformer";
let affectedCustomers = 150;
let hospitalAffected = true;
let backupPowerAvailable = true;
let technicianAvailable = true;

let actionPlan = "";

if (affectedCustomers > 0) {

   
    if (hospitalAffected) {
        console.log("Priority: Highest Priority");
    }
    else {
        console.log("Priority: Normal Priority");
    }

  
    if (backupPowerAvailable) {
        console.log("Action: Provide Temporary Power Supply");
    }
    else {
        console.log("Action: No Backup Power Available");
    }

    if (technicianAvailable) {

        switch (faultType) {

            case "Transformer":
                actionPlan = "Send Specialist Technician";
                break;

            case "Cable":
                actionPlan = "Send Cable Repair Team";
                break;

            case "Meter":
                actionPlan = "Send Meter Technician";
                break;

            default:
                actionPlan = "Invalid Fault Type";
        }

        console.log("Action Plan: " + actionPlan);

    }
    else {
        console.log("Action: Create Maintenance Request");
    }

    console.log("Affected Customers: " + affectedCustomers);

}
else {
    console.log("No Customers Affected");
}
