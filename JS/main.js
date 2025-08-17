let numOfAllItems = 0;
let itemsCountSpan = document.querySelector('.cart-items-count');
let isBackToAddToCart = false;

// change cart count of item (function)
function updateItemCount(ele, n) {
    // Get the count span inside this element only
    let countSpan = ele.querySelector('.count');
    if (n == 1) {
        countSpan.innerText = +countSpan.innerText + 1;
        numOfAllItems++;
    }
    if (n == -1) {
        countSpan.innerText = +countSpan.innerText - 1;
        numOfAllItems--;
    }
    if (countSpan.innerText == 0) {
        ele.innerHTML = addToCartBtn;
        ele.setAttribute("onclick", `cartCTA(this)`);
        ele.parentElement.classList.remove("counter");
        isBackToAddToCart = true;
    }
    itemsCountSpan.innerText = numOfAllItems;
}


let addingFieldCounting = `<div class="icon decrement-quantity" onclick="updateItemCount(this.parentElement,-1)"><svg xmlns="http://www.w3.org/2000/svg" width="10" height="2" fill="none" viewBox="0 0 10 2"><path fill="#fff" d="M0 .375h10v1.25H0V.375Z" /></svg></div><span class="count">1</span><div class="icon increment-quantity" onclick="updateItemCount(this.parentElement,1)"><svg xmlns="http://www.w3.org/2000/svg" width="10" height="10" fill="none" viewBox="0 0 10 10"><path fill="#fff" d="M10 4.375H5.625V0h-1.25v4.375H0v1.25h4.375V10h1.25V5.625H10v-1.25Z" /></svg></div>`;


function cartCTA(e) {
    if (!e.parentElement.classList.contains('counter') && !isBackToAddToCart) {
        e.innerHTML = addingFieldCounting;
        e.parentElement.classList.add("counter");
        numOfAllItems++;
        itemsCountSpan.innerText = numOfAllItems;
    }
    isBackToAddToCart = false;
}



// addEventListener add to cart
// addEventListener change count
// cart actions
// something like lightbox for cart