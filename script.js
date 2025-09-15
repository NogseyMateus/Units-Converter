function temperature(){
    const celsius = document.getElementById("c").value;
    const convertedTemp = ((celsius * 9/5) + 32).toFixed(1);
    document.getElementById("f").value = convertedTemp;
}

function weight(){
    const weight = document.getElementById("kg").value;
    const convertedWeight = (weight * 2.2).toFixed(1);
    document.getElementById("pds").value = convertedWeight;
}

function distance(){
    const distance = document.getElementById("km").value;
    const convertedDistance = (distance * 0.62137).toFixed(1);
    document.getElementById("miles").value = convertedDistance;
}