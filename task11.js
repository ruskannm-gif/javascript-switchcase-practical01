
let age = 25;
let degreeCompleted = true;
let experience = 3;
let technicalScore = 80;
let communicationScore = 70;
let interviewCompleted = true;
let hrApproval = true;

if (age >= 21 && age <= 35) {

    if (degreeCompleted) {

        if (experience >= 2) {

            if (technicalScore >= 70) {

                if (communicationScore >= 60) {

                    if (interviewCompleted) {

                        if (hrApproval) {
                            console.log("Candidate Selected");
                        }
                        else {
                            console.log("Rejected: HR Approval Required");
                        }

                    }
                    else {
                        console.log("Rejected: Interview Not Completed");
                    }

                }
                else {
                    console.log("Rejected: Low Communication Score");
                }

            }
            else {
                console.log("Rejected: Low Technical Score");
            }

        }
        else {
            console.log("Rejected: Insufficient Experience");
        }

    }
    else {
        console.log("Rejected: Degree Not Completed");
    }

}
else {
    console.log("Rejected: Age Not Eligible");
}
