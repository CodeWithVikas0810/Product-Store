// variables
const productInfo = document.querySelector('.product-info');
const dropdown = document.querySelector('#categories')

async function getProducts() {
    const response = await fetch('https://fakestoreapi.com/products')
    const data = await response.json();
    console.log(data)
    data.map((card) => {
        createCard(card)
        // console.log(card)

    })
    category(data)
}
getProducts()

function createCard(data) {
    const div = document.createElement('div')
    const img = document.createElement('img')
    img.src = data.image;
    const title = document.createElement('h3')
    title.innerText = data.title;
    const description = document.createElement('p')
    description.innerText = data.description
    const category = document.createElement('h2')
    category.innerText = data.category
    div.classList.add('cards')
    div.appendChild(title)
    div.appendChild(img)
    div.appendChild(category)
    div.appendChild(description)
    productInfo.appendChild(div)
}

let categories = []

function capitalize(str) {
    return str
        .split(" ")
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(" ");
}

function category(data) {
    data.forEach((val) => {
        if (!categories.includes(val.category)) {
            categories.push(val.category)
            const option = document.createElement('option')
            option.value = val.category
            option.innerText = capitalize(val.category);
            dropdown.appendChild(option)

        }
    })

    console.log(categories)
    dropdown.addEventListener('change', (e) => {
        if (e.target.value == 'All') {
            productInfo.innerHTML = ''
            data.forEach(data => createCard(data))

        } else {
            filterByCategory(data, e.target.value)
        }
    })
}

function filterByCategory(data, category) {
    productInfo.innerHTML = ''
    const cate = data.filter(data => data.category === category)
    console.log(cate)
    cate.forEach(cat => createCard(cat))
}