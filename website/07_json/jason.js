

async function getData(file) {
    let object = await fetch(file);
    let text  = await object.text();

    return await JSON.parse(text);
}
async function myFunction()
{
    const data = await getData("data.json");
    document.getElementById("page").innerHTML = data.firstName;
}