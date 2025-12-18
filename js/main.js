// ================= DOM Elements - Buttons =================
var addBtn = document.querySelector(".spical-btn");
var closeModal = document.getElementById("closeModal");
var cancelBtn = document.querySelector("#form-cancel");
var closeDeleteModal = document.getElementById("closeDeleteModal");
var chagePhotoBtn = document.querySelector(".change-photo");
var saveContactBtn = document.getElementById("saveBtn");
var closSuccessBtn = document.getElementById("closeSuccessModal");
var closMissNameBtn = document.getElementById("closeMissNameBtn");
var closMissPhoneBtn = document.getElementById("closeMissPhoneBtn");
var closMissEmailBtn = document.getElementById("closeMissEmailBtn");
var deleteCardBtn = document.getElementById("deleteCardBtn");
var trashBtn = document.querySelector(".trash-btn");
var editBtn = document.querySelector(".edit-btn");

// ================= DOM Elements - Inputs =================
var phoneInput = document.getElementById("phone");
var fullNameInput = document.getElementById("fullName");
var emailInput = document.getElementById("email");
var locationInput = document.getElementById("location");
var categoryInput = document.getElementById("category");
var photoInput = document.getElementById("photoInput");
var searchBar = document.getElementById("search-bar");

// ================= DOM Elements - Overlays & Modals =================
var addOverlay = document.getElementById("addContactOverlay");
var deleteOverlay = document.getElementById("DeleteOverlay");

// ================= DOM Elements - Alerts =================
var missNameAlert = document.getElementById("missingNameAlert");
var missPhoneAlert = document.getElementById("missingPhoneAlert");
var missingEmailAlert = document.getElementById("missingEmailAlert");
var nameRegexErorr = document.getElementById("nameRegexErorr");
var phoneRegexErorr = document.getElementById("phoneRegexErorr");
var emailRegexErorr = document.getElementById("emailRegexErorr");
var successAlert = document.getElementById("success");

// ================= DOM Elements - Tags & Icons =================
var tagEmergency = document.querySelector(".tag-emergency");
var bStar = document.querySelector(".b-star");
var bHeart = document.querySelector(".b-heart");

// ================= DOM Elements - Checkboxes =================
var favorite = document.getElementById("favorite");
var emergency = document.getElementById("emergency");

// ================= DOM Elements - Display Sections =================
var NoDataF = document.getElementById("No-Data-F");
var NoDataE = document.getElementById("No-Data-E");
var rowOfFavorite = document.getElementById("rowOfFavorite");
var rowOfEmergency = document.getElementById("rowOfEmergency");
var contactInfoE = document.getElementById("contact-info-E");
var contactInfoF = document.getElementById("contact-info-F");

// ================= LocalStorage =================
var contactList = [];
if(localStorage.getItem("contactList")){
    contactList = JSON.parse(localStorage.getItem("contactList"));
    displayContact(contactList);
    updateCounters(); 
    displayFavorite(contactList);
    displayEmergency(contactList);
}
else{
    contactList = [];
}

// ================= Add Contact =================
function addContact() {
    if (!emptyNameValidation()) {
        return; 
    }
    if (!emptyPhoneValidation()) {
        return; 
    }
    if (!nameRegexValidation()) {
       missNameAlert.classList.remove("d-none");
       return;
    }
    if (!phoneRegexValidation()) {
       missPhoneAlert.classList.remove("d-none");
       return;
    }
    if (!emailRegexValidation()) {
        missingEmailAlert.classList.remove("d-none");
        return;
    }

    var contact = {
        fullName: fullNameInput.value,
        phone: phoneInput.value,
        photo: photoInput.files[0]?.name,
        email: emailInput.value,
        location: locationInput.value,
        category: categoryInput.value,
        favorite: favorite.checked,
        emergency: emergency.checked,
    };

    contactList.push(contact);
    localStorage.setItem("contactList", JSON.stringify(contactList));
    displayContact(contactList);
    updateCounters(); 
    displayFavorite(contactList);
    displayEmergency(contactList);
    clearForm();

      Swal.fire({
            title: "Added!",
            text: "Contact added successfully!",
            icon: "success",
            background: "#181A1B",   
            color: "#4F8A10",        
            showConfirmButton: false, 
            timer: 2000               
        });
}

// ================= Display Contact List =================
function displayContact(contactList,search=""){
    var box="";
    for(var i=0; i<contactList.length; i++){
        box+=`<div class="col-sm-12 col-lg-6">
                        <div class="contact-card mt-4">
            
                            <div class="contact-details">
                                <div class="contact-info d-flex align-items-center gap-3">
                                    <div class="charachter">
                                          ${ contactList[i].photo ? `<img src="./image/${contactList[i].photo}" class="avatar-img w-100 h-100 rounded-3">` : contactList[i].fullName.charAt(0).toUpperCase()}
                                        <div class="bandel b-star position-absolute top-0 end-0 ${contactList[i].favorite?"":"d-none"}"><i class="fa-solid fa-star"></i></div>
                                        <div class="bandel b-heart position-absolute bottom-0 end-0 ${contactList[i].emergency?"":"d-none"}"><i class="fa-solid fa-heart-pulse"></i></div>
                                    </div>
                                    <div class="h3-row">
                                        <h3 class="">${contactList[i].fullName}</h3>
                                        <div class="row-item">
                                            <span class="icon phone bg-my-gray text-my-blue"><i class="fa-solid fa-phone"></i></span>
                                            <span>${contactList[i].phone}</span>
                                        </div>
                                    </div>
                                </div>
            
                                <div class="info">
                                    <div class="row-item">
                                        <span class="icon email"><i class="fa-solid fa-envelope"></i></span>
                                        <span>${contactList[i].email}</span>
                                    </div>
            
                                    <div class="row-item">
                                        <span class="icon location"><i class="fa-solid fa-location-dot"></i></span>
                                        <span>${contactList[i].location}</span>
                                    </div>
            
                                    <span class="tag">${contactList[i].category}</span>
                                   <span class="tag tag-emergency  ${contactList[i].emergency ? "":"d-none"}"><i class="fa-solid fa-heart-pulse"></i> Emergency</span>
                                </div>
                            </div>
            
                            <div class="contact-actions">
                                <div class="left-actions">
                                    <a href="tel:${contactList[i].phone}" class="action call text-decoration-none"><i class="fa-solid fa-phone"></i></a>
                                    <a href="mailto:${contactList[i].email}" class="action mail text-decoration-none"><i class="fa-solid fa-envelope"></i></a>
                                </div>
            
                                <div class="right-actions">
                                    <button class="icon-btn icon-star ${contactList[i].favorite ? "active-star" : ""}" data-index="${i}"><i class="fa-${contactList[i].favorite ? "solid" : "regular"} fa-star"></i></button>
                                    <button class="icon-btn icon-heart ${contactList[i].emergency ? "active-heart" : ""}" data-index="${i}"><i class="fa-${contactList[i].emergency ? "solid fa-heart-pulse" : "regular fa-heart"}"></i></button>
                                    <button class="icon-btn edit-btn" data-index="${i}"><i class="fa-solid fa-pen"></i></button>
                                    <button class="icon-btn trash-btn" data-index="${i}"><i class="fa-solid fa-trash"></i></button>
                                </div>
                            </div>
                        </div>
                    </div>`
    }
    document.getElementById("my-row").innerHTML=box;
    attachCardEvents();
}


function displayFavorite(contactList,search=""){
    var box = "";
    var hasFavorites = false;
    
    for(var i = 0; i < contactList.length; i++){
        if(contactList[i].favorite){ 
            hasFavorites = true;
            box += `
             <div class="col-xl-6 col-xxl-12">
                                <div class="contact-container C1 d-flex align-items-center gap-2 rounded-3">
                                    <div class="charachter">${ contactList[i].photo ? `<img src="./image/${contactList[i].photo}" class="avatar-img w-100 h-100 rounded-3">` : contactList[i].fullName.charAt(0).toUpperCase()}</div>
                                    <div class="h3-row d-flex flex-column ">
                                        <h3>${contactList[i].fullName}</h3>
                                        <span class="text-my-secondary">${contactList[i].phone}</span>
                                    </div>
                                    <div class="left-actions">
                                        <a href="tel:${contactList[i].phone}" class="action call-F bg-my-yellow text-white text-decoration-none"><i class="fa-solid fa-phone"></i></a>
                                    </div>
                                </div>
                            </div>
            `;
        }
    }
    
    document.getElementById("rowOfFavorite").innerHTML = box;
    
    if(hasFavorites){
        document.getElementById("No-Data-F").classList.add("d-none");
        document.getElementById("contact-info-F").classList.remove("d-none");
    } else {
        document.getElementById("No-Data-F").classList.remove("d-none");
        document.getElementById("contact-info-F").classList.add("d-none");
    }
}

function displayEmergency(contactList,search=""){
    var box = "";
    var hasEmergency = false;
    
    for(var i = 0; i < contactList.length; i++){
        if(contactList[i].emergency){ 
            hasEmergency = true;
            box += `
             <div class="col-xl-6 col-xxl-12">
                                <div class="contact-container C2 d-flex align-items-center gap-2 rounded-3">
                                    <div class="charachter">${ contactList[i].photo ? `<img src="./image/${contactList[i].photo}" class="avatar-img w-100 h-100 rounded-3">` : contactList[i].fullName.charAt(0).toUpperCase()}</div>
                                    <div class="h3-row d-flex flex-column ">
                                        <h3>${contactList[i].fullName}</h3>
                                        <span class="text-my-secondary">${contactList[i].phone}</span>
                                    </div>
                                    <div class="left-actions">
                                        <a href="tel:${contactList[i].phone}" class="action call-E bg-my-qurmozy text-my-red text-decoration-none"><i class="fa-solid fa-phone"></i></a>
                                    </div>
                                </div>
                            </div>
            `;
        }
    }
    
    document.getElementById("rowOfEmergency").innerHTML = box;
    
    if(hasEmergency){
        document.getElementById("No-Data-E").classList.add("d-none");
        document.getElementById("contact-info-E").classList.remove("d-none");
    } else {
        document.getElementById("No-Data-E").classList.remove("d-none");
        document.getElementById("contact-info-E").classList.add("d-none");
    }
}

// ================= Clear Form =================
function clearForm() {
    fullNameInput.value = '';
    phoneInput.value = '';
    emailInput.value = '';
    locationInput.value = '';
    photoInput.value = '';
}

// ================= Toggle Star (Favorite) =================
function toggleStar(starBtn, bStar) {
    var index = starBtn.getAttribute("data-index");
    
    starBtn.classList.toggle("active-star");

    if (starBtn.classList.contains("active-star")) {
        starBtn.innerHTML = "<i class='fa-solid fa-star'></i>";
        bStar.classList.remove("d-none");
        contactList[index].favorite = true;
    } else {
        starBtn.innerHTML = "<i class='fa-regular fa-star'></i>";
        bStar.classList.add("d-none");
        contactList[index].favorite = false;
    }

    localStorage.setItem("contactList", JSON.stringify(contactList));
    updateCounters();
    displayFavorite(contactList) 
}

// ================= Toggle Heart (Emergency) =================
function toggleHeart(heartBtn, bHeart, tagEmergency) {
    var index = heartBtn.getAttribute("data-index");
    
    heartBtn.classList.toggle("active-heart");

    if (heartBtn.classList.contains("active-heart")) {
        heartBtn.innerHTML = "<i class='fa-solid fa-heart-pulse'></i>";
        bHeart.classList.remove("d-none");
        tagEmergency.classList.remove("d-none");
        contactList[index].emergency = true;
    } else {
        heartBtn.innerHTML = "<i class='fa-regular fa-heart'></i>";
        bHeart.classList.add("d-none");
        tagEmergency.classList.add("d-none");
        contactList[index].emergency = false;
    }
    
    localStorage.setItem("contactList", JSON.stringify(contactList));
    updateCounters();
    displayEmergency(contactList); 
}

// ================= Update Counters =================
function updateCounters(){
    document.getElementById("total").innerHTML = contactList.length;

    var favoriteCount = 0;
    for (var i = 0; i < contactList.length; i++) {
        if (contactList[i].favorite) {
            favoriteCount++;
        }
    }
    document.getElementById("favorite-number").innerHTML = favoriteCount;

    var emergencyCount = 0;
    for (var i = 0; i < contactList.length; i++) {
        if (contactList[i].emergency) {
            emergencyCount++;
        }
    }
    document.getElementById("emergency-number").innerHTML = emergencyCount;
}

// ================= Attach Card Events =================
function attachCardEvents() { 
    var starBtns = document.querySelectorAll(".icon-star");
    var heartBtns = document.querySelectorAll(".icon-heart");
    var trashBtns = document.querySelectorAll(".trash-btn");
    var editBtns = document.querySelectorAll(".edit-btn");

    starBtns.forEach(function(starBtn) {
        starBtn.onclick = function () {
            var index = starBtn.getAttribute("data-index");

            contactList[index].favorite = !contactList[index].favorite;
            localStorage.setItem("contactList", JSON.stringify(contactList));

            updateCounters();
            displayFavorite(contactList);
            displayEmergency(contactList)
            displayContact(contactList); 
        };
    });

    heartBtns.forEach(function(heartBtn) {
        heartBtn.onclick = function () {
            var index = heartBtn.getAttribute("data-index");

            contactList[index].emergency = !contactList[index].emergency;
            localStorage.setItem("contactList", JSON.stringify(contactList));

            updateCounters();
            displayFavorite(contactList);
            displayEmergency(contactList);
            displayContact(contactList);
        };
    });

     trashBtns.forEach(function(trashBtn) {
        trashBtn.onclick = function() {
            deleteOverlay.classList.remove("d-none");
            deleteIndex = trashBtn.getAttribute("data-index"); 
            var signElement = document.querySelector(".delet-alert .sign");
            signElement.classList.add("shake");
        };
    });

   editBtns.forEach(function(editBtn) {
    editBtn.onclick = function() {
        var index = editBtn.getAttribute("data-index");
        editContact(index);
    };
});
}

// ================= Delete Contact =================
function deleteContact(index) {
    contactList.splice(index,1);
    localStorage.setItem("contactList", JSON.stringify(contactList));
    updateCounters();
    displayContact(contactList);
    displayFavorite(contactList);
    displayEmergency(contactList);
}

// =================  Edit Contact =================
var editIndex = null; 

function editContact(index) {
  editIndex = index; 
  fullNameInput.value = contactList[index].fullName;
  phoneInput.value = contactList[index].phone;
  emailInput.value = contactList[index].email;
  locationInput.value = contactList[index].location;
  categoryInput.value = contactList[index].category;
  favorite.checked = contactList[index].favorite;
  emergency.checked = contactList[index].emergency;

  addOverlay.classList.remove("d-none");
}

// ================= Update Contact =================
function updateContact(index) {
    contactList[index].photo = photoInput.files[0]?.name
    contactList[index].fullName = fullNameInput.value;
    contactList[index].phone = phoneInput.value;
    contactList[index].email = emailInput.value;
    contactList[index].location = locationInput.value;
    contactList[index].category = categoryInput.value;
    contactList[index].favorite = favorite.checked;
    contactList[index].emergency = emergency.checked;
}

// =================  Search Contact =================
function serchProduct() {
    var serch = searchBar.value.toLowerCase();
    var serchList = [];

    for (var i = 0; i < contactList.length; i++) {
        if (contactList[i].fullName.toLowerCase().includes(serch) || contactList[i].email.includes(serch) || contactList[i].phone.includes(serch)) {
            serchList.push(contactList[i]);
        }
    }
    displayContact(serchList,serch);
    displayFavorite(serchList,serch);
    displayEmergency(serchList,serch);
}

// ================= Event: Add Button Click =================
addBtn.addEventListener("click", function() {
    addOverlay.classList.remove("d-none");
});

// ================= Event: Close Modal Click =================
closeModal.addEventListener("click", function() {
    addOverlay.classList.add("d-none");
});

// ================= Event: Cancel Button Click =================
cancelBtn.addEventListener("click", function() {
    addOverlay.classList.add("d-none");
});

// ================= Event: Click Outside Overlay =================
document.addEventListener("click", function(e) {
    if (e.target === addOverlay || e.target === deleteOverlay) {
        addOverlay.classList.add("d-none");
        deleteOverlay.classList.add("d-none");
    }

});

// ================= Event: Delete Overlay Click =================
deleteOverlay.addEventListener("click", function(e) {
    if (e.target === deleteOverlay) {
        deleteOverlay.classList.add("d-none");
    }
});

// ================= Event: Close Delete Modal =================
closeDeleteModal.addEventListener("click", function() {
    deleteOverlay.classList.add("d-none");
});

// ================= Event: Change Photo Button =================
chagePhotoBtn.addEventListener("click", function() {
    photoInput.click();
});

// ================= Event: Photo Input Change =================
photoInput.addEventListener("change", function(e) {
    var file = e.target.files[0];
    if (file) {
        var avatarCircle = document.querySelector(".avatar-circle");
        avatarCircle.innerHTML = `<img src="./image/${file.name}">`;
    }
});

// ================= Event: Save Contact Button =================
saveContactBtn.addEventListener("click", function() {
    if (!emptyNameValidation() || !emptyPhoneValidation() || !nameRegexValidation() || !phoneRegexValidation() || !emailRegexValidation()) {
        return; 
    }
    if(editIndex !== null){
        updateContact(editIndex); 
        Swal.fire({
            title: "Updated!",
            text: "Contact updated successfully!",
            icon: "success",
            background: "#181A1B",   
            color: "#4F8A10",        
            showConfirmButton: false, 
            timer: 2000               
        });
        editIndex = null;

    } else {
        addContact(); 
        addOverlay.classList.add("d-none");
        return;
    }

    localStorage.setItem("contactList", JSON.stringify(contactList));
    displayContact(contactList);
    updateCounters();
    displayFavorite(contactList);
    displayEmergency(contactList);
    clearForm();
    addOverlay.classList.add("d-none");
});

// ================= Event: Close Missing Name Alert =================
closMissNameBtn.addEventListener("click", function() {
    missNameAlert.classList.add("d-none");
});

// ================= Event: Close Missing Phone Alert =================
closMissPhoneBtn.addEventListener("click", function() {
    missPhoneAlert.classList.add("d-none");
});

// ================= Event: Close Missing Email Alert =================
closMissEmailBtn.addEventListener("click", function() {
    missingEmailAlert.classList.add("d-none");
});

// ================= Event: Delete Card Button =================
deleteCardBtn.addEventListener("click", function() {
    deleteCardBtn.addEventListener("click", function() {
    if(deleteIndex !== null){
        deleteContact(deleteIndex);
        deleteOverlay.classList.add("d-none");
        Swal.fire({
            title: "Deleted!",
            text: "Contact deleted successfully!",
            icon: "success",
            background: "#181A1B",   
            color: "#4F8A10",        
            showConfirmButton: false, 
            timer: 2000               
        });
        deleteIndex = null; 
    }
});
});

// ================= Event: Search Bar Input =================
searchBar.addEventListener("input",function(){
    serchProduct();
});

// ================= Validation: Empty Name =================
function emptyNameValidation() {
    if (fullNameInput.value.trim() === "") {
        missNameAlert.classList.remove("d-none");
        nameRegexErorr.classList.add("d-none");
        return false;
    } else {
        if (!missNameAlert.classList.contains("d-none")) {
            missNameAlert.classList.add("d-none");
        }
        return true;
    }
}

// ================= Validation: Name Regex =================
function nameRegexValidation() {
    var nameRegex = /^[A-Za-z][A-Za-z ]{0,48}[A-Za-z]$/;
    if (nameRegex.test(fullNameInput.value)) {
        nameRegexErorr.classList.add("d-none");
        fullNameInput.classList.remove("border-danger");
        return true;
    } else {
        nameRegexErorr.classList.remove("d-none");
        fullNameInput.classList.add("border-danger");
        return false;
    }
}

// ================= Validation: Empty Phone =================
function emptyPhoneValidation() {
    if (phoneInput.value.trim() === "") {
        missPhoneAlert.classList.remove("d-none");
        phoneRegexErorr.classList.add("d-none");
        return false;
    } else {
        missPhoneAlert.classList.add("d-none");
        return true;
    }
}

// ================= Validation: Phone Regex =================
function phoneRegexValidation() {
    var phoneRegex = /^(\+201|01|00201)[0-2,5]{1}[0-9]{8}$/;
    if (phoneRegex.test(phoneInput.value)) {
        phoneRegexErorr.classList.add("d-none");
        phoneInput.classList.remove("border-danger");
        return true;
    } else {
        phoneRegexErorr.classList.remove("d-none");
        phoneInput.classList.add("border-danger");
        return false;
    }
}

// ================= Validation: Email Regex =================
function emailRegexValidation() {
    var re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if(re.test(emailInput.value.trim())) {
        emailRegexErorr.classList.add("d-none");
        emailInput.classList.remove("border-danger");
        return true;
    } else {
        emailRegexErorr.classList.remove("d-none");
        emailInput.classList.add("border-danger");
        return false;
    }
}