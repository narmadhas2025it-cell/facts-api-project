async function getfact(){
    let response=await fetch('https://meowfacts.herokuapp.com/');     //fetch is a method to make the api request
    let finalresponse=await response.json();
    document.getElementById('box').innerText=finalresponse.data[0];
    console.log(finalresponse.data[0]);
}