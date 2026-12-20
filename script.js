// ===== COMMON FUNCTIONS =====

let editFarmerIndex = -1;
let editFieldIndex = -1;
let editCropIndex = -1;
let editExpenseIndex = -1;
let editSaleIndex = -1;

function getData(key) {
    return JSON.parse(localStorage.getItem(key) || "[]");
}

function saveData(key, data) {
    localStorage.setItem(key, JSON.stringify(data));
}

function showPage(sectionId) {
    const sections = [
        "homeScreen",
        "farmerSection",
        "fieldSection",
        "cropSection",
        "expenseSection",
        "saleSection",
        "profitSection"
    ];

    sections.forEach(function(id) {
        const section = document.getElementById(id);
        if (section) section.style.display = "none";
    });

    const page = document.getElementById(sectionId);
    if (page) page.style.display = "block";
}

function goHome() {
    showPage("homeScreen");
}

function showFarmerForm() {
    showPage("farmerSection");
    displayFarmers();
}

function showFieldForm() {
    showPage("fieldSection");
    displayFields();
}

function showCropForm() {
    showPage("cropSection");
    displayCrops();
}

function showExpenseForm() {
    showPage("expenseSection");
    displayExpenses();
}

function showSaleForm() {
    showPage("saleSection");
    displaySales();
}

function showProfitForm() {
    showPage("profitSection");
    calculateProfit();
}


// ===== KISAN VIVRAN =====

function saveFarmer() {
    const farmer = {
        name: document.getElementById("farmerName").value.trim(),
        phone: document.getElementById("farmerPhone").value.trim(),
        village: document.getElementById("farmerVillage").value.trim(),
        address: document.getElementById("farmerAddress").value.trim()
    };

    if (!farmer.name) {
        alert("Kripya kisan ka naam bharein.");
        return;
    }

    let farmers = getData("farmers");

    if (editFarmerIndex === -1) {
        farmers.push(farmer);
    } else {
        farmers[editFarmerIndex] = farmer;
        editFarmerIndex = -1;
    }

    saveData("farmers", farmers);

    document.getElementById("farmerForm").reset();
    displayFarmers();
updateDashboard();
    alert("Kisan Vivran save ho gaya!");
}

function displayFarmers() {
    const farmers = getData("farmers");
    const list = document.getElementById("farmerList");

    if (!list) return;

    list.innerHTML = "";

    farmers.forEach(function(farmer, index) {
        const card = document.createElement("div");
        card.className = "card";

        const details = document.createElement("p");
        details.textContent =
            "Naam: " + farmer.name +
            "\nMobile: " + farmer.phone +
            "\nGaon: " + farmer.village +
            "\nPata: " + farmer.address;

        const editBtn = document.createElement("button");
        editBtn.textContent = "✏️ Edit";
        editBtn.onclick = function() {
            editFarmer(index);
        };

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "🗑️ Delete";
        deleteBtn.onclick = function() {
            deleteFarmer(index);
        };

        card.appendChild(details);
        card.appendChild(editBtn);
        card.appendChild(deleteBtn);
        list.appendChild(card);
    });
}

function editFarmer(index) {
    const farmer = getData("farmers")[index];

    document.getElementById("farmerName").value = farmer.name;
    document.getElementById("farmerPhone").value = farmer.phone;
    document.getElementById("farmerVillage").value = farmer.village;
    document.getElementById("farmerAddress").value = farmer.address;

    editFarmerIndex = index;
    showPage("farmerSection");
}

function deleteFarmer(index) {
    if (!confirm("Kya aap is kisan ko delete karna chahte hain?")) {
        return;
    }

    let farmers = getData("farmers");
    farmers.splice(index, 1);

    saveData("farmers", farmers);
    displayFarmers();
}
// ===== KHET KA VIVRAN =====

function saveField() {
    const field = {
        farmer: document.getElementById("fieldFarmer").value,
        name: document.getElementById("fieldName").value.trim(),
        bigha: document.getElementById("fieldBigha").value,
        kattha: document.getElementById("fieldKattha").value,
        dhur: document.getElementById("fieldDhur").value,
        landType: document.getElementById("landType").value,
        landOwner: document.getElementById("landOwner").value,
        bataiPercent: document.getElementById("bataiPercent").value
    };

    if (!field.farmer || !field.name) {
        alert("Kisan ka naam aur khet ka naam bharein.");
        return;
    }

    let fields = getData("fields");

    if (editFieldIndex === -1) {
        fields.push(field);
    } else {
        fields[editFieldIndex] = field;
        editFieldIndex = -1;
    }

    saveData("fields", fields);
clearBoxes([
    "fieldFarmer", "fieldName", "fieldBigha",
    "fieldKattha", "fieldDhur", "landType",
    "landOwner", "bataiPercent"
]);
    displayFields();
  updateDashboard();
    alert("Khet ka Vivran save ho gaya!");
}

function displayFields() {
    const fields = getData("fields");
    const list = document.getElementById("fieldList");

    if (!list) return;

    list.innerHTML = "";

    fields.forEach(function(field, index) {
        const card = document.createElement("div");
        card.className = "card";

        const details = document.createElement("p");
        details.textContent =
            "Kisan: " + field.farmer +
            "\nKhet: " + field.name +
            "\nRakba: " + field.bigha + " Bigha, " +
            field.kattha + " Kattha, " + field.dhur + " Dhur" +
            "\nJameen: " + field.landType +
            "\nMalik: " + field.landOwner +
            "\nBataidari: " + field.bataiPercent + "%";

        const editBtn = document.createElement("button");
        editBtn.textContent = "✏️ Edit";
        editBtn.onclick = function() {
            editField(index);
        };

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "🗑️ Delete";
        deleteBtn.onclick = function() {
            deleteField(index);
        };

        card.appendChild(details);
        card.appendChild(editBtn);
        card.appendChild(deleteBtn);
        list.appendChild(card);
    });
}

function editField(index) {
    const field = getData("fields")[index];

    document.getElementById("fieldFarmer").value = field.farmer;
    document.getElementById("fieldName").value = field.name;
    document.getElementById("fieldBigha").value = field.bigha;
    document.getElementById("fieldKattha").value = field.kattha;
    document.getElementById("fieldDhur").value = field.dhur;
    document.getElementById("landType").value = field.landType;
    document.getElementById("landOwner").value = field.landOwner;
    document.getElementById("bataiPercent").value = field.bataiPercent;

    editFieldIndex = index;
    showPage("fieldSection");
}

function deleteField(index) {
    if (!confirm("Kya aap is khet ko delete karna chahte hain?")) {
        return;
    }

    let fields = getData("fields");
    fields.splice(index, 1);

    saveData("fields", fields);
    displayFields();
}
// ===== FASAL KA VIVRAN =====

function saveCrop() {
    const crop = {
        name: document.getElementById("cropName").value.trim(),
        farmer: document.getElementById("cropFarmer").value,
        field: document.getElementById("cropField").value,
        sowDate: document.getElementById("sowDate").value,
        harvestDate: document.getElementById("harvestDate").value,
        seedQty: document.getElementById("seedQty").value,
        production: document.getElementById("production").value
    };

    if (!crop.name || !crop.farmer || !crop.field) {
        alert("Fasal, kisan aur khet ka vivran bharein.");
        return;
    }

    let crops = getData("crops");

    if (editCropIndex === -1) {
        crops.push(crop);
    } else {
        crops[editCropIndex] = crop;
        editCropIndex = -1;
    }

    saveData("crops", crops);
clearBoxes([
    "cropName", "cropFarmer", "cropField",
    "sowDate", "harvestDate", "seedQty",
    "production"
]);
    displayCrops();
  updateDashboard();
    alert("Fasal ka Vivran save ho gaya!");
}

function displayCrops() {
    const crops = getData("crops");
    const list = document.getElementById("cropList");

    if (!list) return;

    list.innerHTML = "";

    crops.forEach(function(crop, index) {
        const card = document.createElement("div");
        card.className = "card";

        const details = document.createElement("p");
        details.textContent =
            "Fasal: " + crop.name +
            "\nKisan: " + crop.farmer +
            "\nKhet: " + crop.field +
            "\nBuwai: " + crop.sowDate +
            "\nKatai: " + crop.harvestDate +
            "\nBeej ki matra: " + crop.seedQty +
            "\nUtpadan: " + crop.production;

        const editBtn = document.createElement("button");
        editBtn.textContent = "✏️ Edit";
        editBtn.onclick = function() {
            editCrop(index);
        };

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "🗑️ Delete";
        deleteBtn.onclick = function() {
            deleteCrop(index);
        };

        card.appendChild(details);
        card.appendChild(editBtn);
        card.appendChild(deleteBtn);
        list.appendChild(card);
    });
}

function editCrop(index) {
    const crop = getData("crops")[index];

    document.getElementById("cropName").value = crop.name;
    document.getElementById("cropFarmer").value = crop.farmer;
    document.getElementById("cropField").value = crop.field;
    document.getElementById("sowDate").value = crop.sowDate;
    document.getElementById("harvestDate").value = crop.harvestDate;
    document.getElementById("seedQty").value = crop.seedQty;
    document.getElementById("production").value = crop.production;

    editCropIndex = index;
    showPage("cropSection");
}

function deleteCrop(index) {
    if (!confirm("Kya aap is fasal ko delete karna chahte hain?")) {
        return;
    }

    let crops = getData("crops");
    crops.splice(index, 1);

    saveData("crops", crops);
    displayCrops();
}
// ===== KHETI KA KHARCHA =====

function saveExpense() {
    const expense = {
        farmer: document.getElementById("expenseFarmer").value,
        field: document.getElementById("expenseField").value,
        type: document.getElementById("expenseType").value,
        amount: document.getElementById("expenseAmount").value,
        date: document.getElementById("expenseDate").value,
        note: document.getElementById("expenseNote").value.trim()
    };

    if (!expense.farmer || !expense.field || !expense.amount) {
        alert("Kisan, khet aur kharcha ki rakam bharein.");
        return;
    }

    let expenses = getData("expenses");

    if (editExpenseIndex === -1) {
        expenses.push(expense);
    } else {
        expenses[editExpenseIndex] = expense;
        editExpenseIndex = -1;
    }

    saveData("expenses", expenses);
  clearBoxes([
    "expenseFarmer",
    "expenseField",
    "expenseType",
    "expenseAmount",
    "expenseDate",
    "expenseNote"
]);
    displayExpenses();
updateDashboard();
    alert("Kharcha save ho gaya!");
}

function displayExpenses() {
    const expenses = getData("expenses");
    const list = document.getElementById("expenseList");

    if (!list) return;

    list.innerHTML = "";

    expenses.forEach(function(expense, index) {
        const card = document.createElement("div");
        card.className = "card";

        const details = document.createElement("p");
        details.textContent =
            "Kisan: " + expense.farmer +
            "\nKhet: " + expense.field +
            "\nKharcha: " + expense.type +
            "\nRakam: ₹" + expense.amount +
            "\nDate: " + expense.date +
            "\nVivran: " + expense.note;

        const editBtn = document.createElement("button");
        editBtn.textContent = "✏️ Edit";
        editBtn.onclick = function() {
            editExpense(index);
        };

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "🗑️ Delete";
        deleteBtn.onclick = function() {
            deleteExpense(index);
        };

        card.appendChild(details);
        card.appendChild(editBtn);
        card.appendChild(deleteBtn);
        list.appendChild(card);
    });
}

function editExpense(index) {
    const expense = getData("expenses")[index];

    document.getElementById("expenseFarmer").value = expense.farmer;
    document.getElementById("expenseField").value = expense.field;
    document.getElementById("expenseType").value = expense.type;
    document.getElementById("expenseAmount").value = expense.amount;
    document.getElementById("expenseDate").value = expense.date;
    document.getElementById("expenseNote").value = expense.note;

    editExpenseIndex = index;
    showPage("expenseSection");
}

function deleteExpense(index) {
  updateDashboard();
    if (!confirm("Kya aap is kharche ko delete karna chahte hain?")) {
        return;
    }

    let expenses = getData("expenses");
    expenses.splice(index, 1);

    saveData("expenses", expenses);
    displayExpenses();
}
// ===== FASAL KI BIKRI =====

function saveSale() {
    const sale = {
        farmer: document.getElementById("saleFarmer").value,
        field: document.getElementById("saleField").value,
        crop: document.getElementById("saleCrop").value.trim(),
        quantity: document.getElementById("saleQuantity").value,
        rate: document.getElementById("saleRate").value,
        date: document.getElementById("saleDate").value,
        note: document.getElementById("saleNote").value.trim()
    };

    if (!sale.farmer || !sale.field || !sale.crop ||
        !sale.quantity || !sale.rate) {
        alert("Bikri ka poora vivran bharein.");
        return;
    }

    let sales = getData("sales");

    if (editSaleIndex === -1) {
        sales.push(sale);
    } else {
        sales[editSaleIndex] = sale;
        editSaleIndex = -1;
    }

    saveData("sales", sales);
  clearBoxes([
    "saleFarmer",
    "saleField",
    "saleCrop",
    "saleQuantity",
    "saleRate",
    "saleDate",
    "saleNote"
]);
    displaySales();
updateDashboard();
    alert("Fasal ki bikri save ho gayi!");
}

function displaySales() {
    const sales = getData("sales");
    const list = document.getElementById("saleList");

    if (!list) return;

    list.innerHTML = "";

    sales.forEach(function(sale, index) {
        const total = Number(sale.quantity) * Number(sale.rate);

        const card = document.createElement("div");
        card.className = "card";

        const details = document.createElement("p");
        details.textContent =
            "Kisan: " + sale.farmer +
            "\nKhet: " + sale.field +
            "\nFasal: " + sale.crop +
            "\nMatra: " + sale.quantity +
            "\nRate: ₹" + sale.rate +
            "\nKul Bikri: ₹" + total +
            "\nDate: " + sale.date +
            "\nVivran: " + sale.note;

        const editBtn = document.createElement("button");
        editBtn.textContent = "✏️ Edit";
        editBtn.onclick = function() {
            editSale(index);
        };

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "🗑️ Delete";
        deleteBtn.onclick = function() {
            deleteSale(index);
        };

        card.appendChild(details);
        card.appendChild(editBtn);
        card.appendChild(deleteBtn);
        list.appendChild(card);
    });
}

function editSale(index) {
    const sale = getData("sales")[index];

    document.getElementById("saleFarmer").value = sale.farmer;
    document.getElementById("saleField").value = sale.field;
    document.getElementById("saleCrop").value = sale.crop;
    document.getElementById("saleQuantity").value = sale.quantity;
    document.getElementById("saleRate").value = sale.rate;
    document.getElementById("saleDate").value = sale.date;
    document.getElementById("saleNote").value = sale.note;

    editSaleIndex = index;
    showPage("saleSection");
}

function deleteSale(index) {
  updateDashboard();
    if (!confirm("Kya aap is bikri ko delete karna chahte hain?")) {
        return;
    }

    let sales = getData("sales");
    sales.splice(index, 1);

    saveData("sales", sales);
    displaySales();
}


// ===== MUNAFE KA HISAB =====


function calculateProfit() {
    const fields = getData("fields");
    const sales = getData("sales");
    const expenses = getData("expenses");

    const list = document.getElementById("fieldProfitList");
    if (!list) return;

    list.innerHTML = "";

    fields.forEach(function(field) {

        let totalSale = 0;
        let totalExpense = 0;

        sales.forEach(function(sale) {
            if (
    String(sale.field).trim().toLowerCase() === String(field.name).trim().toLowerCase() &&
    String(sale.farmer).trim().toLowerCase() === String(field.farmer).trim().toLowerCase()
) {
                totalSale += Number(sale.quantity) *
                             Number(sale.rate);
            }
        });

        expenses.forEach(function(expense) {
            if (expense.field === field.name &&
                expense.farmer === field.farmer) {
                totalExpense += Number(expense.amount);
            }
        });

        const profit = totalSale - totalExpense;

        const card = document.createElement("div");
        card.className = "card";

        const details = document.createElement("p");
        details.textContent =
            "Kisan: " + field.farmer +
            "\nKhet: " + field.name +
            "\nKul Bikri: ₹" + totalSale.toFixed(2) +
            "\nKul Kharcha: ₹" + totalExpense.toFixed(2) +
            (profit >= 0
                ? "\nMunafa: ₹" + profit.toFixed(2)
                : "\nNuksan: ₹" + Math.abs(profit).toFixed(2));

        card.appendChild(details);
        list.appendChild(card);
    });
}


// ===== DASHBOARD UPDATE =====

function updateDashboard() {
    displayFarmers();
    displayFields();
    displayCrops();
    displayExpenses();
    displaySales();

    const farmers = getData("farmers");
    const fields = getData("fields");
    const sales = getData("sales");
    const expenses = getData("expenses");

    let totalIncome = 0;
    let totalExpenses = 0;

    sales.forEach(function(sale) {
        totalIncome += Number(sale.quantity) * Number(sale.rate);
    });

    expenses.forEach(function(expense) {
        totalExpenses += Number(expense.amount);
    });

    const totalProfit = totalIncome - totalExpenses;

    document.getElementById("totalFields").textContent = fields.length;
    document.getElementById("totalExpenses").textContent =
        "₹" + totalExpenses.toLocaleString("en-IN");

    document.getElementById("totalIncome").textContent =
        "₹" + totalIncome.toLocaleString("en-IN");

    document.getElementById("totalProfit").textContent =
        "₹" + totalProfit.toLocaleString("en-IN");
}

document.addEventListener("DOMContentLoaded", function() {
    updateDashboard();
    showPage("homeScreen");
});
// ===== DROPDOWN UPDATE FIX =====

function populateDropdowns() {
    const farmers = getData("farmers");
    const fields = getData("fields");

    const farmerDropdowns = [
        "fieldFarmer",
        "cropFarmer",
        "expenseFarmer",
        "saleFarmer"
    ];

    farmerDropdowns.forEach(function(id) {
        const select = document.getElementById(id);
        if (!select) return;

        const oldValue = select.value;
        select.innerHTML = '<option value="">-- Kisan chunein --</option>';

        farmers.forEach(function(farmer) {
            const option = document.createElement("option");
            option.value = farmer.name;
            option.textContent = farmer.name;
            select.appendChild(option);
        });

        select.value = oldValue;
    });

    const fieldDropdownPairs = [
    { farmerId: "cropFarmer", fieldId: "cropField" },
    { farmerId: "expenseFarmer", fieldId: "expenseField" },
    { farmerId: "saleFarmer", fieldId: "saleField" }
];

fieldDropdownPairs.forEach(function(pair) {
    const farmerSelect = document.getElementById(pair.farmerId);
    const fieldSelect = document.getElementById(pair.fieldId);

    if (!farmerSelect || !fieldSelect) return;

    function updateFields() {
        const selectedFarmer = farmerSelect.value;
        const oldValue = fieldSelect.value;

        fieldSelect.innerHTML =
            '<option value="">-- Khet chunein --</option>';

        fields.forEach(function(field) {
            if (!selectedFarmer || field.farmer === selectedFarmer) {
                const option = document.createElement("option");
                option.value = field.name;
                option.textContent = field.name;
                fieldSelect.appendChild(option);
            }
        });

        fieldSelect.value = oldValue;
    }

    farmerSelect.onchange = updateFields;
    updateFields();
});
}

// Save ke baad dropdown update
const oldSaveFarmer = saveFarmer;
saveFarmer = function() {
    oldSaveFarmer();
    populateDropdowns();
};

const oldSaveField = saveField;
saveField = function() {
    oldSaveField();
    populateDropdowns();
};

document.addEventListener("DOMContentLoaded", function() {
    populateDropdowns();
});
// ===== FORM CLEAR FUNCTION =====

function clearBoxes(ids) {
    ids.forEach(function(id) {
        const box = document.getElementById(id);
        if (box) {
            box.value = "";
        }
    });
}