export function showNodal(){
    const modal = document.getElementById(`nodal-succes`);
    nodal.classlist.remove("hidden");
}

export function hideModal (){
    const modal = document.getElementById(`modal-succes`);
    modal.classList.add(`hidden`);
}
