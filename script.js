//your JS code here. If required.
function manipulateData() {

    let arr = [1, 2, 3, 4];

    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve(arr);
        }, 3000);
    })

    // First Transformation
    .then((data) => {

        let evenNumbers = data.filter(num => num % 2 === 0);

        return new Promise((resolve, reject) => {
            setTimeout(() => {
                document.getElementById("output").innerText = evenNumbers;
                resolve(evenNumbers);
            }, 1000);
        });

    })

    // Second Transformation
    .then((data) => {

        let doubledNumbers = data.map(num => num * 2);

        return new Promise((resolve, reject) => {
            setTimeout(() => {
                document.getElementById("output").innerText = doubledNumbers;
                resolve(doubledNumbers);
            }, 2000);
        });

    });

}

manipulateData();