function validateForm(){
    let name = document.forms["Grocery"]["costumerName"].value;
    document.forms["Grocery"]["costumerName"].value = name.trim();
    if(name.trim() === ""){
        alert("Please enter your name");
        return false;
    }

}