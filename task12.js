let category = "Gold";
let tickets = 3;
let age = 20;
let ticketsAvailable = true;

let price = 0;

switch (category) {
    case "Silver":
        price = 2000;
        break;

    case "Gold":
        price = 5000;
        break;

    case "Platinum":
        price = 10000;
        break;

    case "VIP":
        price = 15000;
        break;

    default:
        console.log("Invalid Ticket Category");
}

if (category === "Silver" || category === "Gold" || category === "Platinum" ||  category === "VIP") {


    if (ticketsAvailable && tickets > 0 && tickets <= 5) {

        if (category === "VIP" && age < 18) {
            console.log("VIP Ticket Requires Age 18+");
        }
        else {
            let total = price * tickets;

            if (tickets >= 3) {
                total = total - (total * 5 / 100);
            }

            console.log("Final Ticket Amount: Rs.", total);
        }

    }
    else {
        console.log("Tickets Not Available or Invalid Quantity");
    }
}