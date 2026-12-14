
let age = 10;
let ticketPrice = 1000;
let availableSeats = 5;
let travelDateValid = true;

let finalPrice = 0;
let bookingStatus = "";


switch (true) {
    case (age < 5):
        finalPrice = 0;
        break;

    case (age >= 5 && age <= 12):
        finalPrice = ticketPrice / 2;
        break;

    case (age > 12):
        finalPrice = ticketPrice;
        


    default:
        bookingStatus = "Invalid Age";
        break;
}


switch (true) {
    case (bookingStatus === "Invalid Age"):
        bookingStatus = "Booking Rejected - Invalid Age";
        break;

    case (availableSeats <= 0):
        bookingStatus = "Booking Rejected - No Seats Available";
        break;

    case (travelDateValid === false):
        bookingStatus = "Booking Rejected - Invalid Travel Date";
        break;

    default:
        bookingStatus = "Booking Successful";
        break;
}


console.log(bookingStatus);
console.log("Ticket Price: LKR " + finalPrice);
