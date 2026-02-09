setTimeout(() => {
    console.log("On Schedule Builder")
    const instructorList = document.querySelectorAll("div.rightnclear[title='Instructor(s)']")
    instructorList.forEach((instructor) => {
        console.log(instructor.textContent)
    })
}, 3000)
