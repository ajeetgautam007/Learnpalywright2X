// let age=18;
// if(age>=18){
//     console.log("you are adult");
// }else{
//     console.log("you are minor");
// }

let isLoggedIn = true;
let userRole = "editor";

if (isLoggedIn) {

    if (userRole === "admin") {
        console.log("Admin can do all the things");

    } else if (userRole === "editor") {
        console.log("User can edit content!");

    } else if (userRole === "viewer") {
        console.log("User can only view content");

    } else {
        console.log("Unknown user role");
    }

} else {
    console.log("User is not logged in");
}