
function setCharAt(str,index,chr) {
    if(index > str.length-1) return str;
    return str.substring(0,index) + chr + str.substring(index+1);
}

function setSupertext(text){
    while(text.indexOf("^(") >= 0){
        let index = text.indexOf("^(") + 1;
        let numBrackets = 0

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

        text = setCharAt(text, index, "</sup>")

        text = text.replace("^(", "<sup>");

    }
    return text;
}


let texts = "e^(i*(2()(())))"

texts = setSupertext(texts);
console.log(texts);

document.getElementById("1").innerHTML = texts;