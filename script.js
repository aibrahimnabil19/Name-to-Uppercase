let fullname = prompt("Enter your full name: ")

let fullName = fullname.split(" ")

if (fullName.length > 1){
    let fName = fullName[0]
    let lName = fullName[1]


    let slicedFname = fName.slice(0,1)
    let slicedlName = lName.slice(0,1)

    // console.log((fullName[1]))

    slicedFname = slicedFname.toUpperCase()
    slicedlName = slicedlName.toUpperCase()

    slicedrestFname = fName.slice(1,).toLowerCase()
    slicedrestLname = lName.slice(1).toLowerCase()


    let fullFName = slicedFname + slicedrestFname
    let fullLname = slicedlName + slicedrestLname


    alert(fullFName + " " + fullLname)
    document.write(fullFName + " " + fullLname)
}else{
    fullName = fullName.join()
    let slicedFname = fullName.slice(0,1)

    slicedFname = slicedFname.toUpperCase()
    slicedrestFname = fullName.slice(1, fullName.length).toLowerCase()

    let fullname = slicedFname + slicedrestFname

    alert(fullname)
}