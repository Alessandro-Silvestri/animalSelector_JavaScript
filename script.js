let animals = [
    {fileName: "img/dog1.png", type: "dog"},
    {fileName: "img/dog2.png", type: "dog"},
    {fileName: "img/dog3.png", type: "dog"},
    {fileName: "img/dog4.png", type: "dog"},
    {fileName: "img/dog5.png", type: "dog"},
    {fileName: "img/cat1.png", type: "cat"},
    {fileName: "img/cat2.png", type: "cat"},
    {fileName: "img/cat3.png", type: "cat"},
    {fileName: "img/cat4.png", type: "cat"},
    {fileName: "img/cat5.png", type: "cat"},
    {fileName: "img/horse1.png", type: "horse"},
    {fileName: "img/horse2.png", type: "horse"},
    {fileName: "img/horse3.png", type: "horse"},
    {fileName: "img/horse4.png", type: "horse"},
    {fileName: "img/horse5.png", type: "horse"},
    {fileName: "img/lion1.png", type: "lion"},
    {fileName: "img/lion2.png", type: "lion"},
    {fileName: "img/lion3.png", type: "lion"},
    {fileName: "img/lion4.png", type: "lion"},
    {fileName: "img/lion5.png", type: "lion"}
];
const animalDiv = document.getElementById('animalDiv');
const animalsMenuFilter = document.getElementById('animalsMenuFilter');

// event managing
animalsMenuFilter.addEventListener('input', () => {
    // make empty the animalDiv tag
    animalDiv.innerHTML = "";
    let checkBoxes = document.querySelectorAll('#animalsMenuFilter input[type="checkbox"]');
    let userSelectedChoices = [];
    // put all the selected choices in the list
    for (let i = 0; i < checkBoxes.length; i++) {
        if(checkBoxes[i].checked) {
            userSelectedChoices.push(checkBoxes[i].value);
        }
    }
    // show the animal according the selection
    for (let i = 0; i < animals.length; i++) {
        // create the img tag
        let imgTag = document.createElement('img');
        imgTag.src = animals[i].fileName;
        // create and display the animal according the choice
        if (userSelectedChoices.includes(animals[i].type)) {
            imgTag.style.display = '';
            animalDiv.appendChild(imgTag);
        }
        else {
            imgTag.style.display = 'none';
            animalDiv.appendChild(imgTag);
        }
    }
    animalDiv.appendChild(imgTag);
})
