
let signalColour = "Green";
let emergencyVehicle = false;
let pedestrianCrossing = false;
let policeOverride = true;

let policeInstruction = "Stop";

if (policeOverride) {

    console.log("Follow Traffic Police Instruction: " + policeInstruction);

}
else if (pedestrianCrossing) {

    console.log("Vehicle Action: Stop - Pedestrian Crossing Active");

}
else if (emergencyVehicle) {

    console.log("Vehicle Action: Give Priority to Emergency Vehicle");

}
else {

    switch (signalColour) {

        case "Red":
            console.log("Vehicle Action: Stop");
            break;

        case "Yellow":
            console.log("Vehicle Action: Prepare to Stop");
            break;

        case "Green":
            console.log("Vehicle Action: Move");
            break;

        default:
            console.log("Invalid Signal Colour");
    }

}
