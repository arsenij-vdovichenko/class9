// Створіть функцію, яка буде додавати об'єкт в localStorage. Назва об'єкту має бути ключем, а сам об'єкт - значенням.

function addStorage(key, obj){
    // const jsonObj = JSON.stringify(obj)
    // localStorage.setItem(key, jsonObj)
}

if(typeof(key) !== "string"){
    console.log(error);
    
    console.error("помилка в введенні", error)
}

try{
    const jsonObj = JSON.stringify(obj)
    localStorage.setItem(key, jsonObj)
}
catch(err){
    console.log(err);
    
}

addStorage("name", ["ivan", "oleg", "anna"])


// Створіть поле textarea, яке “автозбереже” своє значення при кожній зміні. Отже, якщо користувач випадково закриє сторінку і знову відкриє її, він знайде свій незавершений текст у полі.

const areaRef = document.querySelector("#textData")

const parseValue =localStorage.getItem("savedText")
areaRef.value = parseValue || ""

areaRef.addEventListener("input", (event) => {
    const value = event.target.value

    localStorage.setItem("savedText", value)
})

btn.addEventListener("click", (event) => {
    localStorage.removeItem("savedText")
})