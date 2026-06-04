



//=========================================FUNCTIONS FOR JSON READ=======================================
async function getData(file) {
    let object = await fetch(file);
    let text  = await object.text();

    return await JSON.parse(text);
}


async function readJSON(index, file)
{
    const data = await getData(file);
    let title = data[index].title;
    let text = data[index].text;


//PUT FORMULAS IN THE TEXT
    if(data[index].formula !== undefined){
        let formula = data[index].formula;

        for(let i = 0; i < formula.length; i++){
           text = text.replace("%f", formula[i]);
        }
    }

//OPMAAK TITLE
    title = title.replaceAll("\n", "<br>");
    title = title.replaceAll("ϕ", "&#966;");

//OPMAAK TEXT
    //todo - forloop
    text = text.replaceAll("\n", "<br>");
    text = text.replaceAll("\t", "&emsp;");
    text = text.replaceAll("sqrt", "&radic;");
    text = text.replaceAll("ϕ", "&#966");
    text = text.replaceAll("PI", "&#960;")
    text = setSupertext(text);
    text = setSubtext(text);

//Put the strings into the HTML containers
    document.getElementById("title").innerHTML = title;
    document.getElementById("text").innerHTML = text;
}


//==================Functions for text replace=====================================
//setCharAt code from:  https://stackoverflow.com/questions/1431094/how-do-i-replace-a-character-at-a-specific-index-in-javascript
function setCharAt(str,index,chr) {
    if(index > str.length-1) return str;
    return str.substring(0,index) + chr + str.substring(index+1);
}

// function setSupertext(text){
//     while(text.indexOf("^(") >= 0){
//         let index = text.indexOf("^(");
//
//         while(text.at(index) !== ")"){index++;}
//         text = setCharAt(text, index, "</sup>")
//
//         text = text.replace("^(", "<sup>");
//     }
//     return text;
// }
//TODO - Cant make anything of this, but it works
function setSupertext(text){
    while(text.indexOf("^(") >= 0){
        let index = text.indexOf("^(") + 1;
        let numBrackets = 0;

        while(numBrackets >= 0){
            numBrackets--;
            index++;
            while(text.at(index) !== ")"){
                if(text.at(index) === "("){
                    numBrackets++;
                }
                index++;
            }
        }

        text = setCharAt(text, index, "</sup>");

        text = text.replace("^(", "<sup>");

    }
    return text;
}

function setSubtext(text){
    while(text.indexOf("`(") >= 0){
        let index = text.indexOf("`(");

        while(text.at(index) !== ")"){index++;}
        text = setCharAt(text, index, "</sub>")

        text = text.replace("`(", "<sub>");
    }
    return text;
}


//========================================FUCNTION FOR DROPDOWN==========================================
//TODO - begrijp dit

/* Loop through all dropdown buttons to toggle between hiding and showing its dropdown content - This allows the user to have multiple dropdowns without any conflict */
let dropdown = document.getElementsByClassName("dropdown-btn");
let i;

for (i = 0; i < dropdown.length; i++) {
    dropdown[i].addEventListener("click", function() {
        this.classList.toggle("active");
        let dropdownContent = this.nextElementSibling;
        if (dropdownContent.style.display === "block") {
            dropdownContent.style.display = "none";
        } else {
            dropdownContent.style.display = "block";
        }
    });
}