const dragItems = document.querySelectorAll(".dragItem");
const dropZone = document.getElementById("dropZone");

dragItems.forEach(item => {

    item.addEventListener("dragstart", (e)=>{
        e.dataTransfer.setData("id", e.target.id);
    });

});

dropZone.addEventListener("dragover",(e)=>{
    e.preventDefault();
});

dropZone.addEventListener("drop",(e)=>{

    e.preventDefault();

    const id = e.dataTransfer.getData("id");

    let element;

    if(id === "input"){
        element = document.createElement("input");
        element.placeholder = "Enter text";
    }

    if(id === "select"){
        element = document.createElement("select");

        ["Python","Java","C++"].forEach(opt=>{
            let option = document.createElement("option");
            option.textContent = opt;
            element.appendChild(option);
        });
    }

    if(id === "radio"){
        element = document.createElement("div");

        element.innerHTML = `
        <label><input type="radio" name="gender"> Male</label>
        <label><input type="radio" name="gender"> Female</label>
        `;
    }

    dropZone.appendChild(element);

});