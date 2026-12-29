const searchBox=document.querySelector(".searchBox input");
const searchForm=document.querySelector(".searchBox");
const clrBtn=document.querySelector(".clr-btn");
const loc=document.querySelector("#location");
const month=document.querySelector("#month");
const chips=document.querySelectorAll(".chips li");
const eventCards=document.querySelector(".eventCards");
const singleCards=document.querySelectorAll(".singleCard");
const eventCount=document.querySelector(".dis-head p");

let selectedChip="All";

const emptyMsg=document.createElement("p");

emptyMsg.textContent="No events found. Please, try different filters.";
emptyMsg.style.textAlign="center";
emptyMsg.style.padding="40px";
emptyMsg.style.color="var(--text2)";
emptyMsg.style.display="none";

eventCards.after(emptyMsg);

function filterEvents() {
    const searchText=searchBox.value.toLowerCase().trim();
    const selectedLoc=loc.value.toLowerCase();
    const selectedMonth=month.value.slice(0,3).toLowerCase();

    let count=0;

    singleCards.forEach(function (card){
        const cardName=card.querySelector(".cardName").textContent.toLowerCase();
        const cardChip=card.querySelector(".cardChip").textContent.trim().toLowerCase();
        const cardLoc=card.querySelector(".location").textContent.toLowerCase();
        const cardDate=card.querySelector(".date").textContent.toLowerCase().trim();
        const searchMatch=cardName.includes(searchText) || cardChip.includes(searchText) || cardLoc.includes(searchText);
        const chipMatch=selectedChip==="All" || cardChip===selectedChip.toLowerCase();
        const locMatch=selectedLoc==="" || cardLoc.includes(selectedLoc);
        const monthMatch=selectedMonth==="" || cardDate.startsWith(selectedMonth);

        if (searchMatch && chipMatch && locMatch && monthMatch) {
            card.style.display="flex";
            count++;
        }
        else{
            card.style.display="none";
        }
    });

    eventCount.textContent=count+(count===1 ? " event" : " events");
    emptyMsg.style.display=count===0 ? "block" : "none";
}

searchBox.addEventListener("input", filterEvents);
searchForm.addEventListener("submit", function(e){
    e.preventDefault();
    filterEvents();
});

loc.addEventListener("change", filterEvents);
month.addEventListener("change", filterEvents);

function activeChip(activeItem) {
    chips.forEach(function(chip){
        chip.style.backgroundColor="var(--text2)";
    });
    activeItem.style.backgroundColor="var(--btn1)";
}

chips.forEach(function (chip) {
    chip.addEventListener("click", function () {
        selectedChip=chip.textContent.trim();
        activeChip(chip);
        filterEvents();
    });
});

clrBtn.addEventListener("click", function () {
    searchBox.value="";
    loc.selectedIndex=0;
    month.selectedIndex=0;
    selectedChip="All";
    activeChip(chips[0]);
    filterEvents();
});

const exploreBtns=document.querySelectorAll(".nav-end button, .hero-btn");

exploreBtns.forEach(function (btn) {
        btn.addEventListener("click",function(){
            document.querySelector("#discover").scrollIntoView({behavior:"smooth"});
    });
});

const detailsBox=document.createElement("dialog");
detailsBox.style.cssText=`
    width:90%;
    max-width:480px;
    margin:auto;
    padding:25px;
    border:1px solid #ddd;
    border-radius:15px;
    font-family:var(--font1);
    color:var(--text1);
    background:var(--body);
    max-height:90vh;
    overflow:auto;`;
document.body.appendChild(detailsBox);

const eventDes={
    Technology: "Explore modern technology, innovation and new ideas with technology enthusiasts.",
    Art: "Discover creative artwork and connect with talented artists.",
    Music: "Enjoy live music and memorable performances.",
    Food: "Explore delicious food and different culinary experiences.",
    Sports: "Stay active and enjoy exciting sporting activities.",
    Business: "Connect with entrepreneurs and explore new business opportunities."
};

function viewDetails(card) {
    const name=card.querySelector(".cardName").textContent;
    const category=card.querySelector(".cardChip").textContent.trim();
    const date=card.querySelector(".date").textContent;
    const location=card.querySelector(".location").textContent;
    const price=card.querySelector(".cardpay").textContent;
    const img=card.querySelector(".cardImg img").src;

    detailsBox.innerHTML=`
        <img id="detailsImg" alt="" style="width:100%;height:180px;object-fit:cover;border-radius:10px">

        <p id="detailsCategory" style="color:var(--text3);margin-top:15px"></p>
        <h2 id="detailsName" style="margin:10px 0"></h2>
        <p id="detailsDes" style="line-height:1.6"></p>

        <div style="line-height:2;margin:15px 0">

            <p><strong>Date:</strong> <span id="detailsDate"></span></p>
            <p><strong>Location:</strong> <span id="detailsLoc"></span></p>
            <p><strong>Price:</strong> <span id="detailsPrice"></span></p>
        </div>

        <div style="display:flex;gap:10px;flex-wrap:wrap">
            <button id="regBtn" class="common-btn common-hover-btn">Register Now</button>
            <button id="closeBtn" class="clr-btn">Close</button>
        </div>`;

    detailsBox.querySelector("#detailsImg").src=img;
    detailsBox.querySelector("#detailsImg").alt=name;
    detailsBox.querySelector("#detailsCategory").textContent=category;
    detailsBox.querySelector("#detailsName").textContent=name;
    detailsBox.querySelector("#detailsDate").textContent=date;
    detailsBox.querySelector("#detailsLoc").textContent=location;
    detailsBox.querySelector("#detailsPrice").textContent=price;
    detailsBox.querySelector("#detailsDes").textContent=eventDes[category] ||  "Discover an exciting event.";
    detailsBox.showModal();
    detailsBox.querySelector("#closeBtn").addEventListener("click", function () {
        detailsBox.close();
    });

    detailsBox.querySelector("#regBtn").addEventListener("click", function () {
        registrationForm(name);
    });
}

    singleCards.forEach(function (card) {
        const detailsBtn=card.querySelector(".cardBottom a");
        detailsBtn.addEventListener("click", function (e) {
            e.preventDefault();
            viewDetails(card);
        });
    });

    function registrationForm(eventName) {
        detailsBox.innerHTML=`
        <h2>Event Registration</h2>
        <p id="regEventName" style="color:var(--text2);margin:10px 0 20px"></p>

        <form id="regForm" style="display:flex;flex-direction:column;gap:12px">

            <label for="fullName">Full Name</label>
            <input type="text" id="fullName" placeholder="Enter your full name" required>
            
            <label for="email">Email Address</label>
            <input type="email" id="email" placeholder="Enter your email" required>
            
            <label for="phone">Phone Number</label>
            <input type="tel" id="phone" placeholder="Enter your phone number" required>
            
            <label for="tickets">Number of Tickets</label>
            <input type="number" id="tickets" min="1" max="5" value="1" required>
            
            <p id="formError" style="color:#dc2626;font-size:14px" role="alert"></p>
            
            <button type="submit" class="common-btn common-hover-btn">Confirm Registration</button>

            <button type="button" id="cancelBtn" class="clr-btn">Cancel</button>
        </form>`

        detailsBox.querySelector("#regEventName").textContent=eventName;

        const regForm=detailsBox.querySelector("#regForm");
        const formError=detailsBox.querySelector("#formError");
        const inputs=regForm.querySelectorAll("input");

        inputs.forEach(function (input) {
            input.style.cssText=`
            width:100%;
            padding:12px;
            border:1px solid #ddd;
            border-radius:8px;
            font-family:var(--font1);
            `;
        });

        regForm.addEventListener("submit",function (e) {
            e.preventDefault();
            const fullName=regForm.querySelector("#fullName").value.trim();
            registrationSuccess(fullName, eventName);
        });

        detailsBox.querySelector("#cancelBtn").addEventListener("click", function () {
            detailsBox.close();
        });
    }

    function registrationSuccess(fullName, eventName) {
    detailsBox.innerHTML=`
        <div style="text-align:center;padding:20px 0">
            <div style="font-size:50px;color:green">✓</div>

            <h2>Registration Successful!</h2>
            <p id="successMsg" style="margin:15px 0;line-height:1.6"></p>
            <p style="font-size:13px;color:var(--text2);margin-bottom:15px">This is a demo registration. No booking or payment has been made.</p>

            <button id="doneBtn" class="common-btn common-hover-btn">Done</button>
        </div>
    `;

    detailsBox.querySelector("#successMsg").textContent="Thank you, " + fullName + "! You have completed the registration preview for " + eventName + ".";
    detailsBox.querySelector("#doneBtn").addEventListener("click", function () {
            detailsBox.close();
        });
    }
        activeChip(chips[0]);
        filterEvents();