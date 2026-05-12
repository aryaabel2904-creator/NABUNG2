const targetHarga = 3750000;

const checkboxes = document.querySelectorAll(".check");
const totalTerkumpul = document.getElementById("totalTerkumpul");
const sisaTarget = document.getElementById("sisaTarget");
const progressFill = document.getElementById("progressFill");
const persenProgress = document.getElementById("persenProgress");

function formatRupiah(angka){
    return "Rp" + angka.toLocaleString("id-ID");
}

function simpanChecklist(){
    checkboxes.forEach(function(check,index){
        localStorage.setItem("checklist_"+index,check.checked);
    });
}

function ambilChecklist(){
    checkboxes.forEach(function(check,index){
        const status = localStorage.getItem("checklist_"+index);

        if(status !== null){
            check.checked = status === "true";
        }
    });
}

function hitungTotal(){
    let total = 0;

    checkboxes.forEach(function(check){
        if(check.checked){
            total += Number(check.dataset.amount);
        }
    });

    let sisa = targetHarga - total;
    let persen = (total / targetHarga) * 100;

    if(sisa < 0){
        sisa = 0;
    }

    if(persen > 100){
        persen = 100;
    }

    totalTerkumpul.textContent = formatRupiah(total);
    sisaTarget.textContent = formatRupiah(sisa);
    progressFill.style.width = persen + "%";
    persenProgress.textContent = Math.round(persen) + "%";
}

checkboxes.forEach(function(check){
    check.addEventListener("change",function(){
        simpanChecklist();
        hitungTotal();
    });
});

ambilChecklist();
hitungTotal();