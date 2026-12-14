
let accountVerified = true;
let skillsMatch = true;
let rating = 4.5;
let activeProjects = 2;
let projectBudget = 50000;
let minimumBudget = 30000;
let escrowDeposited = true;

if (accountVerified) {

    if (skillsMatch) {

        if (rating >= 4.0) {

            if (activeProjects < 3) {

                if (projectBudget >= minimumBudget) {

                    if (escrowDeposited) {
                        console.log("Project Assignment Approved");
                    }
                    else {
                        console.log("Rejected: Escrow payment not deposited");
                    }

                }
                else {
                    console.log("Rejected: Project budget is too low");
                }

            }
            else {
                console.log("Rejected: Freelancer has 3 or more active projects");
            }

        }
        else {
            console.log("Rejected: Rating must be at least 4.0");
        }

    }
    else {
        console.log("Rejected: Freelancer skills do not match");
    }

}
else {
    console.log("Rejected: Freelancer account is not verified");
}
