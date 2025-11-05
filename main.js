let url = "http://localhost:3005/users";
let box = document.querySelector(".box");
let adddialog = document.querySelector(".adddialog");
let addform = document.querySelector(".addform");
let savebtn = document.querySelector(".savebtn");
let addbtn = document.querySelector(".addbtn");
let cancelbtn = document.querySelector(".cancelbtn");
let cancelbtn1 = document.querySelector(".cancelbtn1");
let search = document.querySelector(".search");
let editdialog = document.querySelector(".editdialog");
let editform = document.querySelector(".editform");
let status1 = document.querySelector(".status1");
let updatebtn = document.querySelector(".updatebtn");
let infodialog = document.querySelector(".infodialog");
let infoform = document.querySelector(".infoform");
let cancelbtn2 = document.querySelector(".cancelbtn2");
addbtn.onclick = () => adddialog.showModal();
cancelbtn.onclick = () => adddialog.close();
cancelbtn1.onclick = () => editdialog.close();

async function getUsers(query = "") {
    try {
        let res = await fetch(`${url}${query}`);
        let data = await res.json();
        showUser(data);
    } catch (error) {
        console.error(error);
    }
}

// status1.onchange = async () => {
//     try {
//         const res = await fetch(url);
//         let data = await res.json();
//         if (e.status === "done") {
//             data = data.filter((e) => e.status === "ontrack");
//         }
//         if (e.status === "pending") {
//             data = data.filter((e) => e.status === "atrisk");
//         }
//         showUser(data);
//     } catch (err) {
//         console.error(err);
//     }
// };
function showInfo(user) {
    infoform["infoname"].value = user.name;
    infoform["infoimg"].value = user.img;
    infoform["infoemail"].value = user.email;
    infoform["infostatus"].value = user.status;
    infodialog.showModal();
}
cancelbtn2.onclick = () => infodialog.close();

async function delUser(id) {
    try {
        await fetch(`${url}/${id}`, { method: "DELETE" });
        getUsers();
    } catch (error) {
        console.error(error);
    }
}
async function addUser(e) {
    try {
        await fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(e) });
        getUsers();
    } catch (error) {
        console.error(error);
    }
}

addform.onsubmit = (e) => {
    e.preventDefault();
    let newUser = {
        name: addform["addname"].value,
        img: addform["addimg"].value,
        email: addform["addemail"].value,
        status: addform["addstatus"].value === "ontrack"
    };
    addUser(newUser);
    adddialog.close();
    addform.reset();
};

async function editUser(e) {
    try {
        await fetch(`${url}/${e.id}`, { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(e) });
        getUsers();
    } catch (error) {
        console.error(error);
    }
}

function updateUser(e) {
    editdialog.showModal();
    editform["editname"].value = e.name;
    editform["editimg"].value = e.img;
    editform["editemail"].value = e.email;
    editform["editstatus"].value = e.status ? "ontrack" : "atrisk";

    editform.onsubmit = (e) => {
        e.preventDefault();
        let updatedUser = {
            id: e.id,
            name: editform["editname"].value,
            img: editform["editimg"].value,
            email: editform["editemail"].value,
            status: editform["editstatus"].value === "ontrack"
        };
        editUser(updatedUser);
        editdialog.close();
    };
}

search.oninput = async () => {
    let value = search.value;
    try {
        const res = await fetch(`${url}?name=${value}`);
        if (res.status === 404) {
            showUser([]);
            return;
        }
        const datas = await res.json();
        showUser(datas);
    } catch (error) {
        console.error(error);
    }
};



function showUser(data) {
    box.innerHTML = "";
    data.forEach((e) => {
        let row = document.createElement("tr");
        row.innerHTML = `
            <td>${e + 1}</td>
            <td>${e.name}</td>
            <td><img src="${e.img}" alt="${e.name}" class="img"></td>
            <td class="${e.status ? "ontrack" : "atrisk"}">
                <svg xmlns="http://www.w3.org/2000/svg" width="8" height="8" fill="currentColor" class="bi bi-square-fill" viewBox="0 0 16 16">
                    <path d="M0 2a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2z"/>
                </svg>
                ${e.status ? "On track" : "At risk"}
            </td>
            <td>${e.email}</td>
            <td class="btns">
                <button class="delbtn">
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-trash3-fill" viewBox="0 0 16 16">
                        <path d="M11 1.5v1h3.5a.5.5 0 0 1 0 1h-.538l-.853 10.66A2 2 0 0 1 11.115 16h-6.23a2 2 0 0 1-1.994-1.84L2.038 3.5H1.5a.5.5 0 0 1 0-1H5v-1A1.5 1.5 0 0 1 6.5 0h3A1.5 1.5 0 0 1 11 1.5m-5 0v1h4v-1a.5.5 0 0 0-.5-.5h-3a.5.5 0 0 0-.5.5M4.5 5.029l.5 8.5a.5.5 0 1 0 .998-.06l-.5-8.5a.5.5 0 1 0-.998.06m6.53-.528a.5.5 0 0 0-.528.47l-.5 8.5a.5.5 0 0 0 .998.058l.5-8.5a.5.5 0 0 0-.47-.528M8 4.5a.5.5 0 0 0-.5.5v8.5a.5.5 0 0 0 1 0V5a.5.5 0 0 0-.5-.5"/>
                    </svg>
                </button>
                <button class="editbtn">
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-pencil-square" viewBox="0 0 16 16">
                        <path d="M15.502 1.94a.5.5 0 0 1 0 .706L14.459 3.69l-2-2L13.502.646a.5.5 0 0 1 .707 0l1.293 1.293zm-1.75 2.456-2-2L4.939 9.21a.5.5 0 0 0-.121.196l-.805 2.414a.25.25 0 0 0 .316.316l2.414-.805a.5.5 0 0 0 .196-.12l6.813-6.814z"/>
                        <path fill-rule="evenodd" d="M1 13.5A1.5 1.5 0 0 0 2.5 15h11a1.5 1.5 0 0 0 1.5-1.5v-6a.5.5 0 0 0-1 0v6a.5.5 0 0 1-.5.5h-11a.5.5 0 0 1-.5-.5v-11a.5.5 0 0 1 .5-.5H9a.5.5 0 0 0 0-1H2.5A1.5 1.5 0 0 0 1 2.5z"/>
                    </svg>
                </button>
                <button class="infobtn">
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-info-circle-fill" viewBox="0 0 16 16">
                        <path d="M8 16A8 8 0 1 0 8 0a8 8 0 0 0 0 16m.93-9.412-1 4.705c-.07.34.029.533.304.533.194 0 .487-.07.686-.246l-.088.416c-.287.346-.92.598-1.465.598-.703 0-1.002-.422-.808-1.319l.738-3.468c.064-.293.006-.399-.287-.47l-.451-.081.082-.381 2.29-.287zM8 5.5a1 1 0 1 1 0-2 1 1 0 0 1 0 2"/>
                    </svg>
                </button>
            </td>`;
        row.querySelector(".delbtn").onclick = () => delUser(e.id);
        row.querySelector(".editbtn").onclick = () => updateUser(e);
        row.querySelector(".infobtn").onclick = () => showInfo(e);
        box.append(row);
    });
}


getUsers();