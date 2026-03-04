if(document.readyState == "loading"){
    document.addEventListener("DOMContentLoaded", ready);
}
else{
    ready();
}

function ready(){
    const removeCartItemButtons = document.getElementsByClassName("cart-quantity-button");

    for (let i = 0; i < removeCartItemButtons.length; i++) {
        let button = removeCartItemButtons[i];
        button.addEventListener("click", removeCartItem);
    }

    let quantityInputs = document.getElementsByClassName("cart-quantity-input")
    for(let i = 0; i < quantityInputs.length; i++) {
        let input = quantityInputs[i];
        input.addEventListener("change", quantityChanged);
    }

    let addToCartButtons = document.getElementsByClassName("shop-item-button");
    for(let i = 0; i < addToCartButtons.length; i++){
        let button = addToCartButtons[i];
        button.addEventListener("click", addToCartClicked);
    }
}

//TODO - this sucks ass
function addToCartClicked(event){
    // let button = event.target;
    // let shopItem = button.parentElement.parentElement;
    // let shopTitle = shopItem.getElementsByClassName("cart-item")[0];
    // let title = shopTitle.getElementByClassName("cart-item-title")[0].innerText;
    // console.log(title);
}

function quantityChanged(event){
    let input = event.target;
    if(isNaN(input.value) || input.value <= 0){
        input.value = 1;
    }
    updateCartTotal();
}

function removeCartItem(event){
    let buttonClicked = event.target;
    buttonClicked.parentElement.parentElement.remove();
    updateCartTotal();
}

function updateCartTotal(){
    let cartItemContainer = document.getElementsByClassName("cart-items")[0];
    let cartRows = cartItemContainer.getElementsByClassName("cart-row");

    let total = 0.0;
    for(let i = 0; i < cartRows.length; i++){
        let cartRow = cartRows[i];
        let priceElement = cartRow.getElementsByClassName("cart-price")[0];
        let quantityElement = cartRow.getElementsByClassName("cart-quantity-input")[0]
        let price = parseFloat(priceElement.innerText.replace("€", ""));
        let quantity = quantityElement.value;

        total += price * quantity;
    }
    document.getElementsByClassName("cart-total-price")[0].innerText = "€" + total;
}