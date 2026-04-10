// function satu(){
//     console.log("satu")    
// }
// function dua(){
//     console.log('function 2 mau di eksekusi ...')
//     setTimeout(() => {

//     }, 3000)
//     console.log("dua") 
// }
// function tiga(){
//     console.log("tiga") 
// }

// satu()
// dua()
// tiga()




// const token = ~~[Math.random() * 123456789]
// const picture = ['1. jpg', '2. jpg', '3.jpg']

// function login(username, callback){
//     console.log('processing .....')
//     setTimeout(() => {
//         callback({token, username})
//     }, 200)
// }

// function getUser(token){
//     console.log('processing apikey now...')
//     if(token) 
//     setTimeout(() => {
//         callback{apiKey: "budi123 "}
//     }, 500);
// }

// function getPictures(apiKey, callback){
//     console.log('processing pictuers now...')
//     if(apiKey) 
//     setTimeout(() => {
//     callback(picture)
//     }, 1500);
// }

// login("budi_siregar", function(response){
//     const {token} = response
//     getUser(token, function(response){
//         const{apiKey} = response
//         getPictures(apiKey, function(response){
//             const {pic} = response
//             console.log(pic) 
//         })
//     })
// })

// const user = login("budi_siregar")
// console.log(user.token)
// const apiKey = getUser(user.token)
// console.log(apiKey)
// const getUserPicture = getPictures(apiKey)
// console.log(getUserPicture)

const token = ~~[Math.random() * 123456789]
const picture = ['1. jpg', '2. jpg', '3.jpg']

function login(username){
    console.log('processing .....')
    return new Promise((success, failed) => {
        setTimeout(() => {
            if(username != "budi_siregar") failed("incorrect")
                success(token)
            // return({token, username}) 
        }, 200)
    })
}

function getUser(token){
    console.log('processing apikey now...')
    return new Promise((success, failed) => {
        if(!token) failed('not authorized')
        setTimeout(() => {
            success ({apiKey: "budi123 "})
        }, 500);  
    })
}

function getPictures(apiKey){
    console.log('processing pictuers now...')
    return new Promise((success, failed) => {
        if(!apiKey) failed("no access") 
        setTimeout(() => {
        success({pic : picture})
        }, 1500);
    })
}

async function UserDisplay() {
    try{
        const {token} = await login('budi_siregar')
        const {apiKey} = await getUser(token)
        const {pic} = await getPictures(apiKey)
        console.log(`token anda ${token}, apikey ${apiKey}, req gambar ${pic}`)
    }catch(err){
        console.log(err)
    }
}

UserDisplay()

// const user = login(budi_siregar)
// user.then(function(response){
//     const {token} = response
//     getUser(token).then(function(response){
//         const {apiKey} = response
//         console.log(apiKey)
//     }).catch(err => console.log(err))
// }).catch(err => console.log(err))