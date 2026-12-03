// Report Form
document.getElementById("reportForm")
.addEventListener("submit", function(event) {

    event.preventDefault();

    var name =
    document.getElementById("itemName").value;

    alert(
        "Report submitted successfully for "
        + name
    );

    this.reset();

});


// Claim Item
function claim(item) {

    alert(
        "Claim request submitted for "
        + item
    );

}


// Search Item
function searchItem() {

    var search =
    document.getElementById("search").value
    .toLowerCase();

    var items =
    document.querySelectorAll(".card");

    for (var i = 0; i < items.length; i++) {

        if (items[i].innerText
            .toLowerCase()
            .includes(search)) {

            items[i].style.display = "block";

        }

    }

}


// Newsletter
function subscribe() {

    event.preventDefault();

    var email =
    document.getElementById("email").value;

    alert(
        "Thank you for subscribing!"
    );

    document.getElementById("email").value = "";

}
